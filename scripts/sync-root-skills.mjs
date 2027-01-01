import { mkdir, readdir, readFile, writeFile } from "node:fs/promises";
import path from "node:path";

const sourceDir = path.resolve("src/content/skills");
const outputDir = path.resolve("skills");

function parseFrontmatter(markdown) {
  const match = markdown.match(/^---\n([\s\S]*?)\n---\n?([\s\S]*)$/);
  if (!match) {
    throw new Error("Missing YAML frontmatter");
  }
  const fields = {};
  for (const line of match[1].split("\n")) {
    const field = line.match(/^([A-Za-z0-9_]+):\s*(.*)$/);
    if (!field) continue;
    fields[field[1]] = field[2].replace(/^"(.*)"$/, "$1");
  }
  return { fields, body: match[2].trim() };
}

function yamlQuote(value) {
  return JSON.stringify(value);
}

const files = (await readdir(sourceDir)).filter((file) => file.endsWith(".md")).sort();
if (files.length === 0) {
  throw new Error("No skill markdown files found in src/content/skills");
}

for (const file of files) {
  const markdown = await readFile(path.join(sourceDir, file), "utf8");
  const { fields, body } = parseFrontmatter(markdown);
  const slug = fields.slug;
  const description = fields.summary;
  if (!slug || !description) {
    throw new Error(`Missing slug or summary in ${file}`);
  }
  const output = [
    "---",
    `name: ${slug}`,
    `description: ${yamlQuote(description)}`,
    "---",
    "",
    body,
    "",
  ].join("\n");
  const dir = path.join(outputDir, slug);
  await mkdir(dir, { recursive: true });
  await writeFile(path.join(dir, "SKILL.md"), output);
}

console.log(`Synced ${files.length} root SKILL.md files.`);
