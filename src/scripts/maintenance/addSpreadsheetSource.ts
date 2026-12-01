import * as fs from "fs";
import * as path from "path";

const SOURCE = "Community spreadsheet";
const write = process.argv.slice(2).includes("--write");

const root = path.resolve(__dirname, "../../seeds/cars");
const sourcesPattern = /("sources"\s*:\s*\[)([\s\S]*?)(\])/;

function findCarJson(dir: string, found: string[] = []): string[] {
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) findCarJson(full, found);
    else if (entry.name === "car.json") found.push(full);
  }
  return found;
}

function isString(value: unknown): value is string {
  return typeof value === "string";
}

function parseSources(inner: string): string[] | null {
  try {
    const parsed = JSON.parse(`[${inner}]`) as unknown;
    if (!Array.isArray(parsed)) return null;
    const items: unknown[] = parsed;
    return items.every(isString) ? items : null;
  } catch {
    return null;
  }
}

function appendSource(inner: string): string {
  const content = inner.replace(/\s+$/, "");
  const trailing = inner.slice(content.length);
  if (content.trim() === "") return `"${SOURCE}"`;
  // Multi-line arrays: new entry on its own line with the same indent
  const lastLine = /\n([ \t]*)[^\n]*$/.exec(content);
  const separator = lastLine ? `,\n${lastLine[1]}` : ", ";
  return `${content}${separator}"${SOURCE}"${trailing}`;
}

const missing: string[] = [];
const problems: string[] = [];
let alreadyPresent = 0;
let checked = 0;

for (const file of findCarJson(root)) {
  const rel = path.relative(root, file);
  const text = fs.readFileSync(file, "utf8");
  checked++;

  const match = sourcesPattern.exec(text);
  if (!match) {
    problems.push(`${rel}: no "sources" array found`);
    continue;
  }

  const [whole, open, inner, close] = match;
  const sources = parseSources(inner);
  if (!sources) {
    problems.push(`${rel}: could not read "sources"`);
    continue;
  }

  // Already anywhere in the array (ignores case and extra spaces): leave it alone
  if (sources.some((s) => s.trim().toLowerCase() === SOURCE.toLowerCase())) {
    alreadyPresent++;
    continue;
  }

  const updated = text.replace(whole, `${open}${appendSource(inner)}${close}`);
  if (write) fs.writeFileSync(file, updated, "utf8");
  missing.push(rel);
}

console.log(write ? "WRITE MODE" : "DRY RUN (add --write to save)");
console.log(`Checked ${checked} cars`);
console.log(`  Already present: ${alreadyPresent}`);
console.log(`  Missing: ${missing.length}${write ? " (now added)" : ""}`);
if (problems.length) {
  console.log(`  Problems: ${problems.length}`);
  problems.forEach((p) => console.log("    " + p));
  process.exitCode = 1;
}