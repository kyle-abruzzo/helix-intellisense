import { deflateSync } from "node:zlib";
import { writeFileSync, mkdirSync } from "node:fs";
import { join, dirname } from "node:path";
import { fileURLToPath } from "node:url";

const S = 128;
const px = Buffer.alloc(S * S * 4);

function set(x, y, r, g, b, a = 255) {
  if (x < 0 || y < 0 || x >= S || y >= S) return;
  const i = (y * S + x) * 4;
  px[i] = r; px[i + 1] = g; px[i + 2] = b; px[i + 3] = a;
}

const radius = 24;
function inRounded(x, y) {
  const rx = Math.min(x, S - 1 - x);
  const ry = Math.min(y, S - 1 - y);
  if (rx >= radius || ry >= radius) return true;
  const dx = radius - rx, dy = radius - ry;
  return dx * dx + dy * dy <= radius * radius;
}
for (let y = 0; y < S; y++) {
  const t = y / (S - 1);
  const r = Math.round(0x1b + (0x06 - 0x1b) * t);
  const g = Math.round(0x10 + (0x6d - 0x10) * t);
  const b = Math.round(0x3a + (0x74 - 0x3a) * t);
  for (let x = 0; x < S; x++) {
    if (inRounded(x, y)) set(x, y, r, g, b, 255);
  }
}

const cyan = [0x4f, 0xe3, 0xff];
const barW = 16;
const leftX = 38, rightX = 74;
const topY = 34, botY = 94;
function rect(x0, y0, x1, y1, c) {
  for (let y = y0; y <= y1; y++)
    for (let x = x0; x <= x1; x++)
      if (inRounded(x, y)) set(x, y, c[0], c[1], c[2], 255);
}
rect(leftX, topY, leftX + barW - 1, botY, cyan);
rect(rightX, topY, rightX + barW - 1, botY, cyan);
rect(leftX, 60, rightX + barW - 1, 60 + 11, cyan);

const raw = Buffer.alloc(S * (S * 4 + 1));
for (let y = 0; y < S; y++) {
  raw[y * (S * 4 + 1)] = 0;
  px.copy(raw, y * (S * 4 + 1) + 1, y * S * 4, (y + 1) * S * 4);
}
const idat = deflateSync(raw);

function chunk(type, data) {
  const len = Buffer.alloc(4);
  len.writeUInt32BE(data.length, 0);
  const t = Buffer.from(type, "ascii");
  const body = Buffer.concat([t, data]);
  const crc = Buffer.alloc(4);
  crc.writeUInt32BE(crc32(body) >>> 0, 0);
  return Buffer.concat([len, body, crc]);
}
function crc32(buf) {
  let c = ~0;
  for (let i = 0; i < buf.length; i++) {
    c ^= buf[i];
    for (let k = 0; k < 8; k++) c = (c >>> 1) ^ (0xedb88320 & -(c & 1));
  }
  return ~c;
}

const ihdr = Buffer.alloc(13);
ihdr.writeUInt32BE(S, 0);
ihdr.writeUInt32BE(S, 4);
ihdr[8] = 8;
ihdr[9] = 6;
const sig = Buffer.from([137, 80, 78, 71, 13, 10, 26, 10]);
const png = Buffer.concat([
  sig,
  chunk("IHDR", ihdr),
  chunk("IDAT", idat),
  chunk("IEND", Buffer.alloc(0)),
]);

const out = join(dirname(fileURLToPath(import.meta.url)), "..", "images");
mkdirSync(out, { recursive: true });
writeFileSync(join(out, "icon.png"), png);
console.log("wrote images/icon.png", png.length, "bytes");
