#!/usr/bin/env node
// Renders real preview strips (3 progress frames) of gl-transitions SkSL shaders
// using CanvasKit (Skia) — no FFmpeg, no OpenGL, same drawing engine as the APK.
// Usage: node render_previews.mjs <names.json> <outDir> [GLT_ROOT]
import fs from "node:fs";
import path from "node:path";
import { createRequire } from "node:module";

const require = createRequire(import.meta.url);
const CanvasKitInit = require("canvaskit-wasm");
const { PNG } = require("pngjs");

const [namesFile, outDir, gltRootDefault] = process.argv.slice(2);
if (!namesFile || !outDir) {
  console.error("Usage: node render_previews.mjs <names.json> <outDir> [GLT_ROOT]");
  process.exit(1);
}
const GLT = gltRootDefault || "/home/user/phase0/glt_probe";
const { toSkSL } = await import(path.join(GLT, "scripts/targets/sksl.mjs"));
const { parseTransition } = await import(path.join(GLT, "scripts/catalog/parse-transition.mjs"));

const W = 240, H = 150;
const PROGRESS = [0.25, 0.5, 0.75];

function image(fn) {
  const data = new Uint8Array(W * H * 4);
  for (let y = 0; y < H; y++) for (let x = 0; x < W; x++) {
    const [r, g, b] = fn(x / (W - 1), y / (H - 1), x, y);
    const i = (y * W + x) * 4;
    data[i] = r; data[i + 1] = g; data[i + 2] = b; data[i + 3] = 255;
  }
  return data;
}
const fromImage = image((u, v, x, y) => {
  if (x < 30 && y < 30) return [230, 40, 40];
  if (x % 30 === 0 || y % 30 === 0) return [235, 240, 250];
  const t = (u + v) / 2;
  return [Math.round(20 + 60 * t), Math.round(70 + 40 * t), Math.round(170 + 60 * (1 - t))];
});
const toImage = image((u, v, x, y) => {
  if (x < 30 && y < 30) return [40, 200, 70];
  const d = Math.hypot((u - 0.5) * (W / H), v - 0.5);
  return Math.floor(d * 12) % 2 === 0 ? [240, 170, 60] : [190, 70, 50];
});
const extraImage = image((u, v) => {
  const g = 0.5 + 0.25 * Math.sin(u * 9.0) + 0.25 * Math.cos(v * 7.0 + u * 3.0);
  const c = Math.round(Math.max(0, Math.min(1, g)) * 255);
  return [c, c, c];
});

const CanvasKit = await CanvasKitInit();
function imageShader(rgba) {
  const img = CanvasKit.MakeImage(
    { width: W, height: H, colorType: CanvasKit.ColorType.RGBA_8888,
      alphaType: CanvasKit.AlphaType.Unpremul, colorSpace: CanvasKit.ColorSpace.SRGB },
    rgba, W * 4);
  return img.makeShaderOptions(CanvasKit.TileMode.Clamp, CanvasKit.TileMode.Clamp,
    CanvasKit.FilterMode.Linear, CanvasKit.MipmapMode.None);
}
const fromShader = imageShader(fromImage);
const toShader = imageShader(toImage);
const extraShader = imageShader(extraImage);
const surface = CanvasKit.MakeSurface(W, H);
const canvas = surface.getCanvas();
const readOpts = { width: W, height: H, colorType: CanvasKit.ColorType.RGBA_8888,
  alphaType: CanvasKit.AlphaType.Unpremul, colorSpace: CanvasKit.ColorSpace.SRGB };

const names = JSON.parse(fs.readFileSync(namesFile, "utf8"));
fs.mkdirSync(outDir, { recursive: true });
let ok = 0, fail = 0;
const errors = [];

for (const name of names) {
  const file = path.join(GLT, "transitions", name + ".glsl");
  if (!fs.existsSync(file)) { fail++; errors.push({ name, error: "missing glsl" }); continue; }
  try {
    const { transition } = parseTransition(fs.readFileSync(file, "utf8"), name + ".glsl");
    const src = toSkSL(transition);
    let compileError = "";
    const effect = CanvasKit.RuntimeEffect.Make(src, (e) => (compileError += e));
    if (!effect) throw new Error(compileError.trim() || "compile failed");

    const values = { _resolution: [W, H], ratio: [W / H], progress: [0] };
    for (const [k, v] of Object.entries(transition.defaultParams)) values[k] = [].concat(v).map(Number);
    const uniforms = new Float32Array(effect.getUniformFloatCount());
    const progressSlots = [];
    for (let i = 0; i < effect.getUniformCount(); i++) {
      const uName = effect.getUniformName(i);
      const { slot } = effect.getUniform(i);
      if (uName === "progress") progressSlots.push(slot);
      (values[uName] || []).forEach((v, k) => (uniforms[slot + k] = v));
    }
    const children = [fromShader, toShader, ...transition.textures.map(() => extraShader)];
    const png = new PNG({ width: W * PROGRESS.length, height: H });
    PROGRESS.forEach((p, f) => {
      progressSlots.forEach((s) => (uniforms[s] = p));
      const shader = effect.makeShaderWithChildren(uniforms, children);
      const paint = new CanvasKit.Paint();
      paint.setShader(shader);
      canvas.clear(CanvasKit.TRANSPARENT);
      canvas.drawPaint(paint);
      const pixels = canvas.readPixels(0, 0, readOpts);
      for (let y = 0; y < H; y++) {
        png.data.set(pixels.subarray(y * W * 4, (y + 1) * W * 4),
          (y * W * PROGRESS.length + f * W) * 4);
      }
      paint.delete(); shader.delete();
    });
    effect.delete();
    fs.writeFileSync(path.join(outDir, name + ".png"), PNG.sync.write(png));
    ok++;
  } catch (e) {
    fail++; errors.push({ name, error: String(e.message).slice(0, 200) });
  }
}
console.log(JSON.stringify({ rendered: ok, failed: fail, errors: errors.slice(0, 10) }, null, 2));
