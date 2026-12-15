import "dotenv/config";
import { logLegendStoreConfig } from "@/scripts/databaseImports/LegendStore/seedConfig";
import { seedBlueprintCredits } from "@/scripts/databaseImports/LegendStore/importBlueprintCredits";
import { seedTradeCoins } from "@/scripts/databaseImports/LegendStore/importTradeCoins";

(async function main() {
  console.log("🌱 Seeding all Legend Store data into Firebase");
  logLegendStoreConfig();

  await seedBlueprintCredits();
  await seedTradeCoins();

  console.log("✅ All Legend Store seeding complete.");
  process.exit(0);
})().catch((e) => {
  console.error("❌ Legend Store import failed:", e);
  process.exit(1);
});