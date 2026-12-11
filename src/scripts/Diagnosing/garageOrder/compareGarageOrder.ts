import type { GarageCar } from '@/types/scripts';
import { CORRECT_GARAGE_ORDER } from './correctGarageOrder';

// Compares each car's garageOrder with CORRECT_GARAGE_ORDER (correctGarageOrder.ts).
export const GARAGE_CLASSES = ['D', 'C', 'B', 'A', 'S'] as const;

type Status = 'correct' | 'wrong' | 'todo' | 'unlisted';

const nameKey = (name: string): string => name.normalize('NFC').trim().replace(/\s+/g, ' ').toLowerCase();

export const garageRow = (n: number | null, carClass: string, name: string): string =>
  `${String(n ?? '').padStart(4)}  ${carClass}  ${name}`;

// Builds name → correct number, and notes any number or name listed twice.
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

// Report lines for garage-order.txt, plus a one-line summary for the terminal.
export function compareGarageOrder(cars: GarageCar[]): { lines: string[]; summary: string } {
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
  const carNames = new Set(cars.map((c) => nameKey(c.name)));
  const wrong = cars
    .filter((c) => status.get(c) === 'wrong')
    .sort((a, b) => (correctNumber(a) ?? 0) - (correctNumber(b) ?? 0));
  const unlisted = cars.filter((c) => status.get(c) === 'unlisted');
  const noCar = CORRECT_GARAGE_ORDER.filter(([, name]) => !carNames.has(nameKey(name)));
  const totals = `✅ correct: ${count('correct')} · 🔄 need a new number: ${count('wrong')} · ☐ still to add: ${count('todo')}`;

  const lines = [
    '',
    '── Compared with correct order (correctGarageOrder.ts) ──',
    totals,
    ...GARAGE_CLASSES.map((cl) => {
      const inClass = cars.filter((c) => c.carClass === cl);
      return `  Class ${cl}: ✅ ${count('correct', inClass)} · 🔄 ${count('wrong', inClass)} · ☐ ${count('todo', inClass)}`;
    }),
    '',
    `── Need a new number (${wrong.length}): correct number, then what the file says ──`,
    ...(wrong.length ? wrong.map((c) => `${garageRow(correctNumber(c), c.carClass, c.name)}  (file: ${c.order})`) : ['none']),
    '',
    '── Checks (should all say none) ──',
    `In database but not in correctGarageOrder.ts: ${unlisted.length ? unlisted.map((c) => c.name).join(' · ') : 'none'}`,
    `In correctGarageOrder.ts but no matching car: ${noCar.length ? noCar.map(([n, name]) => `${n} ${name}`).join(' · ') : 'none'}`,
    `Problems in correctGarageOrder.ts: ${problems.length ? problems.join(' · ') : 'none'}`,
  ];
  return { lines, summary: `  vs correct order: ${totals}` };
}