import fs from "fs";
import path from "path";
import { ROOT_DIR } from "@/utils/scripts/carData/seedConfig";

const GROUP_FOLDER = /^[A-Z]-[A-Z]$/i;
const CAR_FOLDER_PATH = String.raw`[/\\]cars[/\\](?:[A-Z]-[A-Z][/\\])?[^/\\]+[/\\][^/\\]+[/\\][A-DS][/\\][^/\\]+[/\\]`;

export function* walk(dir: string): Generator<string> {
  if (!fs.existsSync(dir)) return;
  for (const e of fs.readdirSync(dir, { withFileTypes: true })) {
    const full = path.join(dir, e.name);
    if (e.isDirectory()) yield* walk(full);
    else if (e.isFile()) yield full;
  }
}

export const isJson = (f: string): boolean => /\.json$/i.test(f);

export const isTsCollector = (f: string): boolean => /[/\\]Class[A-Z]\.ts$/i.test(f);

export const isCarFolderIndexTs = (f: string): boolean =>
  new RegExp(`${CAR_FOLDER_PATH}index\\.ts$`, "i").test(f);

export const isSplitPartJson = (f: string): boolean =>
  new RegExp(`${CAR_FOLDER_PATH}(car|stats)\\.json$`, "i").test(f);

export function parseBrandAndClass(file: string): { brand?: string; klass?: string } {
  const parts = file.split(path.sep);
  const i = parts.lastIndexOf("cars");
  if (i < 0) return {};

  const letterIndex = GROUP_FOLDER.test(parts[i + 1] ?? "") ? i + 2 : i + 1;
  const brand = parts[letterIndex + 1];
  let klass: string | undefined;

  const base = path.basename(file).toLowerCase();
  const m = base.match(/^class([a-z])\./i);
  if (m) {
    klass = m[1].toUpperCase();
  } else {
    const folder = parts[letterIndex + 2];
    if (folder && /^[A-DS]$/i.test(folder)) {
      klass = folder.toUpperCase();
    }
  }

  return { brand, klass };
}

export const getAllSeedFiles = (): string[] =>
  Array.from(walk(ROOT_DIR)).filter((f) => isJson(f) || isTsCollector(f) || isCarFolderIndexTs(f));