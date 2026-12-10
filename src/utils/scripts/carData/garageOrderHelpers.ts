import fs from 'fs';
import path from 'path';
import type { GarageCar, GarageGaps } from '@/types/scripts';

// Every car.json under the seeds folder
export function findGarageCarFiles(dir: string): string[] {
  const found: string[] = [];
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) found.push(...findGarageCarFiles(full));
    else if (entry.name === 'car.json') found.push(full);
  }
  return found;
}

// Reads the fields the report needs; null if the file can't be parsed
export function readGarageCar(file: string, seedsDir: string): GarageCar | null {
  try {
    const data = JSON.parse(fs.readFileSync(file, 'utf8')) as Record<string, unknown>;
    return {
      order: typeof data.garageOrder === 'number' ? data.garageOrder : null,
      carClass: String(data.class ?? '?'),
      name: `${String(data.brand ?? '')} ${String(data.model ?? '')}`.trim(),
      key: String(data.normalizedKey ?? ''),
      folder: path.relative(seedsDir, path.dirname(file)),
    };
  } catch {
    return null;
  }
}

// Collapses missing numbers from 1 to max into ranges
export function findGarageGaps(used: Set<number>, max: number): GarageGaps {
  const parts: string[] = [];
  let count = 0;
  let start = 0;
  for (let n = 1; n <= max + 1; n++) {
    if (n <= max && !used.has(n)) {
      count++;
      if (!start) start = n;
    } else if (start) {
      parts.push(start === n - 1 ? `${start}` : `${start}-${n - 1}`);
      start = 0;
    }
  }
  return { text: parts.join(', ') || 'none', count };
}

// Numbers used by more than one car
export function findGarageDuplicates(cars: GarageCar[]): [number, string[]][] {
  const byNumber = new Map<number, string[]>();
  for (const c of cars) {
    if (c.order === null) continue;
    byNumber.set(c.order, [...(byNumber.get(c.order) ?? []), c.name]);
  }
  return [...byNumber].filter(([, names]) => names.length > 1);
}