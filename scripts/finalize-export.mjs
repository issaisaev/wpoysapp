import { readdir, readFile, writeFile } from "node:fs/promises";
import { join } from "node:path";

async function setEnglishLang(directory) {
  for (const entry of await readdir(directory, { withFileTypes: true })) {
    const file = join(directory, entry.name);
    if (entry.isDirectory()) {
      await setEnglishLang(file);
    } else if (entry.name.endsWith(".html")) {
      const html = await readFile(file, "utf8");
      await writeFile(file, html.replace('<html lang="ru"', '<html lang="en"'));
    }
  }
}

await setEnglishLang("out/en");

const basePath = process.env.NEXT_PUBLIC_BASE_PATH ?? "";
if (basePath && !/^\/[A-Za-z0-9._~-]+$/.test(basePath)) {
  throw new Error("NEXT_PUBLIC_BASE_PATH must be a single URL path segment");
}

async function prefixCssAssets(directory) {
  for (const entry of await readdir(directory, { withFileTypes: true })) {
    const file = join(directory, entry.name);
    if (entry.isDirectory()) {
      await prefixCssAssets(file);
    } else if (entry.name.endsWith(".css")) {
      const css = await readFile(file, "utf8");
      await writeFile(file, css.replace(/url\((['"]?)\/(images|fonts)\//g, `url($1${basePath}/$2/`));
    }
  }
}

if (basePath) await prefixCssAssets("out/_next/static/css");
await writeFile("out/.nojekyll", "");
