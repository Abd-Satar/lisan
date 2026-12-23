// Renders favicon, PWA and Apple icons from the master mark (src/app/icon.svg).
// Run: npm run icons
import sharp from "sharp";
import { readFile, writeFile, mkdir } from "node:fs/promises";
import { fileURLToPath } from "node:url";

const path = (p) => fileURLToPath(new URL(`../${p}`, import.meta.url));
const master = await readFile(path("src/app/icon.svg"));

// Maskable icons need the glyph inside the central 80% safe zone, on a full-bleed background.
const fullBleed = (scale) =>
  Buffer.from(
    master
      .toString()
      .replace('rx="116"', 'rx="0"')
      .replace(/<path/g, `<path transform="translate(${(512 * (1 - scale)) / 2} ${(512 * (1 - scale)) / 2}) scale(${scale})"`),
  );

await mkdir(path("public/icons"), { recursive: true });
await sharp(master).resize(192).png().toFile(path("public/icons/icon-192.png"));
await sharp(master).resize(512).png().toFile(path("public/icons/icon-512.png"));
await sharp(fullBleed(0.8)).resize(512).png().toFile(path("public/icons/maskable-512.png"));
// Apple applies its own rounded corners, so the touch icon is full-bleed too.
await sharp(fullBleed(0.86)).resize(180).png().toFile(path("src/app/apple-icon.png"));

// favicon.ico: an ICO container holding PNG images (supported by every current browser).
const sizes = [16, 32, 48];
const pngs = await Promise.all(sizes.map((s) => sharp(master).resize(s).png().toBuffer()));
const header = Buffer.alloc(6 + 16 * sizes.length);
header.writeUInt16LE(0, 0);
header.writeUInt16LE(1, 2);
header.writeUInt16LE(sizes.length, 4);
let offset = header.length;
sizes.forEach((s, i) => {
  const e = 6 + 16 * i;
  header.writeUInt8(s, e);
  header.writeUInt8(s, e + 1);
  header.writeUInt16LE(1, e + 4);
  header.writeUInt16LE(32, e + 6);
  header.writeUInt32LE(pngs[i].length, e + 8);
  header.writeUInt32LE(offset, e + 12);
  offset += pngs[i].length;
});
await writeFile(path("src/app/favicon.ico"), Buffer.concat([header, ...pngs]));
console.log("Icons written.");
