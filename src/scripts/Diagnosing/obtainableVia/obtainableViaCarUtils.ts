import fs from 'fs';
import path from 'path';

import type {
  SeedCar,
} from '@/types/scripts/carData';

import type {
  Bucket,
  CarRecord,
} from '@/types/scripts/carData/obtainableVia';

export function findCarFiles(dir: string): string[] {
  return fs.readdirSync(dir, { withFileTypes: true }).flatMap((entry) => {
    const fullPath = path.join(dir, entry.name);

    if (entry.isDirectory()) {
      return findCarFiles(fullPath);
    }

    return entry.name === 'car.json' ? [fullPath] : [];
  });
}

function isGroupedEntry(
  value: unknown
): value is { status: unknown; methods: unknown } {
  return (
    typeof value === 'object' &&
    value !== null &&
    'status' in value &&
    'methods' in value
  );
}

function hasStringMethods(group: { methods: unknown }): boolean {
  return (
    Array.isArray(group.methods) &&
    group.methods.some((method) => typeof method === 'string')
  );
}

export function classify(value: unknown): Bucket {
  if (value === undefined || value === null || value === '') {
    return 'missing';
  }

  if (typeof value === 'string') {
    return 'oldFormat';
  }

  if (!Array.isArray(value) || value.length === 0) {
    return 'missing';
  }

  if (!value.every(isGroupedEntry)) {
    return 'oldFormat';
  }

  return value.some(hasStringMethods) ? 'partial' : 'newFormat';
}

export function readCarFile(file: string, seedsDir: string): CarRecord {
  let car: SeedCar;

  try {
    car = JSON.parse(fs.readFileSync(file, 'utf8')) as SeedCar;
  } catch (error) {
    throw new Error(`Unable to read or parse ${file}: ${String(error)}`);
  }

  return {
    brand: car.brand ?? 'Unknown brand',
    model: car.model ?? 'Unknown model',
    carClass: car.class ?? 'Unknown class',
    bucket: classify(car.obtainableVia),
  };
}