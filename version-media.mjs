// Adds a content hash to media URLs in public/*.html (e.g. showcase.mp4?v=1a2b3c4d), so browsers fetch a
// re-rendered video instead of the copy they cached for a week. Run after changing anything in public/media.
import { createHash } from "node:crypto";
import { readFileSync, readdirSync, writeFileSync } from "node:fs";

const hash = (file) => createHash("sha256").update(readFileSync(file)).digest("hex").slice(0, 8);
for (const page of readdirSync("public").filter((f) => f.endsWith(".html"))) {
  const path = `public/${page}`;
  const html = readFileSync(path, "utf8").replace(/(\/media\/[\w.-]+)(\?v=\w+)?/g, (_, url) => `${url}?v=${hash(`public${url}`)}`);
  writeFileSync(path, html);
}
