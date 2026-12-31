import chromium from "@sparticuz/chromium";
import { brotliDecompressSync } from "node:zlib";
import { existsSync, mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { execFileSync } from "node:child_process";
import { createRequire } from "node:module";
import { dirname, join } from "node:path";
import { tmpdir } from "node:os";

// npm supplies Chromium; no browser-CDN access or global system modifications needed.
export async function browserOptions() {
  if (process.platform !== "linux")
    return {
      executablePath: process.env.PLAYWRIGHT_CHROMIUM_EXECUTABLE_PATH,
      env: process.env,
    };
  const executablePath =
    process.env.PLAYWRIGHT_CHROMIUM_EXECUTABLE_PATH ??
    (await chromium.executablePath());
  const libs = join(tmpdir(), "castiel-browser-libs");
  if (!existsSync(join(libs, "lib/libnspr4.so"))) {
    const require = createRequire(import.meta.url);
    const root = dirname(dirname(require.resolve("@sparticuz/chromium")));
    const archive = join(tmpdir(), "castiel-al2023.tar");
    writeFileSync(
      archive,
      brotliDecompressSync(readFileSync(join(root, "bin/al2023.tar.br"))),
    );
    mkdirSync(libs, { recursive: true });
    execFileSync("tar", ["-xf", archive, "-C", libs]);
  }
  return {
    executablePath,
    args: chromium.args,
    env: {
      ...process.env,
      LD_LIBRARY_PATH: `${libs}/lib${process.env.LD_LIBRARY_PATH ? `:${process.env.LD_LIBRARY_PATH}` : ""}`,
    },
  };
}
