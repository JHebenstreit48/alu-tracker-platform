import * as fs from "fs";
import * as path from "path";
import { NOT_ON_MEI } from "@/scripts/maintenance/removeMei/notOnMei";

const TARGET = "mei";
const write = process.argv.slice(2).includes("--write");

const root = path.resolve(__dirname, "../../../seeds/cars");
const sourcesPattern = /("sources"\s*:\s*\[)([\s\S]*?)(\])/;
const keyPattern = /"normalizedKey"\s*:\s*"([^"]+)"/;
const targets = new Set(NOT_ON_MEI);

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

// Rebuilds the array in the same style (one line or multi-line) as before
function buildInner(items: string[], originalInner: string): string {
  const quoted = items.map((s) => JSON.stringify(s));
  if (!originalInner.includes("\n")) return quoted.join(", ");
  const itemIndent = /\n([ \t]*)\S/.exec(originalInner)?.[1] ?? "  ";
  const closeIndent = /\n([ \t]*)$/.exec(originalInner)?.[1] ?? "";
  return `\n${quoted.map((q) => itemIndent + q).join(",\n")}\n${closeIndent}`;
}

const removed: string[] = [];
const wouldBeEmpty: string[] = [];
const seen = new Set<string>();

for (const file of findCarJson(root)) {
  const rel = path.relative(root, file);
  const text = fs.readFileSync(file, "utf8");

  const key = keyPattern.exec(text)?.[1];
  if (!key || !targets.has(key)) continue;
  seen.add(key);

  const match = sourcesPattern.exec(text);
  const sources = match ? parseSources(match[2]) : null;
  if (!match || !sources) continue;

  const kept = sources.filter((s) => s.trim().toLowerCase() !== TARGET);
  if (kept.length === sources.length) continue; // no MEI here
  if (kept.length === 0) {
    wouldBeEmpty.push(rel);
    continue;
  }

  const [whole, open, inner, close] = match;
  const updated = text.replace(whole, `${open}${buildInner(kept, inner)}${close}`);
  if (write) fs.writeFileSync(file, updated, "utf8");
  removed.push(rel);
}

const unmatched = NOT_ON_MEI.filter((k) => !seen.has(k));

console.log(write ? "WRITE MODE" : "DRY RUN (add --write to save)");
console.log(`Cars in not-on-MEI list: ${NOT_ON_MEI.length}`);
console.log(`${write ? "Removed MEI from" : "Would remove MEI from"}: ${removed.length}`);
removed.forEach((r) => console.log("  " + r));
console.log(`Already without MEI: ${seen.size - removed.length - wouldBeEmpty.length}`);
if (wouldBeEmpty.length) {
  console.log(`Skipped, MEI is their only source: ${wouldBeEmpty.length}`);
  wouldBeEmpty.forEach((r) => console.log("  " + r));
}
if (unmatched.length) {
  console.log(`Keys not found in any car.json: ${unmatched.length}`);
  unmatched.forEach((k) => console.log("  " + k));
}