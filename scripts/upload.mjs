// Uploads a folder to a Cloudflare R2 bucket.
//
//   node scripts/upload.mjs <folder> <bucket>[/<prefix>] --immutable <subfolder> [--delete]
//
// Files in the --immutable subfolder have a hash in their names, so they're cached for good. They go first, and old
// ones are left for pages that are already open. Everything else is checked for changes on each visit, and with
// --delete, whatever is no longer in the folder is removed.
//
// Needs R2_ENDPOINT, R2_ACCESS_KEY_ID and R2_SECRET_ACCESS_KEY.
import {readFile, readdir} from "node:fs/promises";
import {extname, join, relative, sep} from "node:path";
import {parseArgs} from "node:util";
import {DeleteObjectCommand, paginateListObjectsV2, PutObjectCommand, S3Client} from "@aws-sdk/client-s3";

const TYPES = {
    ".css": "text/css; charset=utf-8",
    ".html": "text/html; charset=utf-8",
    ".ico": "image/x-icon",
    ".jpg": "image/jpeg",
    ".js": "text/javascript; charset=utf-8",
    ".json": "application/json",
    ".map": "application/json",
    ".pdf": "application/pdf",
    ".png": "image/png",
    ".svg": "image/svg+xml",
    ".txt": "text/plain; charset=utf-8",
    ".webp": "image/webp",
    ".woff2": "font/woff2",
    ".xml": "application/xml",
};

const {values: options, positionals: [folder, destination]} = parseArgs({
    allowPositionals: true,
    options: {immutable: {type: "string"}, delete: {type: "boolean", default: false}},
});
if (!folder || !destination || !options.immutable) throw new Error("See the top of this file for how to use it.");

const [Bucket, ...rest] = destination.split("/");
const prefix = rest.length ? `${rest.join("/")}/` : "";
const isImmutable = file => file.startsWith(`${options.immutable}/`);

const files = (await readdir(folder, {recursive: true, withFileTypes: true}))
    .filter(entry => entry.isFile())
    .map(entry => relative(folder, join(entry.parentPath, entry.name)).split(sep).join("/"));
const unknown = files.filter(file => !TYPES[extname(file)]);
if (unknown.length) throw new Error(`Add the type of these to TYPES in this script: ${unknown.join(", ")}`);
if (!files.some(isImmutable) || files.every(isImmutable)) throw new Error(`${folder} doesn't look like a finished build.`);

const client = new S3Client({
    region: "auto",
    endpoint: process.env.R2_ENDPOINT,
    forcePathStyle: true,
    // R2 doesn't support all of the checksums that the library adds by default.
    requestChecksumCalculation: "WHEN_REQUIRED",
    responseChecksumValidation: "WHEN_REQUIRED",
    credentials: {accessKeyId: process.env.R2_ACCESS_KEY_ID, secretAccessKey: process.env.R2_SECRET_ACCESS_KEY},
});

async function forEach(items, action) {
    const queue = [...items];
    await Promise.all(Array.from({length: 8}, async () => {
        while (queue.length) await action(queue.shift());
    }));
}

const upload = async file => client.send(new PutObjectCommand({
    Bucket,
    Key: prefix + file,
    Body: await readFile(join(folder, file)),
    ContentType: TYPES[extname(file)],
    CacheControl: isImmutable(file) ? "public, max-age=31536000, immutable" : "no-cache",
}));

await forEach(files.filter(isImmutable), upload);
await forEach(files.filter(file => !isImmutable(file)), upload);
console.log(`Uploaded ${files.length} files to ${destination}.`);

if (options.delete) {
    const current = new Set(files);
    const old = [];
    for await (const page of paginateListObjectsV2({client}, {Bucket, Prefix: prefix})) {
        for (const {Key} of page.Contents ?? []) {
            const file = Key.slice(prefix.length);
            if (!current.has(file) && !isImmutable(file)) old.push(Key);
        }
    }
    await forEach(old, Key => client.send(new DeleteObjectCommand({Bucket, Key})));
    console.log(`Removed ${old.length} old files.`);
}
