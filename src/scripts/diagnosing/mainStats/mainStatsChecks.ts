import fs from 'fs';
import path from 'path';

export const STAT_FIELDS = ['rank', 'topSpeed', 'acceleration', 'handling', 'nitro'] as const;
export const STAR_KEYS = ['oneStar', 'twoStar', 'threeStar', 'fourStar', 'fiveStar', 'sixStar'];

export type Json = Record<string, unknown>;

export interface CheckResult {
  labels: string[];
  details: string[];
}

export function readJson(file: string): Json | null {
  try {
    return JSON.parse(fs.readFileSync(file, 'utf8')) as Json;
  } catch {
    return null;
  }
}

function isFinished(value: unknown): boolean {
  if (typeof value !== 'object' || value === null) return false;
  return STAT_FIELDS.every((field) => typeof (value as Json)[field] === 'number' && (value as Json)[field] !== 0);
}

function formatIssues(text: string, fileKey: string): string[] {
  const issues: string[] = [];
  let section = fileKey;
  for (const [, field, value] of text.matchAll(/"(\w+)"\s*:\s*(\{|-?[\d.]+)/g)) {
    if (value === '{') {
      section = field;
      continue;
    }
    if (value === '0') continue;
    const valid = field === 'rank' ? /^\d+$/.test(value) : /^\d+\.\d{2}$/.test(value);
    if (!valid) issues.push(`${section === fileKey ? '' : `${section} `}${field} ${value}`);
  }
  return issues;
}

function checkFile(folder: string, file: string, keys: string[]): CheckResult {
  const name = file.replace('.json', '');
  const full = path.join(folder, 'stats', file);
  if (!fs.existsSync(full)) return { labels: [`${name} missing`], details: [`${name}: missing file`] };
  const json = readJson(full);
  if (!json) return { labels: [`${name} unreadable`], details: [`${name}: unreadable JSON`] };

  const unfinished = keys.filter((key) => !isFinished(json[key]));
  const extra = Object.keys(json).filter((key) => !keys.includes(key));
  const format = formatIssues(fs.readFileSync(full, 'utf8'), name);
  const labels: string[] = [];
  const details: string[] = [];

  if (unfinished.length === keys.length) labels.push(`${name} empty`);
  else if (unfinished.length) labels.push(`${name} unfinished`);
  if (extra.length) labels.push(`${name} wrong keys`);
  if (format.length) labels.push(`${name} format`);
  if (unfinished.length) details.push(`${name} unfinished: ${unfinished.join(', ')}`);
  if (extra.length) details.push(`${name} unexpected key: ${extra.join(', ')}`);
  if (format.length) details.push(`${name} format: ${format.join(', ')}`);
  return { labels, details };
}

export function checkCarStats(folder: string, stars: number): CheckResult {
  if (!stars) return { labels: ['car.json has no stars'], details: ['car.json: missing or invalid star count'] };
  const results = [
    checkFile(folder, 'stock.json', ['stock']),
    checkFile(folder, 'maxStar.json', STAR_KEYS.slice(0, stars)),
    checkFile(folder, 'gold.json', ['gold']),
  ];
  return { labels: results.flatMap((r) => r.labels), details: results.flatMap((r) => r.details) };
}

export const isFormatOnly = ({ labels }: CheckResult): boolean =>
  labels.length > 0 && labels.every((label) => label.endsWith('format'));