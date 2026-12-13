import type { GarageCar } from '@/types/scripts';
import { CORRECT_GARAGE_ORDER } from '@/scripts/Diagnosing/garageOrder/correctGarageOrder';

export const GARAGE_CLASSES = ['D', 'C', 'B', 'A', 'S'] as const;

type Status = 'correct' | 'wrong' | 'todo' | 'unlisted';

const nameKey = (name: string): string => name.normalize('NFC').trim().replace(/\s+/g, ' ').toLowerCase();

export const garageRow = (n: number | null, carClass: string, name: string): string =>
  `${String(n ?? '').padStart(4)}  ${carClass}  ${name}`;

function readCorrectOrder(): { byName: Map<string, number>; problems: string[] } {
  const byName = new Map<string, number>();
  const numbers = new Map<number, string>();
  const problems: string[] = [];
  for (const [num, name] of CORRECT_GARAGE_ORDER) {
    if (numbers.has(num)) problems.push(`number ${num} is used twice (${numbers.get(num)} · ${name})`);
    if (byName.has(nameKey(name))) problems.push(`${name} is listed twice`);
    numbers.set(num, name);
    byName.set(nameKey(name), num);
  }
  return { byName, problems };
}

export function compareGarageOrder(cars: GarageCar[]) {
  const { byName, problems } = readCorrectOrder();
  const correctNumber = (c: GarageCar): number | null => byName.get(nameKey(c.name)) ?? null;
  const statusOf = (c: GarageCar): Status => {
    const correct = correctNumber(c);
    if (correct === null) return 'unlisted';
    if (c.order === null) return 'todo';
    return c.order === correct ? 'correct' : 'wrong';
  };
  const status = new Map(cars.map((c) => [c, statusOf(c)] as const));
  const count = (s: Status, list = cars): number => list.filter((c) => status.get(c) === s).length;
  const classCounts = (list: GarageCar[]): string =>
    `✅ ${count('correct', list)} · 🔄 ${count('wrong', list)} · ☐ ${count('todo', list)}`;
  const carNames = new Set(cars.map((c) => nameKey(c.name)));
  const wrong = cars
    .filter((c) => status.get(c) === 'wrong')
    .sort((a, b) => (correctNumber(a) ?? 0) - (correctNumber(b) ?? 0));
  const unlisted = cars.filter((c) => status.get(c) === 'unlisted');
  const noCar = CORRECT_GARAGE_ORDER.filter(([, name]) => !carNames.has(nameKey(name)));
  const totals = `✅ correct: ${count('correct')} · 🔄 need a new number: ${count('wrong')} · ☐ still to add: ${count('todo')}`;

  const lines = [
    '── Compared with correct order (correctGarageOrder.ts) ──',
    totals,
    ...GARAGE_CLASSES.map((cl) => `  Class ${cl}: ${classCounts(cars.filter((c) => c.carClass === cl))}`),
    '',
    `── Need a new number (${wrong.length}): correct number, then what the file says ──`,
    ...(wrong.length ? wrong.map((c) => `${garageRow(correctNumber(c), c.carClass, c.name)}  (file: ${c.order})`) : ['none']),
    '',
    '── Checks (should all say none) ──',
    `In database but not in correctGarageOrder.ts: ${unlisted.length ? unlisted.map((c) => c.name).join(' · ') : 'none'}`,
    `In correctGarageOrder.ts but no matching car: ${noCar.length ? noCar.map(([n, name]) => `${n} ${name}`).join(' · ') : 'none'}`,
    `Problems in correctGarageOrder.ts: ${problems.length ? problems.join(' · ') : 'none'}`,
  ];

  const marker: Record<Status, (c: GarageCar) => string> = {
    correct: () => '',
    wrong: (c) => `  🔄 file says ${c.order}`,
    todo: () => '  ☐ add this number',
    unlisted: () => '  ⚠️ not in correctGarageOrder.ts',
  };
  const sortNumber = (c: GarageCar): number => correctNumber(c) ?? c.order ?? Number.MAX_SAFE_INTEGER;

  const classFile = (carClass: string, generated: string): string => {
    const inClass = cars.filter((c) => c.carClass === carClass).sort((a, b) => sortNumber(a) - sortNumber(b));
    return [
      `GARAGE ORDER — CLASS ${carClass} (${inClass.length}) · ${classCounts(inClass)}`,
      `Generated: ${generated} · numbers are the correct order; marks show what still needs work`,
      '',
      ...inClass.map((c) => `${String(correctNumber(c) ?? c.order ?? '').padStart(4)}  ${c.name}${marker[status.get(c) ?? 'unlisted'](c)}`),
    ].join('\n') + '\n';
  };

  return { lines, summary: `  vs correct order: ${totals}`, classFile };
}