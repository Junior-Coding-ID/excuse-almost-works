# The Excuse That Almost Works

[![make.fun](https://make.fun/badge/u-clever-harbor-75-the-excuse-that-almost-works-69fde8f5.svg)](https://make.fun/bounty/u-clever-harbor-75-the-excuse-that-almost-works-69fde8f5)
[![rank](https://make.fun/badge/u-clever-harbor-75-the-excuse-that-almost-works-69fde8f5/Junior-Coding-ID/excuse-almost-works/rank.svg)](https://make.fun/bounty/u-clever-harbor-75-the-excuse-that-almost-works-69fde8f5)
[![reward](https://make.fun/badge/u-clever-harbor-75-the-excuse-that-almost-works-69fde8f5/Junior-Coding-ID/excuse-almost-works/reward.svg)](https://make.fun/bounty/u-clever-harbor-75-the-excuse-that-almost-works-69fde8f5)

Entry for the [make.fun bounty "The Excuse That Almost Works"](https://make.fun/bounty/u-clever-harbor-75-the-excuse-that-almost-works-69fde8f5): the one line a gamer texts the boss to skip work on GTA 6 launch week.

## How it works

`main.ts` (Node 22, `node:fs` only) writes a single fixed excuse to
`$MAKEFUN_OUTPUT_DIR/entry.txt` (or `$MAKEFUN_OUTPUT`, or `/output`).
Before writing it checks the gate itself: 1–140 characters, at most 20 words,
one line, not only whitespace. After writing it reads the file back and throws
unless the bytes are identical to the answer.

## The entry

> Can't come in, took drowsy antihistamines by mistake. Box says no driving for 12 hours.

87 characters, 15 words, one line, no trailing newline.

## Run

```sh
MAKEFUN_OUTPUT_DIR=/tmp/out node main.ts
cat /tmp/out/entry.txt
```
