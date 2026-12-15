import { NEW_UPDATE_CARS } from '@/shared/data/newUpdateCars';

import { BUCKETS } from '@/scripts/diagnosing/obtainableVia/obtainableViaCarUtils';

import type { BucketCounts, CarRecord } from '@/types/scripts/carData/obtainableVia';

type NewUpdateCar = {
  brand: string;
  model: string;
};

export const CLASSES = ['D', 'C', 'B', 'A', 'S'];

function normalizeName(value: string): string {
  return value
    .normalize('NFD')
    .replace(/[̀-ͯ]/g, '')
    .toLowerCase()
    .replace(/[^a-z0-9]/g, '');
}

function getCarIdentity(brand: string, model: string): string {
  return `${normalizeName(brand)}::${normalizeName(model)}`;
}

export function sortCars(cars: CarRecord[]): CarRecord[] {
  return [...cars].sort((a, b) => a.brand.localeCompare(b.brand) || a.model.localeCompare(b.model));
}

export function countBuckets(cars: CarRecord[]): BucketCounts {
  return Object.fromEntries(
    BUCKETS.map((bucket) => [bucket, cars.filter((car) => car.bucket === bucket).length])
  ) as BucketCounts;
}

export function groupByClass(cars: CarRecord[]): { carClass: string; cars: CarRecord[] }[] {
  const groups = CLASSES.map((carClass) => ({
    carClass,
    cars: sortCars(cars.filter((car) => car.carClass === carClass)),
  }));
  const other = sortCars(cars.filter((car) => !CLASSES.includes(car.carClass)));

  return other.length ? [...groups, { carClass: 'Unknown', cars: other }] : groups;
}

export function validateNewUpdateCars(cars: CarRecord[]): void {
  const errors: string[] = [];
  const carLookup = new Map<string, CarRecord[]>();

  for (const car of cars) {
    const identity = getCarIdentity(car.brand, car.model);
    carLookup.set(identity, [...(carLookup.get(identity) ?? []), car]);
  }

  const seenBatchCars = new Set<string>();

  for (const batchCar of NEW_UPDATE_CARS as readonly NewUpdateCar[]) {
    const identity = getCarIdentity(batchCar.brand, batchCar.model);

    if (seenBatchCars.has(identity)) {
      errors.push(`Duplicate entry in newUpdateCars.ts: ${batchCar.brand} ${batchCar.model}`);
      continue;
    }

    seenBatchCars.add(identity);
    const matches = carLookup.get(identity) ?? [];

    if (matches.length === 0) {
      errors.push(`No matching car.json found for: ${batchCar.brand} ${batchCar.model}`);
    } else if (matches.length > 1) {
      errors.push(`Multiple matching car.json files found for: ${batchCar.brand} ${batchCar.model}`);
    }
  }

  if (errors.length > 0) {
    console.error('Newest update car validation failed:');
    errors.forEach((error) => console.error(`  - ${error}`));
    throw new Error('Fix the newest update car list before generating the report.');
  }
}

export function splitUpdateCars(cars: CarRecord[]): { mainListCars: CarRecord[]; newUpdateCars: CarRecord[] } {
  const newUpdateIdentities = new Set(
    (NEW_UPDATE_CARS as readonly NewUpdateCar[]).map((car) => getCarIdentity(car.brand, car.model))
  );
  const isNew = (car: CarRecord): boolean => newUpdateIdentities.has(getCarIdentity(car.brand, car.model));

  return {
    mainListCars: cars.filter((car) => !isNew(car)),
    newUpdateCars: cars.filter(isNew),
  };
}