export type FieldValue = { found: boolean; value: unknown };

export function toArray(value: unknown): unknown[] {
  if (value === null || value === undefined) return [];
  if (Array.isArray(value)) return value;
  if (typeof value === 'string') return value.trim() ? [value.trim()] : [];
  return [value];
}

export function describe(field: FieldValue): string {
  if (!field.found) return 'no field';
  if (field.value === null) return 'null → []';
  if (Array.isArray(field.value)) return `${field.value.length} entr${field.value.length === 1 ? 'y' : 'ies'}`;
  return `${typeof field.value} → wrapped in []`;
}

function valueEnd(text: string, start: number): number {
  let depth = 0;
  let inString = false;
  for (let i = start; i < text.length; i++) {
    const ch = text[i];
    if (inString) {
      if (ch === '\\') i++;
      else if (ch === '"') {
        inString = false;
        if (depth === 0) return i + 1;
      }
      continue;
    }
    if (ch === '"') inString = true;
    else if (ch === '[' || ch === '{') depth++;
    else if (ch === ']' || ch === '}') {
      depth--;
      if (depth === 0) return i + 1;
      if (depth < 0) return i;
    } else if (depth === 0 && (ch === ',' || ch === '\n' || ch === '\r')) return i;
  }
  return text.length;
}

export function removeField(text: string, field: string): string | null {
  const match = new RegExp(`\\r?\\n[ \\t]*"${field}"\\s*:\\s*`).exec(text);
  if (!match) return null;
  const end = valueEnd(text, match.index + match[0].length);
  const comma = /^[ \t]*,/.exec(text.slice(end));
  if (comma) return text.slice(0, match.index) + text.slice(end + comma[0].length);
  return text.slice(0, match.index).replace(/,[ \t]*$/, '') + text.slice(end);
}

export type IndexStatus = 'updated' | 'already' | 'no match';

export function addToIndex(text: string): { text: string; status: IndexStatus } {
  if (text.includes('/obtainableVia.json')) return { text, status: 'already' };
  const carImport = /^import car from '(.+)\/car\.json';?/m.exec(text);
  if (!carImport || !/\.\.\.car\b/.test(text)) return { text, status: 'no match' };
  const eol = text.includes('\r\n') ? '\r\n' : '\n';
  const line = `import obtainableVia from '${carImport[1]}/obtainableVia.json';`;
  const updated = text
    .replace(carImport[0], `${carImport[0]}${eol}${line}`)
    .replace(/\.\.\.car\b/, '...car, ...obtainableVia');
  return { text: updated, status: 'updated' };
}