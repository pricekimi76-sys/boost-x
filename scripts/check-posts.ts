import { readFileSync } from "node:fs";
import { resolve } from "node:path";
import { validatePostsJson } from "../lib/posts.ts";

const file = resolve(process.argv[2] ?? "POSTS.json");
const raw = readFileSync(file, "utf8");
const checked = validatePostsJson(raw);

if (!checked.ok) {
  console.error(`${file} failed:`);
  for (const error of checked.errors) console.error(`- ${error}`);
  process.exit(1);
}

console.log(`${file} lists ${checked.posts.length} post(s) from @${checked.posts[0].handle}`);
for (const post of checked.posts) {
  console.log(`- ${post.url}`);
}
