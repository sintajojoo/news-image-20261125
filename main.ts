// news-image-20261125 v3 — "Wednesday 25 November 2026: the day in world news".
// The entry image is the front page next to this file (entry.png, 1024x1024):
// 35 stories reported on Wednesday 25 November 2026 — 11 featured with
// original drawings, a numbered world map, and an "also on" list — plus the
// three evolved champion elements: a "THE DAY IN UTC" timeline strip, a
// "DATE CHECK" box (stories left out, stories that happened a day earlier
// but were reported on 25 Nov, and events not yet due), and a verification
// tag on every story (CONFIRMED / OFFICIAL / REPORTED / CLAIM / FORECAST /
// ONGOING). v3 is a polish pass on v2: a leaner UTC strip (the derived
// crew-boarding entry is gone), a more legible "also on" list, and the
// three 24-Nov stories named in DATE CHECK.
// This program copies the image to the grader's output directory, checking
// the kit gates first: PNG, at most 1 MiB, at most 1024x1024. Node 22,
// standard library only; a byte copy, so it is deterministic by construction.
import { copyFileSync, mkdirSync, readFileSync } from 'node:fs';
import { join } from 'node:path';

const imagePath = new URL('./entry.png', import.meta.url);
const image = readFileSync(imagePath);

const PNG_MAGIC = '89504e470d0a1a0a';
if (image.subarray(0, 8).toString('hex') !== PNG_MAGIC) {
  throw new Error('entry.png is not a PNG file');
}
if (image.length > 1024 * 1024) {
  throw new Error(`entry.png is ${image.length} bytes, over the 1 MiB cap`);
}
// PNG header: width at byte 16, height at byte 20 (big-endian, 4 bytes each).
const width = image.readUInt32BE(16);
const height = image.readUInt32BE(20);
if (width > 1024 || height > 1024) {
  throw new Error(`entry.png is ${width}x${height}, over the 1024x1024 cap`);
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';
const target = join(outDir, 'entry.png');
mkdirSync(outDir, { recursive: true });
copyFileSync(imagePath, target);
console.log(`entry.png: ${width}x${height}, ${image.length} bytes -> ${target}`);
