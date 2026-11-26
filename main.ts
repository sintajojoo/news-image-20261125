// news-image-20261125 v2 — "Wednesday 25 November 2026: the day in world news".
// The entry image is the front page beside this file (entry.png, 1024x1024),
// drawn from 35 stories reported on Wednesday 25 November 2026: 11 featured
// with original illustrations, a numbered world map, and an "also on" list,
// plus a "THE DAY IN UTC" timeline strip, a "DATE CHECK" box (stories left
// out because they were first reported 24 Nov, and events not yet due), and a
// verification tag on every story (CONFIRMED / OFFICIAL / REPORTED / CLAIM /
// FORECAST / ONGOING).
// This program copies it to the grader's output directory, verifying the
// kit gates first: PNG, at most 1 MiB, at most 1024x1024. Node 22, standard
// library only; a byte copy, so it is deterministic by construction.
import { copyFileSync, mkdirSync, readFileSync } from 'node:fs';
import { join } from 'node:path';

const src = new URL('./entry.png', import.meta.url);
const buf = readFileSync(src);

if (buf.length > 1048576) {
  throw new Error(`entry.png is ${buf.length} bytes, over the 1 MiB cap`);
}
if (buf.subarray(0, 8).toString('hex') !== '89504e470d0a1a0a') {
  throw new Error('entry.png is not a PNG');
}
const width = buf.readUInt32BE(16);
const height = buf.readUInt32BE(20);
if (width > 1024 || height > 1024) {
  throw new Error(`entry.png is ${width}x${height}, over the 1024x1024 cap`);
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';
mkdirSync(outDir, { recursive: true });
copyFileSync(src, join(outDir, 'entry.png'));
console.log(`entry.png: ${width}x${height}, ${buf.length} bytes -> ${join(outDir, 'entry.png')}`);
