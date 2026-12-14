import fs from "node:fs";
import path from "node:path";
import sharp from "sharp";

const dir = path.join(process.cwd(), "public", "icons");
fs.mkdirSync(dir, { recursive: true });

async function make(size, file, maskable = false) {
  const fontSize = Math.round(size * (maskable ? 0.28 : 0.34));
  const barY = size - Math.round(size * 0.18);
  const pad = Math.round(size * 0.18);
  const barH = Math.max(2, Math.round(size * 0.012));
  const svg = Buffer.from(`<svg xmlns="http://www.w3.org/2000/svg" width="${size}" height="${size}" viewBox="0 0 ${size} ${size}">
  <rect width="${size}" height="${size}" fill="#181510"/>
  <text x="50%" y="52%" dominant-baseline="middle" text-anchor="middle"
    font-family="Georgia, 'Times New Roman', serif" font-size="${fontSize}" font-weight="600" fill="#FAF3E5">DK</text>
  <rect x="${pad}" y="${barY}" width="${size - pad * 2}" height="${barH}" fill="#C8A878"/>
</svg>`);
  await sharp(svg).png().toFile(path.join(dir, file));
  console.log("wrote", file);
}

await make(192, "icon-192.png");
await make(512, "icon-512.png");
await make(192, "icon-maskable-192.png", true);
await make(512, "icon-maskable-512.png", true);
await make(180, "apple-touch-icon.png");
