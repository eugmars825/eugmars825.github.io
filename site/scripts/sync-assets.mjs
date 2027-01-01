import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const repoRoot = path.resolve(root, "..");
const outDir = path.join(root, "public");
const mediaDir = path.join(outDir, "media");

fs.rmSync(outDir, { recursive: true, force: true });
fs.mkdirSync(mediaDir, { recursive: true });

const srcRobots = path.join(repoRoot, "robots.txt");
if (!fs.existsSync(srcRobots)) throw new Error(`Missing root robots.txt: ${srcRobots}`);
fs.copyFileSync(srcRobots, path.join(outDir, "robots.txt"));

function copyDir(src, dst) {
  if (!fs.existsSync(src)) throw new Error(`Missing asset directory: ${src}`);
  fs.mkdirSync(dst, { recursive: true });
  let count = 0;
  for (const entry of fs.readdirSync(src, { withFileTypes: true })) {
    if (entry.isFile()) {
      fs.copyFileSync(path.join(src, entry.name), path.join(dst, entry.name));
      count++;
    }
  }
  return count;
}

const portCount = copyDir(path.join(repoRoot, "assets", "portfolio"), path.join(mediaDir, "portfolio"));
const flagCount = copyDir(path.join(repoRoot, "assets", "flagships"), path.join(mediaDir, "flagships"));
const prevCount = copyDir(path.join(repoRoot, "assets", "previews"), path.join(mediaDir, "previews"));
const vidCount = copyDir(path.join(repoRoot, "assets", "video"), path.join(mediaDir, "video"));

for (const name of ["directory-mono-cover.webp", "og-mono-cover.webp"]) {
  const src = path.join(repoRoot, "assets", name);
  if (!fs.existsSync(src)) throw new Error(`Missing cover asset: ${src}`);
  fs.copyFileSync(src, path.join(mediaDir, name));
}

console.log(`Synced robots.txt, ${portCount} portfolio renders, ${flagCount} flagship previews, ${prevCount} site previews, ${vidCount} videos, and 2 mono-color covers.`);
