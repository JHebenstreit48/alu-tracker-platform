import fs from 'fs';
import path from 'path';

import { CURRENT_UPDATE } from '@/shared/data/newUpdateCars';

import { findCarFiles, readCarFile } from '@/scripts/Diagnosing/obtainableVia/obtainableViaCarUtils';

import {
  groupByClass,
  splitUpdateCars,
  validateNewUpdateCars,
} from '@/scripts/Diagnosing/obtainableVia/obtainableViaReportUtils';

import {
  countMoved,
  formatClassFile,
  formatSummary,
} from '@/scripts/Diagnosing/obtainableVia/obtainableViaReportFormatter';

const SEEDS_DIR = path.resolve(__dirname, '../../../seeds/cars');
const OUT_DIR = path.resolve(__dirname, '../../../../lists/obtainableVia');

function writeFile(name: string, text: string): void {
  fs.writeFileSync(path.join(OUT_DIR, name), text, 'utf8');
  console.log(`  ${name} (${text.split('\n').length - 1} lines)`);
}

function main(): void {
  const cars = findCarFiles(SEEDS_DIR).map((file) => readCarFile(file, SEEDS_DIR));

  validateNewUpdateCars(cars);

  const { mainListCars, newUpdateCars } = splitUpdateCars(cars);
  const generated = new Date().toLocaleString();

  fs.mkdirSync(OUT_DIR, { recursive: true });
  console.log(`Checked ${cars.length} cars · moved to obtainableVia.json: ${countMoved(cars)}`);
  console.log(`Main list: ${mainListCars.length} · Newest update: ${newUpdateCars.length}`);
  console.log(`Wrote to ${OUT_DIR}:`);

  writeFile('summary.txt', formatSummary(CURRENT_UPDATE, generated, cars, mainListCars, newUpdateCars));

  groupByClass(cars)
    .filter((group) => group.cars.length > 0)
    .forEach(({ carClass, cars: inClass }) => {
      writeFile(`class${carClass}.txt`, formatClassFile(carClass, generated, inClass, newUpdateCars));
    });
}

main();