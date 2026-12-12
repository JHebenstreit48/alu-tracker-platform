
import fs from 'fs';
import path from 'path';

import { CURRENT_UPDATE } from '@/shared/data/newUpdateCars';

import {
  findCarFiles,
  readCarFile,
} from '@/scripts/Diagnosing/obtainableVia/obtainableViaCarUtils';

import {
  countBuckets,
  sortCars,
  splitUpdateCars,
  validateNewUpdateCars,
} from '@/scripts/Diagnosing/obtainableVia/obtainableViaReportUtils';

import { formatReport } from '@/scripts/Diagnosing/obtainableVia/obtainableViaReportFormatter';

const SEEDS_DIR = path.resolve(__dirname, '../../../seeds/cars');
const OUT_DIR = path.resolve(__dirname, '../../../../lists/obtainableVia');
const OUT_FILE = path.join(OUT_DIR, 'obtainable-via.txt');

function main(): void {
  const files = findCarFiles(SEEDS_DIR);
  const cars = files.map((file) => readCarFile(file, SEEDS_DIR));

  validateNewUpdateCars(cars);

  const { mainListCars, newUpdateCars } = splitUpdateCars(cars);

  const sortedAllCars = sortCars(cars);
  const sortedMainListCars = sortCars(mainListCars);
  const sortedNewUpdateCars = sortCars(newUpdateCars);

  const report = formatReport(
    CURRENT_UPDATE,
    new Date().toLocaleString(),
    sortedAllCars,
    countBuckets(sortedAllCars),
    sortedMainListCars,
    countBuckets(sortedMainListCars),
    sortedNewUpdateCars,
    countBuckets(sortedNewUpdateCars)
  );

  fs.mkdirSync(OUT_DIR, { recursive: true });
  fs.writeFileSync(OUT_FILE, report, 'utf8');

  console.log(`Checked ${cars.length} cars.`);
  console.log(`Main list: ${mainListCars.length}`);
  console.log(`Newest update: ${newUpdateCars.length}`);
  console.log(`Report saved to: ${OUT_FILE}`);
}

main();