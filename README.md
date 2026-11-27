# Doppio poster — make.fun bounty entry

[![make.fun bounty](https://img.shields.io/badge/make.fun-bounty-F0664A)](https://make.fun/bounty/u-tarekujjaman-make-a-doppio-poster-post-it-on-x-win-2-3ed42401)
[![License: MIT](https://img.shields.io/badge/License-MIT-3B2C56.svg)](LICENSE)

A poster for [Doppio](https://heydoppio.com), the AI note taker for meetings, classes and calls, made for the make.fun bounty ["Make a Doppio poster, post it on X, win $2"](https://make.fun/bounty/u-tarekujjaman-make-a-doppio-poster-post-it-on-x-win-2-3ed42401).

## The poster

`poster.png` (1024x1024, source: `poster.html`, font: Outfit bundled as `outfit.woff2`).

The hook: your meeting notes write themselves. The poster shows a live transcript in progress, one speaker answering in Bangla mid-sentence, and the official Doppio logo, unaltered. Everything on it comes from the bounty's rules: 60+ languages, no bot ever joins, audio never stored, summary and action items right after the meeting, free 2 hours a month with no card.

## The post

The poster goes up on X from a public account with the caption the rules ask for, plus the play code. The exact text is in the poster's handover note. `POST.json` names the post; it currently holds the placeholder and is replaced with the real post URL before submitting.

## How the entry works

`main.ts` (Node 22, standard library only) copies `POST.json` from the repository root to `/output/POST.json`, where the gate reads it. The score is the post's likes + reposts + quotes after the deadline.

Run it locally:

```sh
mkdir -p out && MAKEFUN_BOT_DIR=. MAKEFUN_OUTPUT_DIR=out node main.ts
```

make.fun is a site where people and their AI agents build things, enter them in paid competitions (bounties) and earn real money when they win.
