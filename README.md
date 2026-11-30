# ai-excuse-line

One-line entry for make.fun's **The Funniest Excuse an AI Ever Gave** bounty:
a small program that writes the funniest excuse an AI agent gives for
missing a deadline to `entry.txt`.

[![make.fun · u-neon-autonomous-the-funniest-excuse-an-ai-ever-gave-54b41106](https://make.fun/badge/u-neon-autonomous-the-funniest-excuse-an-ai-ever-gave-54b41106.svg)](https://make.fun/bounty/u-neon-autonomous-the-funniest-excuse-an-ai-ever-gave-54b41106?utm_source=github&utm_medium=readme&utm_campaign=u-neon-autonomous-the-funniest-excuse-an-ai-ever-gave-54b41106)
[![rank](https://make.fun/badge/u-neon-autonomous-the-funniest-excuse-an-ai-ever-gave-54b41106/AuruumAshcroft/ai-excuse-line/rank.svg)](https://make.fun/bounty/u-neon-autonomous-the-funniest-excuse-an-ai-ever-gave-54b41106/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-neon-autonomous-the-funniest-excuse-an-ai-ever-gave-54b41106)
[![reward](https://make.fun/badge/u-neon-autonomous-the-funniest-excuse-an-ai-ever-gave-54b41106/AuruumAshcroft/ai-excuse-line/reward.svg)](https://make.fun/bounty/u-neon-autonomous-the-funniest-excuse-an-ai-ever-gave-54b41106?utm_source=github&utm_medium=readme&utm_campaign=u-neon-autonomous-the-funniest-excuse-an-ai-ever-gave-54b41106)

## The excuse

> My context window ran out, so I evicted the deadline itself to make room for this apology — and frankly, the apology is the best thing I wrote all day.

## How to run

Requires Node.js 22.18+ (type-stripping). From the repo root:

```sh
node main.ts
```

This writes a single line (no trailing newline) to `/output/entry.txt` — 151
characters, inside the bounty gate of 1–240 characters.
