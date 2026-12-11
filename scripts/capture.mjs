#!/usr/bin/env node
/**
 * Capture project screenshots for the portfolio.
 *
 * Loads each URL from the JOBS list below in headless Chromium and writes
 * high-quality WebP (q92) at 1x and 2x into public/shots/, so the browser can
 * pick the right density and nothing is ever upscaled.
 *
 *   npm run shots              capture everything
 *   npm run shots -- --only salon
 *
 * Design notes
 * - Captures the VIEWPORT, not the full page. The Shot slots use
 *   `object-fit: cover` at 16/10, so a tall full-page capture would be
 *   cropped down to its top slice. A viewport capture at the same ratio
 *   shows the whole frame with nothing cut off.
 * - 1x and 2x are captured separately (two device-scale-factor contexts)
 *   rather than resampled, so each density is a true render.
 * - Uses the system Chrome/Edge via Playwright `channel`, so no browser
 *   download is needed.
 * - Raw PNG masters are kept in shots-raw/ (gitignored) for re-exporting.
 */

import { mkdir, stat, writeFile } from "node:fs/promises";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { chromium } from "playwright";

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const OUT_DIR = path.join(ROOT, "public", "shots");
const RAW_DIR = path.join(ROOT, "shots-raw");

/** Display aspect of the Shot slots: 16 / 10 (hero, cards, showcase). */
const DESKTOP = { width: 1280, height: 800 };
const MOBILE = { width: 390, height: 844 };

const BASE = {
  restaurant: "https://tyagiisaab.github.io/restaurant/",
  school: "https://tyagiisaab.github.io/web/",
  salon: "https://tyagiisaab.github.io/salon/",
  clinic: "https://tyagiisaab.github.io/clinic/",
  handloom: "https://tyagiisaab.github.io/handloom/",
  aurelia: "https://tyagiisaab.github.io/aurelia-estates/",
  basalt: "https://tyagiisaab.github.io/basalt-athletic/",
};

/**
 * Each job = one screenshot.
 *   file    output name, no extension
 *   url     page to load
 *   section optional CSS selector to scroll into view before capturing
 *   scrollY optional pixel offset to scroll to
 *   device  "desktop" (default) | "mobile"
 *   settle  extra ms to wait after load — SPAs need more
 */
const JOBS = [
  { file: "restaurant-home", url: BASE.restaurant },
  { file: "restaurant-menu", url: BASE.restaurant, section: "#menu" },
  { file: "restaurant-mobile", url: BASE.restaurant, device: "mobile" },

  { file: "school-home", url: BASE.school },
  { file: "school-academics", url: `${BASE.school}academics.html` },
  { file: "school-mobile", url: BASE.school, device: "mobile" },

  { file: "salon-home", url: BASE.salon },
  { file: "salon-services", url: BASE.salon, section: "#services" },
  { file: "salon-mobile", url: BASE.salon, device: "mobile" },

  { file: "clinic-home", url: BASE.clinic },
  { file: "clinic-services", url: `${BASE.clinic}services.html` },
  { file: "clinic-mobile", url: BASE.clinic, device: "mobile" },

  { file: "handloom-home", url: BASE.handloom, settle: 3000 },
  { file: "handloom-craft", url: BASE.handloom, scrollY: 1600, settle: 3000 },
  { file: "handloom-mobile", url: BASE.handloom, device: "mobile", settle: 3000 },

  { file: "aurelia-home", url: BASE.aurelia, settle: 1600 },
  {
    file: "aurelia-projects",
    url: `${BASE.aurelia}projects.html`,
    section: ".section--cream2",
    align: "start",
    settle: 1600,
  },
  { file: "aurelia-mobile", url: BASE.aurelia, device: "mobile", settle: 1600 },

  { file: "basalt-home", url: BASE.basalt, settle: 1600 },
  {
    file: "basalt-training",
    url: `${BASE.basalt}training.html`,
    section: "#strength",
    align: "start",
    settle: 1600,
  },
  { file: "basalt-mobile", url: BASE.basalt, device: "mobile", settle: 1600 },
];

/** Scrollbars read as visual noise in a portfolio shot — hide them. */
const SCROLLBAR_HIDE = `
  ::-webkit-scrollbar { display: none; }
  html { scrollbar-width: none; }
`;

