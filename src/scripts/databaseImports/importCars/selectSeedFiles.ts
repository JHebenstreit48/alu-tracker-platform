import {
  isJson,
  isTsCollector,
  isCarFolderIndexTs,
  isSplitPartJson,
  parseBrandAndClass,
} from "@/utils/scripts/carData/seedFs";

export function selectSeedFiles(allFiles: string[]): string[] {
  const collectorSet = new Set<string>();
  for (const f of allFiles.filter(isTsCollector)) {
    const { brand, klass } = parseBrandAndClass(f);
    if (brand && klass) collectorSet.add(`${brand}::${klass}`);
  }

  const includeClassJson = process.env.INCLUDE_CLASS_JSON_WITH_COLLECTOR === "1";
  const includePerCarJson = process.env.INCLUDE_PER_CAR_WITH_COLLECTOR === "1";

  const files: string[] = [];
  for (const f of allFiles) {
    if (isCarFolderIndexTs(f)) { files.push(f); continue; }
    if (isSplitPartJson(f)) continue;

    const { brand, klass } = parseBrandAndClass(f);
    if (!brand || !klass) { files.push(f); continue; }

    const bucketKey = `${brand}::${klass}`;
    if (isTsCollector(f)) { files.push(f); continue; }

    if (isJson(f)) {
      const base = f.split(/[\\/]/).pop()!.toLowerCase();
      if (/^class[a-z]\.json$/.test(base)) {
        if (!collectorSet.has(bucketKey) || includeClassJson) files.push(f);
      } else {
        if (!collectorSet.has(bucketKey) || includePerCarJson) files.push(f);
      }
    }
  }

  return files;
}