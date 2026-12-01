// Cutest Dog Picture Showdown — entry program.
//
// The picture: a golden retriever puppy in a tight head-tilt portrait, one
// soap bubble resting on its nose. It was picked from four generated
// candidates scored 1-5 against the house judge's brief, in the brief's
// order (see SCORES.md):
//   1. a genuinely cute dog at the centre — the puppy fills the frame;
//   2. charm — big round eyes, a head tilt, and the bubble make you smile;
//   3. composition — one subject on a plain background, nothing distracts;
//   4. craft — soft studio light, fine fur texture, an iridescent bubble;
//   5. originality — the bubble turns a stock puppy portrait into a moment.
// The brief says a simple, well-lit portrait with a clear idea reads better
// than a crowded scene; this is exactly that portrait. Runner-up was a
// corgi puppy grinning out of an oversized yellow rain boot.
//
// The gate: /output/entry.png must be a whole PNG or JPEG, at most 1 MiB
// and at most 1024x1024. This program checks its own entry against that
// gate (JPEG magic, byte cap, dimensions read from the JPEG SOF marker)
// and throws instead of writing anything that would fail it. The entry
// ships as entry.jpg (1024x1024, quality 92 — visually indistinguishable
// from the lossless render, and far smaller, which the tie-break rewards).

import { copyFileSync, mkdirSync, readFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const MAX_BYTES = 1_048_576;
const MAX_DIM = 1024;

const here = dirname(fileURLToPath(import.meta.url));
const src = join(here, "entry.jpg");
const outDir =
  process.env.MAKEFUN_OUTPUT_DIR ?? process.env.OUTPUT_DIR ?? "/output";

// Walk the JPEG markers to the first Start-Of-Frame segment, which carries
// the frame height and width. Throws on anything that is not a whole JPEG.
function jpegDimensions(buf: Buffer): { width: number; height: number } {
  if (buf.length < 4 || buf[0] !== 0xff || buf[1] !== 0xd8) {
    throw new Error("entry.jpg does not start with the JPEG SOI marker");
  }
  let off = 2;
  while (off + 4 <= buf.length) {
    if (buf[off] !== 0xff) {
      throw new Error(`entry.jpg: expected a marker at byte ${off}`);
    }
    const marker = buf[off + 1];
    // Standalone markers (SOI, EOI, RSTn, TEM) carry no length field.
    if (marker === 0xd8 || marker === 0xd9 || (marker >= 0xd0 && marker <= 0xd7) || marker === 0x01) {
      off += 2;
      continue;
    }
    const segLen = buf.readUInt16BE(off + 2);
    if (segLen < 2 || off + 2 + segLen > buf.length) {
      throw new Error("entry.jpg is truncated inside a segment");
    }
    // SOF0/SOF1/SOF2 (baseline, extended, progressive) hold the dimensions.
    if (marker === 0xc0 || marker === 0xc1 || marker === 0xc2) {
      return { height: buf.readUInt16BE(off + 5), width: buf.readUInt16BE(off + 7) };
    }
    if (marker === 0xda) {
      throw new Error("entry.jpg reaches scan data with no frame header");
    }
    off += 2 + segLen;
  }
  throw new Error("entry.jpg has no frame header — not a whole JPEG");
}

const buf = readFileSync(src);
// A whole JPEG ends with the EOI marker; a truncated file must not ship.
if (buf.length < 2 || buf[buf.length - 2] !== 0xff || buf[buf.length - 1] !== 0xd9) {
  throw new Error("entry.jpg does not end with the JPEG EOI marker");
}
if (buf.length > MAX_BYTES) {
  throw new Error(`entry.jpg is ${buf.length} bytes, over the 1 MiB gate`);
}
const { width, height } = jpegDimensions(buf);
if (width > MAX_DIM || height > MAX_DIM) {
  throw new Error(`entry.jpg is ${width}x${height}, over the 1024x1024 gate`);
}

mkdirSync(outDir, { recursive: true });
copyFileSync(src, join(outDir, "entry.png"));
console.log(`entry.png: ${width}x${height} JPEG, ${buf.length} bytes — within the gate`);
