import { mkdir, writeFile } from "node:fs/promises";
import sharp from "sharp";

const output = new URL("../public/projects/", import.meta.url);

// Crop coordinates are in the original screenshot's pixels, not CSS pixels.
const screenshots = {
  timelife: {
    source: "timelife/main/docs/images/family.png",
    size: [1440, 900],
    crop: { left: 876, top: 270, width: 564, height: 423 },
  },
  disksprawl: {
    source: "disksprawl/main/docs/screenshots/mobile.png",
    size: [780, 1688],
    crop: { left: 26, top: 960, width: 728, height: 546 },
  },
  finlytics: {
    source: "Finlytics/main/docs/screenshots/analytics.png",
    size: [1920, 1080],
    crop: { left: 291, top: 333, width: 768, height: 360 },
  },
  juntia: {
    source: "juntia/main/docs/screenshots/actions-board.png",
    size: [1440, 900],
    crop: { left: 15, top: 426, width: 640, height: 300 },
  },
  powershell: {
    source: "PowershellTerminal/main/assets/Terminal-Font.png",
    size: [1088, 607],
    crop: { left: 329, top: 141, width: 339, height: 158 },
  },
};

async function prepare([name, { source, size, crop }]) {
  const url = `https://raw.githubusercontent.com/DrDonoso/${source}`;
  const response = await fetch(url, { signal: AbortSignal.timeout(30_000) });
  if (!response.ok) throw new Error(`${url}: HTTP ${response.status}`);

  const image = sharp(await response.arrayBuffer());
  const { format, width, height } = await image.metadata();
  if (format !== "png" || width !== size[0] || height !== size[1]) {
    throw new Error(`${name}: got ${format} ${width}x${height}. Check the source and crop before updating.`);
  }

  const full = await image.clone().webp({ lossless: true }).toBuffer();
  const preview = await image.extract(crop).webp({ lossless: true }).toBuffer();
  return { name, full, preview };
}

// A failed download or invalid crop must not replace any reviewed previews.
const images = await Promise.all(Object.entries(screenshots).map(prepare));
await mkdir(output, { recursive: true });
for (const { name, full, preview } of images) {
  await writeFile(new URL(`${name}.webp`, output), preview);
  await writeFile(new URL(`${name}-full.webp`, output), full);
  console.log(`Updated ${name} preview and full screenshot`);
}
