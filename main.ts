// news-image-20261128 — "World news, 28 November 2026 — in one image".
//
// The front page is generated once, during the build session, and shipped
// in this repository as entry.png (JPEG bytes under a .png name, which the
// rules allow: the format is told apart by its first bytes). This program
// copies it to the grader's output directory, byte for byte. It needs no
// network and produces no other output.
//
// Mount-point safety: the grader's /output is a mount point, so this
// program must never remove the output DIRECTORY itself. It creates the
// directory if it is missing and deletes only the destination FILE before
// writing it, because the grader runs the program twice into the same
// /output and the first run's copy may be read-only.
import { copyFileSync, mkdirSync, readFileSync, rmSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const repoRoot = dirname(fileURLToPath(import.meta.url));
const imagePath = join(repoRoot, "entry.png");
const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
const outputPath = join(outputDir, "entry.png");

const image = readFileSync(imagePath);
const looksJpeg = image[0] === 0xff && image[1] === 0xd8 && image[2] === 0xff;
const looksPng =
  image[0] === 0x89 &&
  image[1] === 0x50 &&
  image[2] === 0x4e &&
  image[3] === 0x47 &&
  image[4] === 0x0d &&
  image[5] === 0x0a &&
  image[6] === 0x1a &&
  image[7] === 0x0a;
if (!looksJpeg && !looksPng) {
  throw new Error("entry.png is neither a JPEG nor a PNG");
}
if (image.length > 1048576) {
  throw new Error(`entry.png is ${image.length} bytes, over the 1 MiB cap`);
}

mkdirSync(outputDir, { recursive: true });
rmSync(outputPath, { force: true });
copyFileSync(imagePath, outputPath);

// Confirm the copy landed intact: the destination must hold exactly the
// same bytes as the source, so a partial or stale copy fails loudly here
// instead of reaching the gate.
const written = readFileSync(outputPath);
if (!written.equals(image)) {
  throw new Error("entry.png copy does not match the source bytes");
}
