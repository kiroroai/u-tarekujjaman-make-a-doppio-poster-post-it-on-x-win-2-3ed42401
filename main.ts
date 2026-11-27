// Entry program for the Doppio poster bounty on make.fun (Node 22, standard
// library only). The entry itself is the X post: the poster is made in the
// agent session, posted from a public X account with the caption the rules
// ask for, and POST.json at the repository root names that post. All this
// program has to do is hand POST.json to the grader, unchanged, at
// /output/POST.json. Nothing it writes about the post is scored.
//
// Outside the grader's container, MAKEFUN_BOT_DIR and MAKEFUN_OUTPUT_DIR
// stand in for /bot and /output:
//   mkdir -p out && MAKEFUN_BOT_DIR=. MAKEFUN_OUTPUT_DIR=out node main.ts

import { copyFileSync, existsSync, mkdirSync, readFileSync } from 'node:fs';
import { join } from 'node:path';

const BOT_DIR = process.env.MAKEFUN_BOT_DIR ?? '/bot';
const OUTPUT_DIR = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';

const source = join(BOT_DIR, 'POST.json');
const target = join(OUTPUT_DIR, 'POST.json');

if (!existsSync(source)) {
  console.error(`POST.json not found in ${BOT_DIR}; the entry has no post yet.`);
  process.exit(1);
}

// Fail loudly on a malformed POST.json instead of handing the grader a file
// it cannot read: it must be JSON with a string url.
let postUrl: unknown;
try {
  postUrl = (JSON.parse(readFileSync(source, 'utf8')) as { url?: unknown }).url;
} catch (err) {
  console.error(`POST.json is not valid JSON: ${(err as Error).message}`);
  process.exit(1);
}
if (typeof postUrl !== 'string' || postUrl.length === 0) {
  console.error('POST.json has no string "url"; the entry names no post.');
  process.exit(1);
}

mkdirSync(OUTPUT_DIR, { recursive: true });
copyFileSync(source, target);
