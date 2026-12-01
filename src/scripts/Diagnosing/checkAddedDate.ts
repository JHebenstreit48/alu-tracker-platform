import * as fs from "fs";
import * as path from "path";

const root = path.resolve(__dirname, "../../seeds/cars");
const SOFT_LAUNCH = Date.UTC(2018, 1, 26);
const today = Date.now();

function findCarJson(dir: string, found: string[] = []): string[] {
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) findCarJson(full, found);
    else if (entry.name === "car.json") found.push(full);
  }
  return found;
}

function checkDate(value: unknown): string | null {
  if (value === undefined) return "missing";
  if (typeof value !== "string" || value.trim() === "") return "empty";
  const m = /^(\d{2})\/(\d{2})\/(\d{4})$/.exec(value);
  if (!m) return `bad format "${value}" (use DD/MM/YYYY)`;

  const [day, month, year] = [Number(m[1]), Number(m[2]), Number(m[3])];
  const time = Date.UTC(year, month - 1, day);
  const d = new Date(time);
  if (d.getUTCDate() !== day || d.getUTCMonth() !== month - 1) return `not a real date "${value}"`;
  if (time < SOFT_LAUNCH) return `before soft launch "${value}"`;
  if (time > today) return `in the future "${value}"`;
  return null;
}

const problems: Record<string, string[]> = {};
let checked = 0;
let ok = 0;

for (const file of findCarJson(root)) {
  const rel = path.relative(root, file);
  checked++;
  let json: { addedDate?: unknown };
  try {
    json = JSON.parse(fs.readFileSync(file, "utf8"));
  } catch (err) {
    (problems["cannot read"] ??= []).push(`${rel} (${(err as Error).message})`);
    continue;
  }

  const issue = checkDate(json.addedDate);
  if (!issue) {
    ok++;
    continue;
  }
  const group = issue.split(" ")[0] === "bad" ? "bad format" : issue.split(" \"")[0];
  (problems[group] ??= []).push(issue.includes("\"") ? `${rel}  ${issue}` : rel);
}

const total = Object.values(problems).reduce((n, list) => n + list.length, 0);
console.log(`Checked ${checked} cars`);
console.log(`  Valid addedDate: ${ok}`);
console.log(`  Problems: ${total}`);

for (const [group, list] of Object.entries(problems)) {
  console.log(`\n${group} (${list.length}):`);
  list.forEach((line) => console.log("  " + line));
}
if (total) process.exitCode = 1;