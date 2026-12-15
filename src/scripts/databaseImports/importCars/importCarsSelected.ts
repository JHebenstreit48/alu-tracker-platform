import "dotenv/config";

import { adminDb, adminBucket } from "@/firebase/firebaseAdmin";
import { getAllSeedFiles } from "@/utils/scripts/carData/seedFs";
import { logConfig } from "@/utils/scripts/carData/seedConfig";
import { buildBuckets, applyBuckets } from "@/utils/scripts/carData/seedBuckets";
import { detectRenames, printRenameReport, applyRenames } from "@/utils/scripts/carData/seedRenames";
import { resolveKeys } from "@/scripts/databaseImports/importCars/selectedKeys";
import { selectSeedFiles } from "@/scripts/databaseImports/importCars/selectSeedFiles";

(async function main(): Promise<void> {
  if (process.argv.includes("--verbose")) process.env.SEED_VERBOSE = "1";
  const quiet = process.env.SEED_QUIET === "1";
  const dryRun = process.argv.includes("--dry") || process.env.SEED_DRY_RUN === "1";

  const { keys, filters } = resolveKeys();

  if (!keys.length) {
    console.error(`❌ Provide keys via --keys=a,b,c OR --file=path.txt OR --class=C OR --brand=Ferrari (or env SEED_KEYS / SEED_KEYS_FILE / SEED_CLASS / SEED_BRAND)`);
    process.exit(1);
  }

  const onlyKeys = new Set(keys);

  if (!quiet) console.log(`🌱 Seeding SELECTED cars into Firebase: ${keys.length} key(s)${filters ? ` (${filters})` : ""}`);
  logConfig(adminBucket?.name);

  const files = selectSeedFiles(getAllSeedFiles());
  if (!quiet) console.log(`📄 Eligible files after de-dupe: ${files.length}`);

  const { brandBuckets, expectedFromSeeds, allSeedKeys } = await buildBuckets(files, { onlyKeys });

  const renameReport = await detectRenames(brandBuckets, allSeedKeys);
  printRenameReport(renameReport);

  if (dryRun) {
    console.log("🧪 Dry run: nothing written.");
    process.exit(0);
  }

  const { carOps, statusOps } = await applyBuckets(brandBuckets, {
    onlyKeys,
    disablePrune: true,
  });
  await applyRenames(renameReport.renames);

  let existsCount = 0;
  for (const k of keys) {
    const doc = await adminDb.collection("cars").doc(k).get();
    if (doc.exists) existsCount++;
  }

  console.log(`🧮 Expected from seeds (this run): ${expectedFromSeeds}`);
  console.log(`📄 Exists after seed: ${existsCount}/${keys.length}`);
  console.log(`📊 Ops: car=${carOps} status=${statusOps}`);
  console.log("✅ Selected-car seed complete.");

  process.exit(0);
})().catch((err) => {
  console.error("❌ Import failed:", err);
  process.exit(1);
});