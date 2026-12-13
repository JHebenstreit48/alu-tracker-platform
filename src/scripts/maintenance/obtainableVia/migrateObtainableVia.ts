import fs from 'fs';
import path from 'path';
import { migrateCar, type CarResult } from '@/scripts/maintenance/obtainableVia/migrateCar';

const SEEDS_DIR = path.resolve(__dirname, '../../../seeds/cars');
const args = process.argv.slice(2);
const DRY = args.includes('--dry');

const valueOf = (flag: string): string | undefined => {
  const at = args.indexOf(flag);
  return at === -1 ? undefined : args.slice(at + 1).find((a) => !a.startsWith('--'));
};

function findCarDirs(dir: string): string[] {
  const entries = fs.readdirSync(dir, { withFileTypes: true });
  const here = entries.some((e) => e.isFile() && e.name === 'car.json') ? [dir] : [];
  const below = entries.filter((e) => e.isDirectory()).flatMap((e) => findCarDirs(path.join(dir, e.name)));
  return [...here, ...below];
}

type CarInfo = { dir: string; key: string; brand: string; carClass: string; label: string };

function readInfo(dir: string): CarInfo {
  const car = JSON.parse(fs.readFileSync(path.join(dir, 'car.json'), 'utf8'));
  const label = path.relative(SEEDS_DIR, dir).split(path.sep).join('/');
  return { dir, key: String(car.normalizedKey ?? ''), brand: String(car.brand ?? ''), carClass: String(car.class ?? ''), label };
}

function selectCars(all: CarInfo[]): CarInfo[] | null {
  const key = valueOf('--key');
  const brand = valueOf('--brand');
  const carClass = valueOf('--class');
  if (key) return all.filter((c) => c.key === key);
  if (brand) return all.filter((c) => c.brand.toLowerCase() === brand.toLowerCase());
  if (carClass) return all.filter((c) => c.carClass.toUpperCase() === carClass.toUpperCase());
  if (args.includes('--all')) return all;
  return null;
}

function main(): void {
  const cars = selectCars(findCarDirs(SEEDS_DIR).map(readInfo));
  if (!cars) {
    console.log('Pick cars with --key <normalizedKey>, --brand <Brand>, --class <D|C|B|A|S> or --all. Add --dry to preview.');
    return;
  }
  console.log(`${DRY ? 'DRY RUN (nothing is written): ' : ''}${cars.length} car(s)\n`);
  const results: CarResult[] = cars.sort((a, b) => a.label.localeCompare(b.label)).map((c) => migrateCar(c.dir, c.label, DRY));
  results.forEach((r) => {
    console.log(`${r.problem ? '⚠️ ' : '  '}${r.label}: ${r.action} · index.ts: ${r.index}${r.problem ? ` · ${r.problem}` : ''}`);
  });
  const problems = results.filter((r) => r.problem).length;
  const count = (text: string): number => results.filter((r) => r.action.includes(text)).length;
  console.log(`\n${results.length} car(s) · ${count('new obtainableVia.json')} new files · ${count('already migrated')} already migrated · ${problems} with problems`);
  console.log(`index.ts: ${results.filter((r) => r.index === 'updated').length} updated · ${results.filter((r) => r.index === 'already').length} already done`);
  if (DRY) console.log('\nDry run only. Run again without --dry to write the files.');
}

main();