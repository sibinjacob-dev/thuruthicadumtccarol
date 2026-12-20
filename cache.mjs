import { readdirSync, readFileSync, writeFileSync } from "node:fs";
import { createHash } from "node:crypto";
const files = readdirSync("dist", { recursive: true, withFileTypes: true })
  .filter((f) => f.isFile() && f.name !== "sw.js")
  .map(
    (f) =>
      f.parentPath.replaceAll("\\", "/").replace(/^dist\/?/, "") +
      (f.parentPath === "dist" ? "" : "/") +
      f.name,
  );
const hash = createHash("sha256");
for (const f of files) hash.update(f).update(readFileSync("dist/" + f));
const worker = readFileSync("worker.js", "utf8");
writeFileSync(
  "dist/sw.js",
  "const files=" +
    JSON.stringify(files) +
    ', version="' +
    hash.update(worker).digest("hex").slice(0, 16) +
    '";\n' +
    worker,
);
