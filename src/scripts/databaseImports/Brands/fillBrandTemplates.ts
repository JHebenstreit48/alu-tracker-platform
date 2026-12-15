import fs from "fs";
import path from "path";
import { getBrandSeedFiles } from "./seedFs";

/* Fills EMPTY brand seed files (blank or {}) with the brand template.
   Files that already contain data are never touched.
   Run: npm run template:brands */

/** "VandaElectrics" → "Vanda Electrics", "WMotors" → "W Motors" */
const toBrandName = (fileBase: string): string =>
  fileBase
    .replace(/([a-z])([A-Z])/g, "$1 $2")
    .replace(/([A-Z])([A-Z][a-z])/g, "$1 $2")
    .trim();

/** "Vanda Electrics" → "vanda-electrics" */
const toSlug = (name: string): string =>
  name
    .toLowerCase()
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "");

/** True when the file is blank or contains only {} (or []). */
const isEmptySeed = (raw: string): boolean => {
  if (!raw.trim()) return true;
  try {
    const parsed = JSON.parse(raw);
    if (Array.isArray(parsed)) return parsed.length === 0;
    return typeof parsed === "object" && parsed !== null && Object.keys(parsed).length === 0;
  } catch {
    return false; // broken JSON with content: leave it alone
  }
};

const buildTemplate = (fileBase: string) => {
  const brand = toBrandName(fileBase);
  const slug = toSlug(brand);
  const letter = fileBase.charAt(0).toUpperCase();

  return {
    brand,
    slug,
    description: "",
    logo: `/Images/Logos/${letter}/${fileBase}/${slug}-logo.png`,
    country: [],
    established: null,
    headquarters: "",
    primaryMarket: "",
    location: {
      lat: null,
      lng: null,
    },
    resources: [
      {
        text: "",
        url: "",
      },
    ],
  };
};

(function main(): void {
  const files = getBrandSeedFiles();
  const filled: string[] = [];

  for (const file of files) {
    const raw = fs.readFileSync(file, "utf8");
    if (!isEmptySeed(raw)) continue;

    const fileBase = path.basename(file, ".json");
    const template = buildTemplate(fileBase);

    fs.writeFileSync(file, `${JSON.stringify(template, null, 2)}\n`, "utf8");
    filled.push(path.basename(file));
  }

  if (filled.length) {
    console.log(`📝 Template added to ${filled.length} file(s): ${filled.join(", ")}`);
  } else {
    console.log("✅ No empty brand files found. Nothing changed.");
  }
})();