import fs from 'fs';
import path from 'path';
import fg from 'fast-glob';

const SEEDS = path.resolve(__dirname, '../../../seeds/cars');

function normalize(value: unknown): unknown[] {
  if (value == null) return [];
  if (Array.isArray(value)) return value;
  if (typeof value === 'string' && value.trim()) return [value.trim()];
  return [];
}

function findCars(): string[] {
  return fg.sync('**/car.json', { cwd: SEEDS, absolute: true }).map((p) => path.dirname(p));
}

function processCar(dir: string, dry: boolean) {
  const carPath = path.join(dir, 'car.json');
  const viaPath = path.join(dir, 'obtainableVia.json');
  const relative = path.relative(SEEDS, dir);

  const car = JSON.parse(fs.readFileSync(carPath, 'utf8'));
  const original = car.obtainableVia;
  const value = normalize(original);

  if (dry) {
    console.log(`[DRY] ${relative}`);
    console.log(`      ${JSON.stringify(original)} → ${JSON.stringify(value)}`);
    return;
  }

  // Write new file
  fs.writeFileSync(viaPath, JSON.stringify({ obtainableVia: value }, null, 2) + '\n');

  // Remove from car.json
  delete car.obtainableVia;
  fs.writeFileSync(carPath, JSON.stringify(car, null, 2) + '\n');

  console.log(`✓ ${relative} (${value.length} entries)`);
}

function main() {
  const args = process.argv.slice(2);
  const dry = args.includes('--dry');
  const all = args.includes('--all');

  const keyIdx = args.indexOf('--key');
  const brandIdx = args.indexOf('--brand');
  const classIdx = args.indexOf('--class');

  let cars = findCars();

  if (keyIdx !== -1) {
    const key = args[keyIdx + 1];
    cars = cars.filter((d) => {
      const c = JSON.parse(fs.readFileSync(path.join(d, 'car.json'), 'utf8'));
      return c.normalizedKey === key;
    });
  } else if (brandIdx !== -1) {
    const brand = args[brandIdx + 1].toLowerCase();
    cars = cars.filter((d) => d.toLowerCase().includes(brand));
  } else if (classIdx !== -1) {
    const cls = args[classIdx + 1];
    cars = cars.filter((d) => d.includes(`${path.sep}${cls}${path.sep}`));
  } else if (!all) {
    console.log(`
Usage:
  npm run migrate:obtainable -- --key mclaren_sabre [--dry]
  npm run migrate:obtainable -- --brand McLaren [--dry]
  npm run migrate:obtainable -- --class S [--dry]
  npm run migrate:obtainable -- --all [--dry]
`);
    return;
  }

  console.log(`Processing ${cars.length} car(s)${dry ? ' (dry run)' : ''}...\n`);
  cars.forEach((d) => processCar(d, dry));
  console.log('\nDone.');
}

main();