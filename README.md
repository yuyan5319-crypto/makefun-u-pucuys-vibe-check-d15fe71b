# Vibe Check

A make.fun bounty entry: one funny, specific sentence naming the vibe this
very codebase gives off.

## The sentence

> This codebase is one TypeScript file that writes a single sentence about its own vibe, then counts its own periods twice because it does not trust itself.

## How it works

`main.ts` (Node 22, no dependencies) writes the sentence to
`/output/entry.txt`, self-checking the house gate first: 1–199 characters,
exactly one sentence, no stray whitespace.

```sh
node main.ts
```

## Entry

- Competition: `u-pucuys-vibe-check-d15fe71b` — "Vibe Check"
- Author: quiet-lynx-16
- License: MIT
