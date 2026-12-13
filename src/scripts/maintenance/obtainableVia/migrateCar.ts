import fs from 'fs';
import path from 'path';
import { addToIndex, describe, removeField, toArray, type FieldValue, type IndexStatus } from '@/scripts/maintenance/obtainableVia/migrateHelpers';

export type CarResult = { label: string; action: string; index: IndexStatus | 'no index.ts'; problem?: string };

const sameJson = (a: unknown, b: unknown): boolean => JSON.stringify(a) === JSON.stringify(b);

export function migrateCar(dir: string, label: string, dry: boolean): CarResult {
  const carPath = path.join(dir, 'car.json');
  const viaPath = path.join(dir, 'obtainableVia.json');
  const indexPath = path.join(dir, 'index.ts');
  const carText = fs.readFileSync(carPath, 'utf8');
  const car = JSON.parse(carText) as Record<string, unknown>;
  const field: FieldValue = { found: 'obtainableVia' in car, value: car.obtainableVia };
  const viaExists = fs.existsSync(viaPath);
  const result: CarResult = { label, action: describe(field), index: 'no index.ts' };

  if (field.found && viaExists) {
    return { ...result, problem: 'obtainableVia.json already exists and car.json still has the field; skipped' };
  }

  let newCarText: string | null = null;
  if (field.found) {
    newCarText = removeField(carText, 'obtainableVia');
    const { obtainableVia: _removed, ...rest } = car;
    let check: unknown = null;
    try {
      check = newCarText ? JSON.parse(newCarText) : null;
    } catch {
      check = null;
    }
    if (!newCarText || !sameJson(check, rest)) {
      return { ...result, problem: 'could not remove the field cleanly; skipped' };
    }
  }

  let indexText: string | null = null;
  if (fs.existsSync(indexPath)) {
    const index = addToIndex(fs.readFileSync(indexPath, 'utf8'));
    result.index = index.status;
    if (index.status === 'updated') indexText = index.text;
    if (index.status === 'no match') result.problem = 'index.ts pattern not found; update it by hand';
  }

  if (!viaExists) result.action = `${result.action} → new obtainableVia.json`;
  else result.action = 'already migrated';
  if (dry) return result;

  if (!viaExists) {
    const json = JSON.stringify({ obtainableVia: toArray(field.value) }, null, 2) + '\n';
    fs.writeFileSync(viaPath, json);
  }
  if (newCarText) fs.writeFileSync(carPath, newCarText);
  if (indexText) fs.writeFileSync(indexPath, indexText);
  return result;
}