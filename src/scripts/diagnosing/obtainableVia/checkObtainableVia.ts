import path from 'path';

import { findCarFiles, readCarFile } from '@/scripts/diagnosing/obtainableVia/obtainableViaCarUtils';

import { countMoved, countSummary } from '@/scripts/diagnosing/obtainableVia/obtainableViaReportFormatter';

import { groupByClass } from '@/scripts/diagnosing/obtainableVia/obtainableViaReportUtils';

import type { Bucket, CarRecord } from '@/types/scripts/carData/obtainableVia';

const SEEDS_DIR = path.resolve(__dirname, '../../../seeds/cars');

function printList(title: string, cars: CarRecord[], bucket: Bucket): void {
  const matches = cars.filter((car) => car.bucket === bucket);
  if (!matches.length) return;
  console.log(`${title} (${matches.length}):`);
  matches.forEach((car) => console.log(`  ${car.label}${car.inCarJson ? '  (still in car.json)' : ''}`));
  console.log('');
}

function main(): void {
  const cars = findCarFiles(SEEDS_DIR).map((file) => readCarFile(file, SEEDS_DIR));
  const moved = countMoved(cars);

  console.log(`Checked ${cars.length} cars · moved to obtainableVia.json: ${moved}`);
  console.log(`  ${countSummary(cars)}`);
  groupByClass(cars).forEach(({ carClass, cars: inClass }) => {
    console.log(`  Class ${carClass} (${inClass.length}): ${countSummary(inClass)}`);
  });
  console.log('');

  printList('Partial (string methods)', cars, 'partial');
  printList('Empty []', cars, 'empty');
  printList('Null', cars, 'null');
  printList('No obtainableVia field', cars, 'noField');
}

main();