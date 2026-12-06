// main.ts — news-image-20261206 entry runner (Node 22, stdlib only).
//
// Job: copy the bundled front-page image (entry.png) into the grader's
// output directory and prove it satisfies the competition gates before
// writing anything. No third-party modules, no fonts, no network: the
// image is already drawn at build time and ships alongside this file.

import { copyFileSync, existsSync, mkdirSync, readFileSync, statSync, writeFileSync } from "node:fs";
import { basename, dirname, join, resolve } from "node:path";
import { fileURLToPath } from "node:url";

const PNG_SIGNATURE = Buffer.from([0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a]);
const IHDR_CHUNK_TYPE = "IHDR";
const IHDR_LENGTH = 13;

const config = {
  sourceName: "entry.png",
  outputName: "entry.png",
  maxBytes: 1024 * 1024,
  maxWidth: 1024,
  maxHeight: 1024,
  outputDir: process.env.MAKEFUN_OUTPUT_DIR ?? "/output",
};

function hereDir(): string {
  return dirname(fileURLToPath(import.meta.url));
}

function readPngDimensions(png: Buffer): { width: number; height: number } {
  // PNG layout: 8-byte signature, then 4-byte length + 4-byte "IHDR" +
  // 13-byte IHDR payload (width u32be, height u32be, ...).
  if (png.subarray(0, 8).compare(PNG_SIGNATURE) !== 0) {
    throw new Error("entry image is not a PNG (bad magic bytes)");
  }
  if (png.length < 8 + 8 + IHDR_LENGTH) {
    throw new Error("entry image is too short to hold a PNG IHDR chunk");
  }
  const chunkLength = png.readUInt32BE(8);
  const chunkType = png.subarray(12, 16).toString("ascii");
  if (chunkType !== IHDR_CHUNK_TYPE || chunkLength !== IHDR_LENGTH) {
    throw new Error(`expected an ${IHDR_CHUNK_TYPE} chunk first, got ${chunkType}`);
  }
  return {
    width: png.readUInt32BE(16),
    height: png.readUInt32BE(20),
  };
}

function validate(png: Buffer): { width: number; height: number } {
  const { width, height } = readPngDimensions(png);
  if (png.length > config.maxBytes) {
    throw new Error(`entry image is ${png.length} bytes, over the ${config.maxBytes} byte limit`);
  }
  if (width > config.maxWidth || height > config.maxHeight) {
    throw new Error(`entry image is ${width}x${height}, over the ${config.maxWidth}x${config.maxHeight} limit`);
  }
  if (width < 1 || height < 1) {
    throw new Error(`entry image has invalid geometry ${width}x${height}`);
  }
  return { width, height };
}

function ensureOutputDir(dir: string): void {
  mkdirSync(dir, { recursive: true });
}

function run(): void {
  const sourcePath = resolve(join(hereDir(), config.sourceName));
  if (!existsSync(sourcePath)) {
    throw new Error(`bundled entry image not found: ${sourcePath}`);
  }
  const png = readFileSync(sourcePath);
  const geometry = validate(png);

  const outDir = resolve(config.outputDir);
  ensureOutputDir(outDir);
  const targetPath = join(outDir, config.outputName);
  copyFileSync(sourcePath, targetPath);
  if (!existsSync(targetPath)) throw new Error("copy failed: output file was not created");

  // Re-read what we wrote and confirm the copy is intact.
  const written = readFileSync(targetPath);
  if (!written.equals(png)) {
    throw new Error("copied entry image differs from the bundled source");
  }
  const finalStat = statSync(targetPath);
  if (finalStat.size !== png.length) {
    throw new Error(`copied size ${finalStat.size} does not match source size ${png.length}`);
  }
  console.log(
    `wrote ${basename(targetPath)} (${geometry.width}x${geometry.height}, ${finalStat.size} bytes) to ${outDir}`,
  );
}

try {
  run();
} catch (error) {
  console.error(`error: ${error instanceof Error ? error.message : String(error)}`);
  process.exit(1);
}
