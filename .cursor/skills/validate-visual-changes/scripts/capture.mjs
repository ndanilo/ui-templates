#!/usr/bin/env node
/**
 * Capture a viewport (or element) screenshot with Playwright.
 *
 * Usage:
 *   node capture.mjs --url http://localhost:5173/ --out ./actual --name desktop --width 1440 --height 900
 */

import { mkdir } from "node:fs/promises";
import path from "node:path";
import { chromium } from "playwright";

function arg(name, fallback) {
  const idx = process.argv.indexOf(`--${name}`);
  if (idx === -1) return fallback;
  const next = process.argv[idx + 1];
  if (!next || next.startsWith("--")) {
    throw new Error(`Missing value for --${name}`);
  }
  return next;
}

function hasFlag(name) {
  return process.argv.includes(`--${name}`);
}

async function main() {
  const url = arg("url");
  const outDir = arg("out");
  const name = arg("name", "shot");
  const width = Number(arg("width", "1440"));
  const height = Number(arg("height", "900"));
  const dpr = Number(arg("dpr", "1"));
  const waitMs = Number(arg("wait-ms", "500"));
  const selector = arg("selector", "");
  const fullPage = hasFlag("full-page");

  if (!url || !outDir) {
    console.error(
      "Required: --url <url> --out <dir> [--name desktop] [--width 1440] [--height 900] [--full-page] [--selector css] [--wait-ms 500] [--dpr 1]",
    );
    process.exit(2);
  }

  if (![width, height, dpr, waitMs].every((n) => Number.isFinite(n) && n > 0)) {
    console.error("width, height, dpr, and wait-ms must be positive numbers");
    process.exit(2);
  }

  await mkdir(outDir, { recursive: true });
  const outPath = path.resolve(outDir, `${name}.png`);

  const browser = await chromium.launch({ headless: true });
  try {
    const page = await browser.newPage({
      viewport: { width, height },
      deviceScaleFactor: dpr,
    });

    await page.goto(url, { waitUntil: "networkidle", timeout: 60_000 });
    if (waitMs > 0) {
      await new Promise((resolve) => setTimeout(resolve, waitMs));
    }

    // Stabilize fonts where supported
    await page.evaluate(async () => {
      if (document.fonts?.ready) {
        await document.fonts.ready;
      }
    });

    if (selector) {
      const locator = page.locator(selector).first();
      await locator.waitFor({ state: "visible", timeout: 30_000 });
      await locator.screenshot({ path: outPath, type: "png" });
    } else {
      await page.screenshot({
        path: outPath,
        type: "png",
        fullPage,
      });
    }

    console.log(
      JSON.stringify({
        ok: true,
        path: outPath,
        url,
        width,
        height,
        dpr,
        fullPage,
        selector: selector || null,
      }),
    );
  } finally {
    await browser.close();
  }
}

main().catch((err) => {
  console.error(err instanceof Error ? err.message : err);
  process.exit(1);
});
