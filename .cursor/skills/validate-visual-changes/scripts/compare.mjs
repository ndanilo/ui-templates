#!/usr/bin/env node
/**
 * Compare two PNGs with pixelmatch; write a diff heatmap and optional JSON report.
 *
 * Usage:
 *   node compare.mjs --expected a.png --actual b.png --diff diff.png --threshold 0.12
 */

import { createReadStream, createWriteStream } from "node:fs";
import { mkdir, writeFile } from "node:fs/promises";
import path from "node:path";
import { PNG } from "pngjs";
import pixelmatch from "pixelmatch";

function arg(name, fallback) {
  const idx = process.argv.indexOf(`--${name}`);
  if (idx === -1) return fallback;
  const next = process.argv[idx + 1];
  if (!next || next.startsWith("--")) {
    throw new Error(`Missing value for --${name}`);
  }
  return next;
}

function readPng(filePath) {
  return new Promise((resolve, reject) => {
    createReadStream(filePath)
      .pipe(new PNG())
      .on("parsed", function onParsed() {
        resolve(this);
      })
      .on("error", reject);
  });
}

function writePng(filePath, png) {
  return new Promise((resolve, reject) => {
    const stream = createWriteStream(filePath);
    png.pack().pipe(stream);
    stream.on("finish", resolve);
    stream.on("error", reject);
  });
}

/** Nearest-neighbor resize into a new PNG of target size. */
function resizeNearest(src, width, height) {
  const out = new PNG({ width, height });
  for (let y = 0; y < height; y += 1) {
    const sy = Math.min(src.height - 1, Math.floor((y / height) * src.height));
    for (let x = 0; x < width; x += 1) {
      const sx = Math.min(src.width - 1, Math.floor((x / width) * src.width));
      const si = (src.width * sy + sx) << 2;
      const di = (width * y + x) << 2;
      out.data[di] = src.data[si];
      out.data[di + 1] = src.data[si + 1];
      out.data[di + 2] = src.data[si + 2];
      out.data[di + 3] = src.data[si + 3];
    }
  }
  return out;
}

async function main() {
  const expectedPath = arg("expected");
  const actualPath = arg("actual");
  const diffPath = arg("diff");
  const reportPath = arg("report", "");
  const threshold = Number(arg("threshold", "0.12"));
  const aa = Number(arg("aa", "0.1"));

  if (!expectedPath || !actualPath || !diffPath) {
    console.error(
      "Required: --expected <png> --actual <png> --diff <png> [--threshold 0.12] [--aa 0.1] [--report report.json]",
    );
    process.exit(2);
  }

  if (![threshold, aa].every((n) => Number.isFinite(n) && n >= 0 && n <= 1)) {
    console.error("--threshold and --aa must be numbers between 0 and 1");
    process.exit(2);
  }

  const expectedRaw = await readPng(expectedPath);
  const actualRaw = await readPng(actualPath);

  const width = Math.min(expectedRaw.width, actualRaw.width);
  const height = Math.min(expectedRaw.height, actualRaw.height);
  const sizeMismatch =
    expectedRaw.width !== actualRaw.width ||
    expectedRaw.height !== actualRaw.height;

  const expected =
    expectedRaw.width === width && expectedRaw.height === height
      ? expectedRaw
      : resizeNearest(expectedRaw, width, height);
  const actual =
    actualRaw.width === width && actualRaw.height === height
      ? actualRaw
      : resizeNearest(actualRaw, width, height);

  const diff = new PNG({ width, height });
  const mismatchedPixels = pixelmatch(
    expected.data,
    actual.data,
    diff.data,
    width,
    height,
    {
      threshold: aa,
      includeAA: true,
    },
  );

  const totalPixels = width * height;
  const mismatchRatio = totalPixels === 0 ? 1 : mismatchedPixels / totalPixels;
  const passed = mismatchRatio <= threshold;

  await mkdir(path.dirname(path.resolve(diffPath)), { recursive: true });
  await writePng(diffPath, diff);

  const report = {
    ok: passed,
    passed,
    mismatchRatio,
    mismatchPercent: Number((mismatchRatio * 100).toFixed(3)),
    mismatchedPixels,
    totalPixels,
    threshold,
    aa,
    sizeMismatch,
    expected: {
      path: path.resolve(expectedPath),
      width: expectedRaw.width,
      height: expectedRaw.height,
    },
    actual: {
      path: path.resolve(actualPath),
      width: actualRaw.width,
      height: actualRaw.height,
    },
    compared: { width, height },
    diff: path.resolve(diffPath),
  };

  if (reportPath) {
    await mkdir(path.dirname(path.resolve(reportPath)), { recursive: true });
    await writeFile(reportPath, `${JSON.stringify(report, null, 2)}\n`, "utf8");
  }

  console.log(JSON.stringify(report, null, 2));
  process.exit(passed ? 0 : 1);
}

main().catch((err) => {
  console.error(err instanceof Error ? err.message : err);
  process.exit(1);
});
