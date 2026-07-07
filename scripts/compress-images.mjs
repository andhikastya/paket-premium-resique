import sharp from "sharp";
import { readdir, mkdir } from "fs/promises";
import { join, basename } from "path";

const SRC = "src/imports/LpResique-1";
const OUT = "src/assets/images";

await mkdir(OUT, { recursive: true });

const files = (await readdir(SRC)).filter(f => f.endsWith(".png"));

console.log(`Compressing ${files.length} images → WebP…\n`);

for (const file of files) {
  const input  = join(SRC, file);
  const name   = basename(file, ".png");
  const output = join(OUT, `${name}.webp`);

  const meta = await sharp(input).metadata();
  await sharp(input)
    .webp({ quality: 72, effort: 5 })
    .toFile(output);

  const { size: before } = await import("fs").then(m => m.promises.stat(input));
  const { size: after  } = await import("fs").then(m => m.promises.stat(output));
  const pct = Math.round((1 - after / before) * 100);

  console.log(`  ${file.slice(0,8)}…  ${(before/1024).toFixed(0)}KB → ${(after/1024).toFixed(0)}KB  (-${pct}%)`);
}

console.log("\nDone. Update imports to use src/assets/images/*.webp");
