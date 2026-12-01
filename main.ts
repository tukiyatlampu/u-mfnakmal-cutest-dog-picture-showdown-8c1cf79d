// Cutest Dog Picture Showdown — make.fun image entry.
// The program copies the committed entry.png (an AI-generated photo of a
// tiny dachshund puppy in a yellow raincoat sitting in a rain puddle) to
// /output/entry.png. It never regenerates the image: the file in the repo is
// the entry. No randomness, no network, no clock, so the output is
// identical on every run.

import { copyFileSync, mkdirSync, readFileSync } from "node:fs";
import { join } from "node:path";

const SRC = new URL("./entry.png", import.meta.url);

// The brief allows one whole PNG or JPEG of at most 1 MiB (1,048,576 bytes)
// and at most 1024 by 1024 pixels. Validate the file before copying it.
const MAX_BYTES = 1048576;
const MAX_DIM = 1024;

const buf = readFileSync(SRC);
if (buf.length > MAX_BYTES) {
  throw new Error("entry.png is " + buf.length + " bytes, must be at most " + MAX_BYTES + ".");
}
// A PNG starts with its 8-byte signature; width and height live in the IHDR
// chunk as big-endian uint32 values at offsets 16 and 20.
const PNG_MAGIC = Buffer.from([0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a]);
if (!buf.subarray(0, 8).equals(PNG_MAGIC)) {
  throw new Error("entry.png is not a PNG file.");
}
// The first chunk after the signature must be IHDR; only then do offsets
// 16 and 20 hold the width and height.
if (buf.toString("ascii", 12, 16) !== "IHDR") {
  throw new Error("entry.png has no IHDR chunk where the dimensions should be.");
}
const width = buf.readUInt32BE(16);
const height = buf.readUInt32BE(20);
if (width > MAX_DIM || height > MAX_DIM) {
  throw new Error("entry.png is " + width + "x" + height + ", must be at most " + MAX_DIM + "x" + MAX_DIM + ".");
}

// The grader reads /output/entry.png (honour MAKEFUN_OUTPUT_DIR when set).
const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
copyFileSync(SRC, join(outDir, "entry.png"));

// The copied file must be byte-identical to the committed one.
const copied = readFileSync(join(outDir, "entry.png"));
if (!copied.equals(buf)) {
  throw new Error("entry.png was not copied byte for byte.");
}

console.log("entry.png " + width + "x" + height + " " + buf.length + " bytes");
