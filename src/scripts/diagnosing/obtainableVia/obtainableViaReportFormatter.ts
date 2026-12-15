import { BUCKETS } from '@/scripts/diagnosing/obtainableVia/obtainableViaCarUtils';
import { countBuckets, groupByClass } from '@/scripts/diagnosing/obtainableVia/obtainableViaReportUtils';
import type { Bucket, CarRecord } from '@/types/scripts/carData/obtainableVia';

export const BUCKET_LABELS: Record<Bucket, string> = {
  newFormat: 'NEW FORMAT',
  partial: 'PARTIAL',
  oldFormat: 'OLD FORMAT',
  empty: 'EMPTY []',
  null: 'NULL',
  noField: 'NO FIELD',
};

const TABLE_HEADS = ['Total', 'New', 'Partial', 'Old', 'Empty', 'Null', 'NoField', 'Missing'];

export const countMoved = (cars: CarRecord[]): number =>
  cars.filter((car) => !car.inCarJson && car.bucket !== 'noField').length;

export function countSummary(cars: CarRecord[]): string {
  const counts = countBuckets(cars);
  return BUCKETS.map((bucket) => `${BUCKET_LABELS[bucket]} ${counts[bucket]}`).join(' · ');
}

function tableRow(title: string, cars: CarRecord[]): string {
  const counts = countBuckets(cars);
  const missing = counts.empty + counts.null + counts.noField;
  const values = [cars.length, ...BUCKETS.map((bucket) => counts[bucket]), missing];
  return title.padEnd(16) + values.map((value) => String(value).padStart(8)).join('');
}

function carLine(car: CarRecord, newCars: Set<CarRecord>, showClass = false): string {
  const tag = `[${BUCKET_LABELS[car.bucket]}]`.padEnd(14);
  const carClass = showClass ? `${car.carClass}  ` : '';
  const notes = `${newCars.has(car) ? '  (new)' : ''}${car.inCarJson ? '  (still in car.json)' : ''}`;
  return `${tag}${carClass}${car.brand} ${car.model}${notes}`;
}

export function formatSummary(
  currentUpdate: string,
  generated: string,
  allCars: CarRecord[],
  mainListCars: CarRecord[],
  newUpdateCars: CarRecord[]
): string {
  const newCars = new Set(newUpdateCars);

  return [
    'OBTAINABLE VIA — SUMMARY',
    `Current update: ${currentUpdate} · Generated: ${generated}`,
    `Moved to obtainableVia.json: ${countMoved(allCars)} of ${allCars.length}`,
    '',
    ''.padEnd(16) + TABLE_HEADS.map((head) => head.padStart(8)).join(''),
    tableRow('All cars', allCars),
    tableRow('Main list', mainListCars),
    tableRow('Newest update', newUpdateCars),
    '',
    ...groupByClass(allCars).map(({ carClass, cars }) => tableRow(`Class ${carClass}`, cars)),
    '',
    `NEWEST UPDATE CARS — ${currentUpdate.toUpperCase()} (${newUpdateCars.length})`,
    ...groupByClass(newUpdateCars).flatMap(({ cars }) => cars.map((car) => carLine(car, newCars, true))),
    '',
    'STATUS KEY',
    '[NEW FORMAT]  Uses the new grouped structure. This does not mean acquisition research is complete.',
    '[PARTIAL]     Uses the grouped structure, but some methods are still plain strings.',
    '[OLD FORMAT]  Still uses the previous structure.',
    '[EMPTY []]    obtainableVia is an empty array.',
    '[NULL]        obtainableVia is null.',
    '[NO FIELD]    No obtainableVia in car.json or obtainableVia.json.',
    'Missing = Empty + Null + NoField.',
    '',
    'NOTES',
    'Each class has its own file (classD.txt to classS.txt), alphabetized by brand and model.',
    '"(new)" marks cars introduced in the current update (they are left out of the main list).',
    '"(still in car.json)" marks cars not yet moved to obtainableVia.json.',
  ].join('\n') + '\n';
}

export function formatClassFile(
  carClass: string,
  generated: string,
  cars: CarRecord[],
  newUpdateCars: CarRecord[]
): string {
  const newCars = new Set(newUpdateCars);

  return [
    `OBTAINABLE VIA — CLASS ${carClass} (${cars.length})`,
    `Generated: ${generated} · Moved to obtainableVia.json: ${countMoved(cars)} of ${cars.length}`,
    countSummary(cars),
    '',
    ...cars.map((car) => carLine(car, newCars)),
  ].join('\n') + '\n';
}