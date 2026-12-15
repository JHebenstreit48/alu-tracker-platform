import { adminDb } from "@/firebase/firebaseAdmin";
import type { BrandBuildResult } from "@/scripts/DatabaseImports/Brands/seedBrands";

export async function applyBrandDocs(
  build: BrandBuildResult
): Promise<{ brandOps: number; pruned: number }> {
  const { docs, slugs } = build;

  // prune stale brands
  const existingSnap = await adminDb.collection("brands").get();
  const pruneBatch = adminDb.batch();
  let pruned = 0;

  existingSnap.forEach((docSnap) => {
    if (!slugs.has(docSnap.id)) {
      pruneBatch.delete(docSnap.ref);
      pruned++;
    }
  });

  if (pruned > 0) {
    await pruneBatch.commit();
    console.log(`🧹 Pruned ${pruned} stale brand(s).`);
  }

  // upsert brands
  let brandOps = 0;
  let batch = adminDb.batch();
  let count = 0;

  for (const doc of docs) {
    const ref = adminDb.collection("brands").doc(doc.slug);
    batch.set(ref, doc, { merge: true });
    count++;

    if (count >= 450) {
      await batch.commit();
      brandOps += count;
      batch = adminDb.batch();
      count = 0;
    }
  }

  if (count > 0) {
    await batch.commit();
    brandOps += count;
  }

  return { brandOps, pruned };
}