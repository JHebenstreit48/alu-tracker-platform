import fs from 'fs';
import path from 'path';
import { NOT_ON_MEI } from '@/scripts/maintenance/removeMei/notOnMei';
import { checkCarStats, readJson, type CheckResult } from '@/scripts/Diagnosing/mainStats/mainStatsChecks';

export const CAR_CLASSES = ['D', 'C', 'B', 'A', 'S'] as const;

const NEW_KEYS = new Set<string>(NOT_ON_MEI);

export interface MainStatsCar {
  key: string | null;
  name: string;
  carClass: string;
  folder: string;
  isNew: boolean;
  result: CheckResult;
}

function findCarFolders(dir: string): string[] {
  const entries = fs.readdirSync(dir, { withFileTypes: true });
  const here = entries.some((e) => e.isFile() && e.name === 'car.json') ? [dir] : [];
  const below = entries.filter((e) => e.isDirectory()).flatMap((e) => findCarFolders(path.join(dir, e.name)));
  return [...here, ...below];
}

function readCar(folder: string, seedsDir: string): MainStatsCar | null {
  const car = readJson(path.join(folder, 'car.json'));
  if (!car) return null;
  const key = typeof car.normalizedKey === 'string' ? car.normalizedKey : null;
  const stars = typeof car.stars === 'number' ? car.stars : 0;
  return {
    key,
    name: [car.brand, car.model].filter(Boolean).join(' ') || 'Unknown car',
    carClass: typeof car.class === 'string' ? car.class : '?',
    folder: path.relative(seedsDir, folder),
    isNew: key !== null && NEW_KEYS.has(key),
    result: checkCarStats(folder, stars),
  };
}

export function readMainStatsCars(seedsDir: string): MainStatsCar[] {
  return findCarFolders(seedsDir)
    .map((folder) => readCar(folder, seedsDir))
    .filter((car): car is MainStatsCar => car !== null)
    .sort((a, b) => a.name.localeCompare(b.name, undefined, { sensitivity: 'base' }));
}

export const isComplete = (car: MainStatsCar): boolean => car.result.labels.length === 0;

export function unmatchedNotOnMei(cars: MainStatsCar[]): string[] {
  const keys = new Set(cars.map((car) => car.key));
  return NOT_ON_MEI.filter((key) => !keys.has(key));
}