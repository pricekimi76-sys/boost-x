export const POSTS_MAX = 4;
export const POOL_AUTHOR = "makefunai";

const STATUS_URL =
  /^https:\/\/(?:www\.)?(?:x|twitter)\.com\/([A-Za-z0-9_]{1,15})\/status\/(\d+)(?:[/?#].*)?$/i;

export type PostRef = {
  url: string;
  handle: string;
  id: string;
};

export type PostsFile = {
  posts: string[];
};

export function parseStatusUrl(url: string): PostRef | null {
  const match = STATUS_URL.exec(url.trim());
  if (!match) return null;
  return { url: url.trim(), handle: match[1], id: match[2] };
}

export function validatePostsJson(raw: string): { ok: true; posts: PostRef[] } | { ok: false; errors: string[] } {
  const errors: string[] = [];
  let parsed: unknown;
  try {
    parsed = JSON.parse(raw);
  } catch {
    return { ok: false, errors: ["POSTS.json is not valid JSON"] };
  }

  if (!parsed || typeof parsed !== "object" || Array.isArray(parsed)) {
    return { ok: false, errors: ["POSTS.json must be an object with a posts array"] };
  }

  const posts = (parsed as { posts?: unknown }).posts;
  if (!Array.isArray(posts)) {
    return { ok: false, errors: ["posts must be an array"] };
  }
  if (posts.length < 1 || posts.length > POSTS_MAX) {
    errors.push(`posts must list 1 to ${POSTS_MAX} addresses`);
  }

  const refs: PostRef[] = [];
  const seenIds = new Set<string>();
  let handle: string | null = null;

  posts.forEach((item, index) => {
    if (typeof item !== "string") {
      errors.push(`posts[${index}] must be a string URL`);
      return;
    }
    const ref = parseStatusUrl(item);
    if (!ref) {
      errors.push(`posts[${index}] is not an x.com or twitter.com status URL`);
      return;
    }
    if (ref.handle.toLowerCase() === POOL_AUTHOR) {
      errors.push(`posts[${index}] is a @${POOL_AUTHOR} post; hand in your own quote or reply`);
    }
    if (handle === null) handle = ref.handle.toLowerCase();
    else if (ref.handle.toLowerCase() !== handle) {
      errors.push(`posts[${index}] is from @${ref.handle}, not @${handle}`);
    }
    if (seenIds.has(ref.id)) {
      errors.push(`posts[${index}] repeats status ${ref.id}`);
    }
    seenIds.add(ref.id);
    refs.push(ref);
  });

  if (errors.length) return { ok: false, errors };
  return { ok: true, posts: refs };
}
