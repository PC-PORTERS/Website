import fs from "node:fs";
import path from "node:path";

/**
 * Lists all image filenames inside public/assets/InkSplash/.
 */
export function getInkSplashFiles(): string[] {
  const dir = path.join(process.cwd(), "public", "assets", "InkSplash");
  if (!fs.existsSync(dir)) return [];

  return fs
    .readdirSync(dir)
    .filter((file) => /\.(png|webp|svg)$/i.test(file) && !file.startsWith("."))
    .sort((a, b) => a.localeCompare(b));
}
