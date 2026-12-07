import * as fs from "fs";
import * as path from "path";

// Keep in sync with the front-end sourcesCatalog.
const creators = ["Nox Fury", "GamingWithAwesome", "Tune, Race, Repeat!"];
const creatorSources = creators.map((c) => `${c} Patch Notes Video`);

const knownExact = [
  "MEI",
  "Community spreadsheet",
  "Community research posts",
  "Discord",
  "Official patch notes",
  "Official website news",
  "My own in-game research",
  "Asphalt Fandom Wiki",
  "asphalt9.info",
  "A9 Garage",
  "ASEC",
  "Gameloft newsroom",
  "Reddit community",
  "Browser AI overview",
  ...creatorSources,
];

const root = path.resolve(__dirname, "../../seeds/cars");

function findCarJson(dir: string, found: string[] = []): string[] {
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) findCarJson(full, found);
    else if (entry.name === "car.json") found.push(full);
  }
  return found;
}

// Returns null if valid, otherwise a problem message.
function checkSource(value: string): string | null {
  if (knownExact.includes(value)) return null;

  const lower = value.trim().toLowerCase();
  const creator = creators.find((c) => lower.startsWith(c.toLowerCase()));
  if (creator) return `"${value}" → use "${creator} Patch Notes Video"`;

  const sameIgnoringCase = knownExact.find((k) => k.toLowerCase() === lower);
  if (sameIgnoringCase) return `"${value}" → use "${sameIgnoringCase}"`;

  if (lower.includes("patch notes video")) {
    return `"${value}" → name the creator, e.g. "Nox Fury Patch Notes Video"`;
  }
  return `unknown source "${value}"`;
}

const problems: string[] = [];
let checked = 0;

for (const file of findCarJson(root)) {
  const rel = path.relative(root, file);
  let json: { sources?: unknown };
  try {
    json = JSON.parse(fs.readFileSync(file, "utf8"));
  } catch (err) {
    problems.push(`${rel}: cannot read (${(err as Error).message})`);
    continue;
  }
  checked++;

  if (!Array.isArray(json.sources) || json.sources.length === 0) {
    problems.push(`${rel}: no sources`);
    continue;
  }

  const seen = new Set<string>();
  for (const s of json.sources) {
    if (typeof s !== "string") {
      problems.push(`${rel}: non-string source`);
      continue;
    }
    const issue = checkSource(s);
    if (issue) problems.push(`${rel}: ${issue}`);
    if (seen.has(s)) problems.push(`${rel}: duplicate source "${s}"`);
    seen.add(s);
  }
}

console.log(`Checked ${checked} cars`);
if (problems.length) {
  console.log(`${problems.length} problem(s):\n`);
  problems.forEach((p) => console.log("  " + p));
  process.exitCode = 1;
} else {
  console.log("All sources match the allow-list.");
}