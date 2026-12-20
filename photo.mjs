import sharp from "sharp";
import { mkdirSync } from "node:fs";
mkdirSync("public", { recursive: true });
for (const width of [900, 1672]) {
  await sharp("originals/church.jpg")
    .resize({ width, withoutEnlargement: true })
    .webp({ quality: 88 })
    .toFile("public/church-" + width + ".webp");
}
