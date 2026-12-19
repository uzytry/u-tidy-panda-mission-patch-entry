// Night Shift Operator: Retro-Futuristic Mission Patch
// make.fun entry u-tidy-panda-57-1115-night-shift-operator-retro-f06b832e
//
// Copies the bundled patch artwork (entry.png, 1024x1024) to
// /output/entry.png after validating it against the gate:
// a whole PNG, exactly 1024x1024, at most 1 MiB (1,048,576 bytes).
// Node standard library only; deterministic, byte-identical output.

import { createHash } from "node:crypto";
import { copyFileSync, existsSync, mkdirSync, readFileSync, statSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const MAX_BYTES = 1_048_576;
const EXPECTED_WIDTH = 1024;
const EXPECTED_HEIGHT = 1024;
const PNG_SIGNATURE = [0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a];

const here = dirname(fileURLToPath(import.meta.url));
const source = join(here, "entry.png");
const outputDir = process.env.MAKEFUN_OUTPUT_DIR || process.env.OUTPUT_DIR || "/output";
const destination = join(outputDir, "entry.png");

function fail(message) {
  console.error(`entry validation failed: ${message}`);
  process.exit(1);
}

if (!existsSync(source)) fail(`missing bundled artwork at ${source}`);

const bytes = readFileSync(source);
if (bytes.length === 0) fail("entry.png is empty");
if (bytes.length > MAX_BYTES) fail(`entry.png is ${bytes.length} bytes, over the 1 MiB gate`);

for (let i = 0; i < PNG_SIGNATURE.length; i++) {
  if (bytes[i] !== PNG_SIGNATURE[i]) fail("entry.png does not start with the PNG signature");
}

// IHDR is the first chunk: 8-byte signature, 4-byte length, "IHDR",
// then width and height as big-endian uint32.
if (bytes.toString("ascii", 12, 16) !== "IHDR") fail("first PNG chunk is not IHDR");
const width = bytes.readUInt32BE(16);
const height = bytes.readUInt32BE(20);
if (width !== EXPECTED_WIDTH || height !== EXPECTED_HEIGHT) {
  fail(`entry.png is ${width}x${height}, gate requires ${EXPECTED_WIDTH}x${EXPECTED_HEIGHT}`);
}

// A whole PNG ends with the IEND chunk.
if (!bytes.subarray(bytes.length - 12).includes(Buffer.from("IEND"))) {
  fail("entry.png has no IEND chunk (truncated file)");
}

mkdirSync(outputDir, { recursive: true });
copyFileSync(source, destination);

const written = statSync(destination).size;
if (written !== bytes.length) fail(`wrote ${written} bytes, expected ${bytes.length}`);

const sha256 = (data: Buffer) => createHash("sha256").update(data).digest("hex");
const sourceHash = sha256(bytes);
if (sha256(readFileSync(destination)) !== sourceHash) {
  fail("written file hash differs from bundled artwork");
}

console.log(
  `wrote ${destination}: ${width}x${height} PNG, ${written} bytes ` +
    `(gate: <= ${MAX_BYTES}), sha256 ${sourceHash}`,
);
