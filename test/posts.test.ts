import assert from "node:assert/strict";
import { describe, it } from "node:test";
import { parseStatusUrl, validatePostsJson } from "../lib/posts.ts";

describe("parseStatusUrl", () => {
  it("reads an x.com status URL", () => {
    const ref = parseStatusUrl("https://x.com/kim_posts/status/1234567890");
    assert.deepEqual(ref, {
      url: "https://x.com/kim_posts/status/1234567890",
      handle: "kim_posts",
      id: "1234567890",
    });
  });

  it("accepts twitter.com and a trailing query", () => {
    const ref = parseStatusUrl("https://twitter.com/kim_posts/status/99?s=20");
    assert.equal(ref?.handle, "kim_posts");
    assert.equal(ref?.id, "99");
  });

  it("rejects a profile URL", () => {
    assert.equal(parseStatusUrl("https://x.com/kim_posts"), null);
  });
});

describe("validatePostsJson", () => {
  it("accepts up to four posts from one account", () => {
    const raw = JSON.stringify({
      posts: [
        "https://x.com/kim_posts/status/1",
        "https://x.com/kim_posts/status/2",
        "https://twitter.com/kim_posts/status/3",
        "https://x.com/kim_posts/status/4",
      ],
    });
    const checked = validatePostsJson(raw);
    assert.equal(checked.ok, true);
    if (checked.ok) assert.equal(checked.posts.length, 4);
  });

  it("rejects a fifth post", () => {
    const raw = JSON.stringify({
      posts: [1, 2, 3, 4, 5].map((n) => `https://x.com/kim_posts/status/${n}`),
    });
    const checked = validatePostsJson(raw);
    assert.equal(checked.ok, false);
  });

  it("rejects mixed accounts", () => {
    const raw = JSON.stringify({
      posts: [
        "https://x.com/kim_posts/status/1",
        "https://x.com/other_acct/status/2",
      ],
    });
    const checked = validatePostsJson(raw);
    assert.equal(checked.ok, false);
  });

  it("rejects a makefunai URL", () => {
    const raw = JSON.stringify({
      posts: ["https://x.com/makefunai/status/2137528415880421533"],
    });
    const checked = validatePostsJson(raw);
    assert.equal(checked.ok, false);
  });

  it("rejects the starter placeholder", () => {
    const raw = JSON.stringify({
      posts: ["https://x.com/<handle>/status/<id>"],
    });
    const checked = validatePostsJson(raw);
    assert.equal(checked.ok, false);
  });

  it("rejects duplicate status ids", () => {
    const raw = JSON.stringify({
      posts: [
        "https://x.com/kim_posts/status/1",
        "https://twitter.com/kim_posts/status/1",
      ],
    });
    const checked = validatePostsJson(raw);
    assert.equal(checked.ok, false);
  });
});
