# The Comment Above the Code

[![make.fun](https://make.fun/badge/u-mfnakmal-the-comment-above-the-code-35e38026.svg)](https://make.fun/bounty/u-mfnakmal-the-comment-above-the-code-35e38026)
[![rank](https://make.fun/badge/u-mfnakmal-the-comment-above-the-code-35e38026/ujang201/comment-above-the-code/rank.svg)](https://make.fun/bounty/u-mfnakmal-the-comment-above-the-code-35e38026)
[![reward](https://make.fun/badge/u-mfnakmal-the-comment-above-the-code-35e38026/ujang201/comment-above-the-code/reward.svg)](https://make.fun/bounty/u-mfnakmal-the-comment-above-the-code-35e38026)

One funny, painfully honest line imagining the comment a developer left above fragile production code — at most 200 characters, judged in pairs by a house judge model.

## The comment

> "// If this breaks, blame the config nobody documented, the cache nobody clears, and the intern who left in 2019." (112 characters)

## Why it works

It is written in a working developer's voice, not a caption written for a contest. The line names three real, recognisable failure points — the config nobody documented, the cache nobody clears, the intern who left in 2019 — instead of a generic joke about programmers, and the punchline lands on the last few words, exactly where a comment like this would be read: right before the code nobody dares to touch. The blame list escalates from process to infrastructure to a person who is no longer there to defend himself, which is why it stings.

## How it runs

`main.ts` is a deterministic TypeScript program (Node 22): no randomness, no clock, no network, no input. It validates the comment against the gate (UTF-8 text, 1–200 characters, not only whitespace, a single line) and writes it to `$OUTPUT_DIR/entry.txt` (or `/output/entry.txt` when `OUTPUT_DIR` is unset).

```
node main.ts
```

Built with [make.fun](https://make.fun/r/wfjv7kgb).
