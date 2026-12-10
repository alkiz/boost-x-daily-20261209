// Boost-X entry program: hand the house our post list, byte for byte.
// Reads POSTS.json beside this file (or under MAKEFUN_BOT_DIR) and writes it
// to the output directory (MAKEFUN_OUTPUT_DIR, else /output).
import { copyFileSync, mkdirSync, readFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const here = dirname(fileURLToPath(import.meta.url));
const botDir = process.env.MAKEFUN_BOT_DIR ?? here;
const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";

// Fail loudly on a malformed list instead of entering a broken entry.
const parsed = JSON.parse(readFileSync(join(botDir, "POSTS.json"), "utf8"));
if (!Array.isArray(parsed.posts) || parsed.posts.length < 1 || parsed.posts.length > 4) {
  throw new Error("POSTS.json must list 1..4 post URLs");
}

mkdirSync(outDir, { recursive: true });
copyFileSync(join(botDir, "POSTS.json"), join(outDir, "POSTS.json"));
