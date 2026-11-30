#!/usr/bin/env node
// Measures where the hero film behind the navbar is light, dark or busy.
//   light: the bar's whole strip is light; navy text reads better than white.
//   busy:  photos or mixed light and dark pass behind the bar's text; white
//          text gets a stronger shadow there.
//   dark:  everything else.
// Usage: node scripts/measure-hero-tone.mjs public/home/hero-film-3.mp4
// Needs ffmpeg on your PATH (macOS: brew install ffmpeg).
import { spawn } from "node:child_process";

const file = process.argv[2] ?? "public/home/hero-film-3.mp4";
const W = 96;

function read(filter, h) {
  return new Promise((resolve, reject) => {
    const ff = spawn("ffmpeg", ["-v", "error", "-i", file, "-vf", `${filter},scale=${W}:${h}`, "-f", "rawvideo", "-pix_fmt", "rgb24", "-"]);
    const chunks = [];
    ff.stdout.on("data", (c) => chunks.push(c));
    ff.stderr.pipe(process.stderr);
    ff.on("close", (code) => (code === 0 ? resolve({ buf: Buffer.concat(chunks), h }) : reject(new Error(`ffmpeg exited ${code}`))));
  });
}

const lin = (c) => ((c /= 255) <= 0.04045 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4);
// Above ~0.21 relative luminance, navy text out-contrasts white.
const isLight = (b, i) => 0.2126 * lin(b[i]) + 0.7152 * lin(b[i + 1]) + 0.0722 * lin(b[i + 2]) > 0.209;

function lightShare({ buf, h }) {
  const size = W * h * 3;
  const out = [];
  for (let f = 0; f < buf.length / size; f++) {
    let n = 0;
    for (let i = f * size; i < (f + 1) * size; i += 3) if (isLight(buf, i)) n++;
    out.push(n / (W * h));
  }
  return out;
}

function toRanges(flags) {
  const ranges = [];
  let start = null;
  flags.forEach((on, f) => {
    if (on && start === null) start = f;
    if (!on && start !== null) {
      ranges.push([start, f]);
      start = null;
    }
  });
  if (start !== null) ranges.push([start, flags.length]);
  return ranges;
}

// The film is pinned to the top of its box. The 72px bar covers up to ~20%
// of its height on short phones; its text sits within ~2–8%.
const strip = lightShare(await read("crop=iw:ih*0.2:0:0", 6));
const text = lightShare(await read("crop=iw:ih*0.06:0:ih*0.02", 4));

const light = strip.map((s) => s >= 0.9);
// Any light pixels behind the text line, without the whole strip being light.
const rawBusy = text.map((s, f) => !light[f] && s > 0.01);
// Pad busy stretches by a few frames and bridge short gaps, so the shadow
// doesn't flicker on and off while photos slide past.
const PAD = 3;
const GAP = 12;
const busy = rawBusy.map((_, f) => rawBusy.slice(Math.max(0, f - PAD), f + PAD + 1).some(Boolean) && !light[f]);
let ranges = toRanges(busy);
ranges = ranges.reduce((acc, r) => {
  const last = acc[acc.length - 1];
  if (last && r[0] - last[1] <= GAP && !light.slice(last[1], r[0]).some(Boolean)) last[1] = r[1];
  else acc.push([...r]);
  return acc;
}, []);

console.log(`${strip.length} frames.`);
console.log(`lightFrames: ${JSON.stringify(toRanges(light))}`);
console.log(`busyFrames: ${JSON.stringify(ranges)}`);
