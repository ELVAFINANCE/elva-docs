// Checks every link between the pages, and that no page is missing from the README.
import { existsSync, readdirSync, readFileSync } from "node:fs";
import { dirname, join } from "node:path";

const pages = ["README.md", ...readdirSync("docs").map((f) => `docs/${f}`)], problems = [];
const text = (f) => readFileSync(f, "utf8").replace(/\r\n/g, "\n");
const anchors = (f) => new Set([...text(f).replace(/```[^]*?```/g, "").matchAll(/^#+ (.+)$/gm)].map((m) => m[1].toLowerCase().replace(/[^\p{L}\p{N} _-]/gu, "").replaceAll(" ", "-")));
for (const page of pages) {
  for (const [, link] of text(page).replace(/```[^]*?```/g, "").matchAll(/\]\(([^)\s]+)\)/g)) {
    if (/^(https:|mailto:)/.test(link)) continue;
    const [path, hash] = link.split("#"), file = path ? join(dirname(page), path).replaceAll("\\", "/") : page;
    if (!existsSync(file)) problems.push(`${page}: ${link} doesn't exist`);
    else if (hash && !anchors(file).has(hash)) problems.push(`${page}: ${link} has no such heading`);
  }
  if (page !== "README.md" && !text("README.md").includes(`(${page})`)) problems.push(`${page} isn't in the README`);
}
if (problems.length) { console.error(problems.join("\n")); process.exit(1); }
console.log(`${pages.length} pages, all links work.`);
