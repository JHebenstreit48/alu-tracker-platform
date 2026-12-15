import fs from 'fs';
import path from 'path';
import { CAR_CLASSES, isComplete, readMainStatsCars, unmatchedNotOnMei } from '@/scripts/diagnosing/mainStats/mainStatsCars';
import { formatClassFile, formatSummary } from '@/scripts/diagnosing/mainStats/mainStatsReportFormatter';

const SEEDS_DIR = path.resolve(__dirname, '../../../seeds/cars');
const OUT_DIR = path.resolve(__dirname, '../../../../lists/mainStats');
const TIMESTAMP_PATTERN = /\d{1,2}\/\d{1,2}\/\d{4},\s\d{1,2}:\d{2}:\d{2}\s?[AP]M/g;

interface ReportFile {
  name: string;
  text: string;
}

function withoutTimestamp(text: string): string {
  return text.replace(TIMESTAMP_PATTERN, '').trimEnd();
}

function hasChanged({ name, text }: ReportFile): boolean {
  const file = path.join(OUT_DIR, name);
  if (!fs.existsSync(file)) return true;
  return withoutTimestamp(fs.readFileSync(file, 'utf8')) !== withoutTimestamp(text);
}

function writeFile({ name, text }: ReportFile): void {
  fs.writeFileSync(path.join(OUT_DIR, name), text, 'utf8');
  console.log(`  ${name} (${text.split('\n').length} lines)`);
}

function main(): void {
  const cars = readMainStatsCars(SEEDS_DIR);
  const generated = new Date().toLocaleString();
  const complete = cars.filter(isComplete).length;

  const summary: ReportFile = { name: 'summary.txt', text: formatSummary(generated, cars, unmatchedNotOnMei(cars)) };
  const classFiles: ReportFile[] = CAR_CLASSES.map((carClass) => ({
    name: `class${carClass}.txt`,
    text: formatClassFile(carClass, generated, cars.filter((car) => car.carClass === carClass)),
  }));
  const changedClasses = classFiles.filter(hasChanged);
  const unchangedClasses = classFiles.filter((file) => !changedClasses.includes(file));

  fs.mkdirSync(OUT_DIR, { recursive: true });
  console.log(`Checked ${cars.length} cars · complete: ${complete} · incomplete: ${cars.length - complete}`);

  if (changedClasses.length === 0 && !hasChanged(summary)) {
    console.log('No changes since the last run · nothing written');
    return;
  }

  console.log('Wrote to lists/mainStats:');
  writeFile(summary);
  changedClasses.forEach(writeFile);
  if (unchangedClasses.length > 0) {
    console.log(`Unchanged: ${unchangedClasses.map((file) => file.name).join(', ')}`);
  }
}

main();