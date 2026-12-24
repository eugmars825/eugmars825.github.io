import fs from "node:fs"; import path from "node:path"; import { fileURLToPath } from "node:url";
const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const outDir = path.join(root, "public");
fs.mkdirSync(outDir, { recursive: true });
const srcRobots = path.join(root, "..", "robots.txt");
if (!fs.existsSync(srcRobots)) throw new Error("Missing root robots.txt");
fs.copyFileSync(srcRobots, path.join(outDir, "robots.txt"));
console.log("Copied root robots.txt into site/public/robots.txt");
