/** Contact sheet for reviewing photos: `bun pipeline/sheet.ts out.jpg a.webp b.webp …`. */
import sharp from "sharp";

const [out, ...files] = process.argv.slice(2);
if (!out || files.length === 0) throw new Error("usage: sheet.ts out.jpg files…");
const W = Number(process.env.W ?? 360);
const H = Number(process.env.H ?? 260);
const tiles = await Promise.all(
  files.map(async (f) => ({ input: await sharp(f).resize(W, H, { fit: "cover" }).toBuffer() })),
);
const cols = Number(process.env.COLS ?? 4);
const rows = Math.ceil(tiles.length / cols);
await sharp({ create: { width: cols * W, height: rows * H, channels: 3, background: "#fff" } })
  .composite(tiles.map((t, i) => ({ ...t, left: (i % cols) * W, top: Math.floor(i / cols) * H })))
  .jpeg({ quality: 70 })
  .toFile(out);
