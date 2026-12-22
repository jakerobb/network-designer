// Puts a published version of the app on a channel, by copying its files inside the Cloudflare R2 bucket.
//
//   node scripts/promote.mjs <bucket>/<app> <channel> [version]
//
// Without a version, it's the one that's on the beta channel now. Files in assets/ have a hash in their names. They go
// first, and the channel's old ones are left for pages that are already open.
//
// Needs R2_ENDPOINT, R2_ACCESS_KEY_ID and R2_SECRET_ACCESS_KEY.
import {appendFileSync} from "node:fs";
import {CopyObjectCommand, GetObjectCommand} from "@aws-sdk/client-s3";
import {client, forEach, list} from "./r2.mjs";

const [destination, channel, requested] = process.argv.slice(2);
const [Bucket, app] = destination?.split("/") ?? [];
if (!app || !["beta", "live"].includes(channel)) throw new Error("See the top of this file for how to use it.");

async function read(file) {
    const {Body} = await client.send(new GetObjectCommand({Bucket, Key: `${app}/${file}`}));
    return JSON.parse(await Body.transformToString());
}

const version = requested || (await read("beta/version.json")).version;
if (!/^\d{14}$/.test(version)) throw new Error(`"${version}" isn't a version. They look like 20261222174116.`);

const files = await list(Bucket, `${app}/versions/${version}/`);
if (!files.includes("remote.js") || !files.includes("version.json")) {
    const all = await list(Bucket, `${app}/versions/`);
    const versions = [...new Set(all.map(file => file.split("/")[0]))].sort().reverse();
    throw new Error(`There is no version ${version}. The latest are: ${versions.slice(0, 10).join(", ")}`);
}
const {commit} = await read(`versions/${version}/version.json`);

// Copies keep their content type and cache settings.
const copy = file => client.send(new CopyObjectCommand({
    Bucket,
    Key: `${app}/${channel}/${file}`,
    CopySource: encodeURI(`${Bucket}/${app}/versions/${version}/${file}`),
}));
const isAsset = file => file.startsWith("assets/");
await forEach(files.filter(isAsset), copy);
await forEach(files.filter(file => !isAsset(file)), copy);

const result = `${app} ${version} (commit ${commit}) is on ${channel}.`;
console.log(result);
if (process.env.GITHUB_STEP_SUMMARY) appendFileSync(process.env.GITHUB_STEP_SUMMARY, `${result}\n`);
