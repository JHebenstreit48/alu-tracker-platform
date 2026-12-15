import fs from "fs";
import { getBrandSeedFiles } from "@/scripts/databaseImports/brands/seedFs";
import { BrandDoc, toArray } from "@/scripts/databaseImports/brands/seedTypes";
import { buildBrandDoc } from "@/scripts/databaseImports/brands/buildBrandDoc";

export { applyBrandDocs } from "@/scripts/databaseImports/brands/applyBrandDocs";

export type BrandBuildResult = {
  docs: BrandDoc[];
  slugs: Set<string>;
};

function errMsg(e: unknown): string {
  return e instanceof Error ? e.message : String(e);
}

export async function buildBrandDocs(): Promise<BrandBuildResult> {
  const docs: BrandDoc[] = [];
  const slugs = new Set<string>();
  let incomplete = 0;

  for (const file of getBrandSeedFiles()) {
    let items: ReturnType<typeof toArray>;
    try {
      items = toArray(JSON.parse(fs.readFileSync(file, "utf8")));
    } catch (e) {
      console.warn(`⚠️ Failed ${file}: ${errMsg(e)}`);
      continue;
    }

    if (!items.length) {
      console.warn(`⚠️ No data in ${file}; skipping`);
      continue;
    }

    for (const seed of items) {
      try {
        const { doc, missing } = buildBrandDoc(seed, file);
        if (slugs.has(doc.slug)) {
          throw new Error(`duplicate slug "${doc.slug}"`);
        }
        if (missing.length) {
          incomplete++;
          console.log(`📝 ${doc.brand}: seeded with empty ${missing.join(", ")}`);
        }
        docs.push(doc);
        slugs.add(doc.slug);
      } catch (e) {
        console.warn(`⚠️ Skipping entry in ${file}: ${errMsg(e)}`);
      }
    }
  }

  if (incomplete) {
    console.log(`📝 ${incomplete} brand(s) seeded with missing info`);
  }

  return { docs, slugs };
}