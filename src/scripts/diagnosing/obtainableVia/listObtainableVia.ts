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
const GENERATED_PATTERN = /Generated: [^·\n]*/g;

interface ReportFile {
  name: string;
  text: string;
}

function withoutGenerated(text: string): string {
  return text.replace(GENERATED_PATTERN, '').trimEnd();
}

function hasChanged({ name, text }: ReportFile): boolean {
  const file = path.join(OUT_DIR, name);
  if (!fs.existsSync(file)) return true;
  return withoutGenerated(fs.readFileSync(file, 'utf8')) !== withoutGenerated(text);
}

function writeFile({ name, text }: ReportFile): void {
  fs.writeFileSync(path.join(OUT_DIR, name), text, 'utf8');
  console.log(`  ${name} (${text.split('\n').length} lines)`);
}

function main(): void {
  const cars = findCarFiles(SEEDS_DIR).map((file) => readCarFile(file, SEEDS_DIR));

  validateNewUpdateCars(cars);

  const { mainListCars, newUpdateCars } = splitUpdateCars(cars);
  const generated = new Date().toLocaleString();

  const classFiles: ReportFile[] = groupByClass(cars)
    .filter((group) => group.cars.length > 0)
    .map(({ carClass, cars: inClass }) => ({
      name: `class${carClass}.txt`,
      text: formatClassFile(carClass, generated, inClass, newUpdateCars),
    }));

  const summary: ReportFile = {
    name: 'summary.txt',
    text: formatSummary(CURRENT_UPDATE, generated, cars, mainListCars, newUpdateCars),
  };

  const changedClasses = classFiles.filter(hasChanged);
  const unchangedClasses = classFiles.filter((file) => !changedClasses.includes(file));

  fs.mkdirSync(OUT_DIR, { recursive: true });
  console.log(`Checked ${cars.length} cars · moved to obtainableVia.json: ${countMoved(cars)}`);
  console.log(`Main list: ${mainListCars.length} · Newest update: ${newUpdateCars.length}`);

  if (changedClasses.length === 0 && !hasChanged(summary)) {
    console.log('No changes since the last run · nothing written');
    return;
  }

  console.log(`Wrote to ${OUT_DIR}:`);
  writeFile(summary);
  changedClasses.forEach(writeFile);

  if (unchangedClasses.length > 0) {
    console.log(`Unchanged: ${unchangedClasses.map((file) => file.name).join(', ')}`);
  }
}

main();