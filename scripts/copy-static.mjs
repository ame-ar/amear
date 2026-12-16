import { copyFile } from "node:fs/promises";
import { cp } from "node:fs/promises";
import { resolve } from "node:path";

const files = ["robots.txt", "sitemap.xml", "manus-routes.json"];
await Promise.all([
  ...files.map((file) => copyFile(resolve(file), resolve("dist", file))),
  cp(resolve("assets"), resolve("dist", "assets"), { recursive: true })
]);
console.log(`Copied ${files.length} public metadata files and the complete assets/ directory to dist/.`);
