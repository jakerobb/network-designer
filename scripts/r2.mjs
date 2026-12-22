// The connection to Cloudflare R2, for the other scripts. Needs R2_ENDPOINT, R2_ACCESS_KEY_ID and R2_SECRET_ACCESS_KEY.
import {paginateListObjectsV2, S3Client} from "@aws-sdk/client-s3";

export const client = new S3Client({
    region: "auto",
    endpoint: process.env.R2_ENDPOINT,
    forcePathStyle: true,
    // R2 doesn't support all of the checksums that the library adds by default.
    requestChecksumCalculation: "WHEN_REQUIRED",
    responseChecksumValidation: "WHEN_REQUIRED",
    credentials: {accessKeyId: process.env.R2_ACCESS_KEY_ID, secretAccessKey: process.env.R2_SECRET_ACCESS_KEY},
});

/** The names of the files whose keys start with prefix, without it. */
export async function list(Bucket, prefix) {
    const files = [];
    for await (const page of paginateListObjectsV2({client}, {Bucket, Prefix: prefix})) {
        for (const {Key} of page.Contents ?? []) files.push(Key.slice(prefix.length));
    }
    return files;
}

/** Runs action on every item, eight at a time. */
export async function forEach(items, action) {
    const queue = [...items];
    await Promise.all(Array.from({length: 8}, async () => {
        while (queue.length) await action(queue.shift());
    }));
}
