import fs from 'fs';
import path from 'path';

import type { SeedCar } from '@/types/scripts/carData';

import type { Bucket, CarRecord } from '@/types/scripts/carData/obtainableVia';

export const BUCKETS: Bucket[] = ['newFormat', 'partial', 'oldFormat', 'empty', 'null', 'noField'];

export function findCarFiles(dir: string): string[] {
  return fs.readdirSync(dir, { withFileTypes: true }).flatMap((entry) => {
    const fullPath = path.join(dir, entry.name);

    if (entry.isDirectory()) {
      return findCarFiles(fullPath);
    }

    return entry.name === 'car.json' ? [fullPath] : [];
  });
}

function isGroupedEntry(value: unknown): value is { status: unknown; methods: unknown } {
  return typeof value === 'object' && value !== null && 'status' in value && 'methods' in value;
}

function hasStringMethods(group: { methods: unknown }): boolean {
  return Array.isArray(group.methods) && group.methods.some((method) => typeof method === 'string');
}

export function classify(found: boolean, value: unknown): Bucket {
  if (!found || value === undefined) return 'noField';
  if (value === null) return 'null';
  if (typeof value === 'string') return value.trim() ? 'oldFormat' : 'empty';
  if (!Array.isArray(value)) return 'oldFormat';
  if (value.length === 0) return 'empty';
  if (!value.every(isGroupedEntry)) return 'oldFormat';
  return value.some(hasStringMethods) ? 'partial' : 'newFormat';
}

function readJson(file: string): Record<string, unknown> {
  try {
    return JSON.parse(fs.readFileSync(file, 'utf8')) as Record<string, unknown>;
  } catch (error) {
    throw new Error(`Unable to read or parse ${file}: ${String(error)}`);
  }
}

// obtainableVia.json wins over car.json, matching the ...car, ...obtainableVia order in index.ts
export function readCarFile(file: string, seedsDir: string): CarRecord {
  const data = readJson(file);
  const car = data as SeedCar;
  const viaFile = path.join(path.dirname(file), 'obtainableVia.json');
  const via = fs.existsSync(viaFile) ? readJson(viaFile) : null;
  const source = via && 'obtainableVia' in via ? via : data;

  return {
    brand: car.brand ?? 'Unknown brand',
    model: car.model ?? 'Unknown model',
    carClass: car.class ?? 'Unknown class',
    bucket: classify('obtainableVia' in source, source.obtainableVia),
    label: path.relative(seedsDir, path.dirname(file)).split(path.sep).join('/'),
    inCarJson: 'obtainableVia' in data,
  };
}