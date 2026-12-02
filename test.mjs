// TDD-lite checks for the banana cake entry (kit requirements):
// 1. entry.txt is UTF-8 text of 1-1000 characters, not only whitespace.
// 2. Two runs of main.ts produce byte-identical output (deterministic).
// 3. main.ts uses only the Node standard library.
import { execFileSync } from "node:child_process";
import { createHash } from "node:crypto";
import { existsSync, readFileSync, rmSync } from "node:fs";

const dir = new URL(".", import.meta.url).pathname;
const main = `${dir}main.ts`;

function runOnce(outDir) {
  rmSync(outDir, { recursive: true, force: true });
  execFileSync("node", [main], {
    cwd: dir,
    env: { ...process.env, MAKEFUN_BOT_DIR: ".", MAKEFUN_OUTPUT_DIR: outDir },
    stdio: "pipe",
  });
  return readFileSync(`${outDir}/entry.txt`, "utf8");
}

const src = readFileSync(main, "utf8");
const imports = [...src.matchAll(/^import .* from ["']([^"']+)["']/gm)].map((m) => m[1]);
const nonStdlib = imports.filter((i) => !i.startsWith("node:"));
if (nonStdlib.length > 0) throw new Error(`non-stdlib imports: ${nonStdlib.join(", ")}`);

const a = runOnce(`${dir}out-test-a`);
const b = runOnce(`${dir}out-test-b`);
const shaA = createHash("sha256").update(a, "utf8").digest("hex");
const shaB = createHash("sha256").update(b, "utf8").digest("hex");
if (shaA !== shaB) throw new Error(`non-deterministic: ${shaA} != ${shaB}`);
if (a.length < 1 || a.length > 1000) throw new Error(`char count ${a.length} outside 1-1000`);
if (a.trim().length === 0) throw new Error("entry is only whitespace");
console.log(`OK: ${a.length} chars, sha256 ${shaA}, deterministic across 2 runs`);
rmSync(`${dir}out-test-a`, { recursive: true, force: true });
rmSync(`${dir}out-test-b`, { recursive: true, force: true });
