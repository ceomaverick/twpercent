import fs from "node:fs/promises";
import path from "node:path";
import sharp from "sharp";

const WORK_DIR = path.resolve("public/images/work");
const SIZES = [1140, 2280];
const QUALITY = 90;
const IMAGE_EXTS = new Set([".png", ".jpg", ".jpeg", ".webp", ".avif"]);

async function collectImages(dir, baseDir) {
  const entries = await fs.readdir(dir, { withFileTypes: true });
  const files = [];

  for (const entry of entries) {
    if (entry.isDirectory()) {
      if (entry.name === "1140px" || entry.name === "2280px") continue;
      files.push(...(await collectImages(path.join(dir, entry.name), baseDir)));
    } else if (entry.isFile()) {
      const ext = path.extname(entry.name).toLowerCase();
      if (IMAGE_EXTS.has(ext)) {
        files.push(path.relative(baseDir, path.join(dir, entry.name)));
      }
    }
  }

  return files;
}

async function main() {
  const workTypes = await fs.readdir(WORK_DIR, { withFileTypes: true });
  let processed = 0;

  for (const workType of workTypes) {
    if (!workType.isDirectory()) continue;

    const typeDir = path.join(WORK_DIR, workType.name);
    const images = await collectImages(typeDir, typeDir);

    for (const relPath of images) {
      const srcPath = path.join(typeDir, relPath);
      const parsed = path.parse(relPath);
      const outRel = path.join(parsed.dir, `${parsed.name}.webp`);

      for (const width of SIZES) {
        const destPath = path.join(typeDir, `${width}px`, outRel);
        await fs.mkdir(path.dirname(destPath), { recursive: true });

        await sharp(srcPath)
          .resize({ width, withoutEnlargement: true })
          .webp({ quality: QUALITY })
          .toFile(destPath);
      }

      processed++;
    }

    console.log(`${workType.name}: ${images.length} images -> 1140px & 2280px`);
  }

  console.log(`Done. Processed ${processed} original images.`);
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
