import "dotenv/config";

import { adminDb, adminBucket } from "@/firebase/firebaseAdmin";
import {
  getAllSeedFiles,
  isJson,
  isTsCollector,
  isCarFolderIndexTs,
  isSplitPartJson,
  parseBrandAndClass,
} from "@/utils/scripts/carData/seedFs";
import { logConfig } from "@/utils/scripts/carData/seedConfig";
import { buildBuckets, applyBuckets } from "@/utils/scripts/carData/seedBuckets";
import { detectRenames, printRenameReport, applyRenames } from "@/utils/scripts/carData/seedRenames";

(async function main(): Promise<void> {
  if (process.argv.includes("--verbose")) process.env.SEED_VERBOSE = "1";
  const quiet = process.env.SEED_QUIET === "1";

  if (!quiet) console.log("🌱 Seeding cars into Firebase");
  logConfig(adminBucket?.name);

  const allFiles = getAllSeedFiles();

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

    const key = `${brand}::${klass}`;
    if (isTsCollector(f)) { files.push(f); continue; }

    if (isJson(f)) {
      const base = f.split(/[\\/]/).pop()!.toLowerCase();
      if (/^class[a-z]\.json$/.test(base)) {
        if (!collectorSet.has(key) || includeClassJson) files.push(f);
      } else {
        if (!collectorSet.has(key) || includePerCarJson) files.push(f);
      }
    }
  }

  if (!quiet) console.log(`📄 Eligible files after de-dupe: ${files.length}`);

  const { brandBuckets, expectedFromSeeds, allSeedKeys } = await buildBuckets(files);

  if (process.env.SEED_VERBOSE === "1") {
    for (const [brand, bucket] of brandBuckets.entries()) {
      console.log(`📚 Brand ${brand}: ${bucket.docs.length} cars`);
    }
  } else if (!quiet) {
    console.log(`📚 Brands: ${brandBuckets.size}`);
  }

  const renameReport = await detectRenames(brandBuckets, allSeedKeys);
  printRenameReport(renameReport);

  if (process.env.SEED_DRY_RUN === "1") {
    console.log("🧪 Dry run: nothing written.");
    process.exit(0);
  }

  const { carOps, statusOps } = await applyBuckets(brandBuckets);
  await applyRenames(renameReport.renames);

  const finalSnap = await adminDb.collection("cars").get();

  console.log(`🧮 Expected from seeds (this run): ${expectedFromSeeds}`);
  console.log(`📊 Firestore cars total: ${finalSnap.size} | Car ops: ${carOps} | Status ops: ${statusOps}`);
  console.log("✅ Firebase car import complete.");

  process.exit(0);
})().catch((err) => {
  console.error("❌ Import failed:", err);
  process.exit(1);
});