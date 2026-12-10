import fs from "fs";
import { getBrandSeedFiles } from "@/scripts/DatabaseImports/Brands/seedFs";

const DRY = process.argv.includes("--dry");

const KEY_ORDER = [
  "brand",
  "slug",
  "description",
  "logo",
  "country",
  "established",
  "headquarters",
  "primaryMarket",
  "location",
  "resources",
];

type Json = null | boolean | number | string | Json[] | { [key: string]: Json };

function isPrimitive(v: Json): boolean {
  return v === null || typeof v !== "object";
}

// Known keys first in template order, any extra keys kept at the end.
function orderKeys(obj: { [key: string]: Json }): { [key: string]: Json } {
  const out: { [key: string]: Json } = {};
  for (const key of KEY_ORDER) if (key in obj) out[key] = obj[key];
  for (const key of Object.keys(obj)) if (!(key in out)) out[key] = obj[key];
  return out;
}

// 2-space indent; objects expanded, arrays of plain values kept on one line.
function fmt(value: Json, indent: number): string {
  const pad = " ".repeat(indent);
  const inner = " ".repeat(indent + 2);

  if (Array.isArray(value)) {
    if (!value.length) return "[]";
    if (value.every(isPrimitive)) {
      return `[${value.map((v) => JSON.stringify(v)).join(", ")}]`;
    }
    const items = value.map((v) => inner + fmt(v, indent + 2));
    return `[\n${items.join(",\n")}\n${pad}]`;
  }

  if (value !== null && typeof value === "object") {
    const entries = Object.entries(value);
    if (!entries.length) return "{}";
    const lines = entries.map(
      ([k, v]) => `${inner}${JSON.stringify(k)}: ${fmt(v, indent + 2)}`
    );
    return `{\n${lines.join(",\n")}\n${pad}}`;
  }

  return JSON.stringify(value);
}

function formatFile(raw: string): string {
  const parsed = JSON.parse(raw) as Json;
  const ordered = Array.isArray(parsed)
    ? parsed.map((item) =>
        item && typeof item === "object" && !Array.isArray(item) ? orderKeys(item) : item
      )
    : parsed && typeof parsed === "object"
    ? orderKeys(parsed)
    : parsed;
  return fmt(ordered, 0) + "\n";
}

(function main(): void {
  console.log(`🧹 Formatting brand seed files${DRY ? " (dry run)" : ""}`);
  let changed = 0;
  let failed = 0;

  for (const file of getBrandSeedFiles()) {
    try {
      const raw = fs.readFileSync(file, "utf8");
      const out = formatFile(raw);
      if (out === raw.replace(/\r\n/g, "\n")) continue;

      changed++;
      if (!DRY) fs.writeFileSync(file, out, "utf8");
      console.log(`  ✏️  ${DRY ? "Would format" : "Formatted"} ${file}`);
    } catch (e) {
      failed++;
      console.warn(`  ⚠️ Skipped ${file}: ${e instanceof Error ? e.message : String(e)}`);
    }
  }

  console.log(`✅ ${changed} file(s) ${DRY ? "would change" : "formatted"}, ${failed} failed`);
})();