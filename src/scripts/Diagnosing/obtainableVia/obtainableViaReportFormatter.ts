import type {
  Bucket,
  BucketCounts,
  CarRecord,
} from '@/types/scripts/carData/obtainableVia';

const BUCKET_LABELS: Record<Bucket, string> = {
  newFormat: 'NEW FORMAT',
  partial: 'PARTIAL',
  oldFormat: 'OLD FORMAT',
  missing: 'MISSING',
};

function formatCounts(
  title: string,
  counts: BucketCounts,
  total: number
): string[] {
  return [
    title,
    `  Total:       ${total}`,
    `  New format:  ${counts.newFormat}`,
    `  Partial:     ${counts.partial}`,
    `  Old format:  ${counts.oldFormat}`,
    `  Missing:     ${counts.missing}`,
  ];
}

function formatCar(car: CarRecord): string[] {
  const status = BUCKET_LABELS[car.bucket];

  return [
    `[${status}] [${car.carClass}] ${car.brand} ${car.model}`,
    '',
  ];
}

export function formatReport(
  currentUpdate: string,
  generated: string,
  allCars: CarRecord[],
  allCounts: BucketCounts,
  mainListCars: CarRecord[],
  mainCounts: BucketCounts,
  newUpdateCars: CarRecord[],
  updateCounts: BucketCounts
): string {
  const lines: string[] = [
    'OBTAINABLE VIA REPORT',
    `Current update: ${currentUpdate}`,
    `Generated: ${generated}`,
    '',
    ...formatCounts('ALL CARS', allCounts, allCars.length),
    '',
    'STATUS KEY',
    '[NEW FORMAT]  Uses the new grouped structure. This does not mean acquisition research is complete.',
    '[PARTIAL]     Uses the grouped structure, but some methods are still plain strings.',
    '[OLD FORMAT]  Still uses the previous structure.',
    '[MISSING]     No obtainableVia information is present.',
    '',
    'NOTES',
    'Cars are alphabetized by brand and model.',
    'The main list excludes cars introduced in the current update.',
    'The newest update section identifies cars by their update of introduction,',
    'not by when their acquisition events become available.',
    '',
    ...formatCounts('MAIN LIST', mainCounts, mainListCars.length),
    '',
    'MAIN LIST CARS (ALPHABETICAL)',
    '',
  ];

  for (const car of mainListCars) {
    lines.push(...formatCar(car));
  }

  lines.push(
    '============================================================',
    `NEWEST UPDATE — ${currentUpdate.toUpperCase()}`,
    '============================================================',
    '',
    ...formatCounts('NEWEST UPDATE TOTALS', updateCounts, newUpdateCars.length),
    '',
    'NEWEST UPDATE CARS (ALPHABETICAL)',
    ''
  );

  for (const car of newUpdateCars) {
    lines.push(...formatCar(car));
  }

  return lines.join('\n');
}