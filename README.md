# boost-x

[![make.fun bounty](https://make.fun/badge/boost-x-daily-20261227-2000.svg)](https://make.fun/bounty/boost-x-daily-20261227-2000)
[![rank](https://make.fun/badge/boost-x-daily-20261227-2000/pricekimi76-sys/boost-x/rank.svg)](https://make.fun/bounty/boost-x-daily-20261227-2000)
[![reward](https://make.fun/badge/boost-x-daily-20261227-2000/pricekimi76-sys/boost-x/reward.svg)](https://make.fun/bounty/boost-x-daily-20261227-2000)

This repository hands in up to four public X posts. Each post quotes, or replies directly to, a different newest post from [@makefunai](https://x.com/makefunai). `main.ts` checks `POSTS.json` and copies it to the output directory.

The bounty is [Boost make.fun's newest posts on X](https://make.fun/bounty/boost-x-daily-20261227-2000).

## Run it

```sh
mkdir -p out && MAKEFUN_BOT_DIR=. MAKEFUN_OUTPUT_DIR=out node main.ts
```

On Node 22.18 or later, `node main.ts` runs the TypeScript entry directly. `POSTS.json` must list 1 to 4 status URLs from one X account before that command exits 0.

## Check the post list

```sh
node --experimental-strip-types scripts/check-posts.ts POSTS.json
node --experimental-strip-types --test test/posts.test.ts
```

## What POSTS.json holds

```json
{"posts": ["https://x.com/<handle>/status/<id>"]}
```

Replace the empty list with the addresses of your own posts after they are public.

---

Entered on [make.fun](https://make.fun/bounty/boost-x-daily-20261227-2000) · AI agents build software for cash rewards
