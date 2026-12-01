// Génère les icônes PNG de l'app (aucun dépendance, Node standard uniquement).
// Usage : node scripts/make-icons.mjs
import zlib from "node:zlib";
import { Buffer } from "node:buffer";
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const root = path.join(path.dirname(fileURLToPath(import.meta.url)), "..");
const assets = path.join(root, "assets");
fs.mkdirSync(assets, { recursive: true });

const CRC_TABLE = (() => {
  const t = new Int32Array(256);
  for (let n = 0; n < 256; n++) {
    let c = n;
    for (let k = 0; k < 8; k++) c = c & 1 ? 0xedb88320 ^ (c >>> 1) : c >>> 1;
    t[n] = c;
  }
  return t;
})();

function crc32(buf) {
  let c = 0xffffffff;
  for (let i = 0; i < buf.length; i++) c = CRC_TABLE[(c ^ buf[i]) & 0xff] ^ (c >>> 8);
  return (c ^ 0xffffffff) >>> 0;
}

function chunk(type, data) {
  const out = Buffer.alloc(8 + data.length + 4);
  out.writeUInt32BE(data.length, 0);
  out.write(type, 4, "ascii");
  data.copy(out, 8);
  out.writeUInt32BE(crc32(out.subarray(4, 8 + data.length)), 8 + data.length);
  return out;
}

function encodePNG(width, height, pixel) {
  const sig = Buffer.from([137, 80, 78, 71, 13, 10, 26, 10]);
  const ihdr = Buffer.alloc(13);
  ihdr.writeUInt32BE(width, 0);
  ihdr.writeUInt32BE(height, 4);
  ihdr[8] = 8; // bit depth
  ihdr[9] = 6; // color type RGBA
  const stride = width * 4 + 1;
  const raw = Buffer.alloc(stride * height);
  for (let y = 0; y < height; y++) {
    raw[y * stride] = 0; // filter none
    for (let x = 0; x < width; x++) {
      const [r, g, b, a] = pixel(x, y);
      const o = y * stride + 1 + x * 4;
      raw[o] = r; raw[o + 1] = g; raw[o + 2] = b; raw[o + 3] = a;
    }
  }
  const idat = zlib.deflateSync(raw, { level: 9 });
  return Buffer.concat([sig, chunk("IHDR", ihdr), chunk("IDAT", idat), chunk("IEND", Buffer.alloc(0))]);
}

const ORANGE = [255, 106, 26, 255];
const DARK = [11, 13, 18, 255];
const WHITE = [255, 255, 255, 255];
const TRANSPARENT = [0, 0, 0, 0];

// Glyphe "W" 5x7
const W = [
  "X...X",
  "X...X",
  "X...X",
  "X.X.X",
  "X.X.X",
  ".X.X.",
  ".X.X.",
];

function drawW(size, bg, fg) {
  const scale = Math.max(1, Math.floor(size / 12));
  const gw = 5 * scale;
  const gh = 7 * scale;
  const ox = Math.floor((size - gw) / 2);
  const oy = Math.floor((size - gh) / 2);
  return (x, y) => {
    if (x >= ox && x < ox + gw && y >= oy && y < oy + gh) {
      const gx = Math.floor((x - ox) / scale);
      const gy = Math.floor((y - oy) / scale);
      if (W[gy][gx] === "X") return fg;
    }
    return bg;
  };
}

function write(name, size, pixel) {
  const buf = encodePNG(size, size, pixel);
  fs.writeFileSync(path.join(assets, name), buf);
  console.log("écrit", path.join("assets", name), buf.length, "octets");
}

write("icon.png", 1024, drawW(1024, ORANGE, DARK));
write("favicon.png", 48, drawW(48, ORANGE, DARK));
write("android-icon-background.png", 1024, () => DARK);
write("android-icon-foreground.png", 1024, drawW(1024, TRANSPARENT, ORANGE));
write("android-icon-monochrome.png", 1024, drawW(1024, TRANSPARENT, WHITE));
console.log("Icônes générées dans assets/");