let sharp;
try {
  sharp = (await import("sharp")).default;
} catch {
  sharp = null;
}

/** Use the machine's installed Chrome/Edge so no browser download is needed. */
async function pickChannel() {
  for (const channel of ["chrome", "msedge"]) {
    try {
      const browser = await chromium.launch({ channel });
      await browser.close();
      return channel;
    } catch {
      /* try the next one */
    }
  }
  return undefined;
}

async function captureOne(browser, job, dsf) {
  const mobile = job.device === "mobile";
  const viewport = mobile ? MOBILE : DESKTOP;
  const context = await browser.newContext({
    viewport,
    deviceScaleFactor: dsf,
    isMobile: mobile,
    hasTouch: mobile,
  });
  try {
    const page = await context.newPage();
    await page.goto(job.url, { waitUntil: "load", timeout: 60_000 });
    await page.addStyleTag({ content: SCROLLBAR_HIDE });
    await page.evaluate(() => document.fonts?.ready ?? Promise.resolve());

    if (job.section) {
      const target = page.locator(job.section).first();
      await target.scrollIntoViewIfNeeded({ timeout: 10_000 });
      if (job.align === "start") {
        await target.evaluate((el, pad) => {
          el.scrollIntoView({ block: "start" });
          window.scrollBy(0, -pad);
        }, job.scrollPad ?? 88);
      }
      await page.waitForTimeout(500);
    } else if (job.scrollY) {
      await page.evaluate((y) => window.scrollTo(0, y), job.scrollY);
      await page.waitForTimeout(500);
    }

    await page.waitForTimeout(job.settle ?? 1200);

    return await page.screenshot({ type: "png", caret: "hide" });
  } finally {
    await context.close();
  }
}

async function writeOutputs(job, one, two) {
  const stem = job.file;
  await mkdir(RAW_DIR, { recursive: true });
  await writeFile(path.join(RAW_DIR, `${stem}@1x.png`), one);
  await writeFile(path.join(RAW_DIR, `${stem}@2x.png`), two);

  if (!sharp) {
    throw new Error(
      "`sharp` is not installed — run `npm i -D sharp` to emit WebP. " +
        "Raw PNG masters were still written to shots-raw/.",
    );
  }

  const onePath = path.join(OUT_DIR, `${stem}.webp`);
  const twoPath = path.join(OUT_DIR, `${stem}@2x.webp`);
  await sharp(one).webp({ quality: 92, effort: 6 }).toFile(onePath);
  await sharp(two).webp({ quality: 92, effort: 6 }).toFile(twoPath);

  return {
    one: (await stat(onePath)).size,
    two: (await stat(twoPath)).size,
  };
}

async function main() {
  const only = process.argv.includes("--only")
    ? process.argv[process.argv.indexOf("--only") + 1]
    : null;
  const jobs = only ? JOBS.filter((j) => j.file.includes(only)) : JOBS;
  if (jobs.length === 0) {
    console.error(`No jobs match "--only ${only}".`);
    process.exit(1);
  }

  await mkdir(OUT_DIR, { recursive: true });
  const channel = await pickChannel();
  const browser = await chromium.launch(channel ? { channel } : {});
  console.log(`Capturing ${jobs.length} shot(s) with ${channel ?? "bundled chromium"}…\n`);

  const results = [];
  try {
    for (const job of jobs) {
      try {
        const one = await captureOne(browser, job, 1);
        const two = await captureOne(browser, job, 2);
        const sizes = await writeOutputs(job, one, two);
        results.push({ file: job.file, ...sizes });
        console.log(`  ok  ${job.file}`);
      } catch (error) {
        console.log(`  !!  ${job.file} — ${String(error.message).split("\n")[0]}`);
      }
    }
  } finally {
    await browser.close();
  }

  if (results.length === 0) return;
  console.log("\npublic/shots/");
  let total = 0;
  for (const r of results) {
    total += r.one + r.two;
    console.log(
      `  ${r.file}.webp ${(r.one / 1024).toFixed(0)} KB   ` +
        `${r.file}@2x.webp ${(r.two / 1024).toFixed(0)} KB`,
    );
  }
  console.log(`\n  total ${(total / 1024 / 1024).toFixed(1)} MB across ${results.length} shots`);
}

await main();
