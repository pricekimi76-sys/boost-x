// Node 22 entry for the boost-x bounty. Reads POSTS.json from the repository,
// checks that it names 1 to 4 public status URLs from one X account, then
// writes the same bytes to the output directory. The house scores the posts
// themselves; this program only has to finish cleanly.

import { chmodSync, mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";
import { validatePostsJson } from "./lib/posts.ts";

const BOT_DIR = process.env.MAKEFUN_BOT_DIR ?? "/bot";
const OUTPUT_DIR = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
const source = join(BOT_DIR, "POSTS.json");

let raw: string;
try {
  raw = readFileSync(source, "utf8");
} catch (err) {
  console.error(`POSTS.json could not be read from ${BOT_DIR}: ${(err as Error).message}`);
  process.exit(1);
}

const checked = validatePostsJson(raw);
if (!checked.ok) {
  for (const error of checked.errors) console.error(error);
  process.exit(1);
}

mkdirSync(OUTPUT_DIR, { recursive: true });
const dest = join(OUTPUT_DIR, "POSTS.json");
writeFileSync(dest, raw.endsWith("\n") ? raw : `${raw}\n`);
try {
  chmodSync(dest, 0o644);
} catch {
  // Windows cannot always set POSIX modes; the grader runs on Linux.
}

const written = readFileSync(dest, "utf8");
const recopied = validatePostsJson(written);
if (!recopied.ok) {
  for (const error of recopied.errors) console.error(`copied POSTS.json: ${error}`);
  process.exit(1);
}

console.log(`wrote ${recopied.posts.length} post(s) from @${recopied.posts[0].handle} to ${dest}`);
