import fs from "fs";
import path from "path";
import { findGarageCarFiles } from "@/utils/scripts/carData";

const SEEDS_DIR = path.resolve(__dirname, "../../../seeds/cars");
const CLASSES = ["D", "C", "B", "A", "S"];

type SeedCarInfo = { brand: string; carClass: string; key: string };

export function getArg(name: string): string | undefined {
  const hit = process.argv.find((a) => a.startsWith(`--${name}=`));
  return hit ? hit.split("=").slice(1).join("=") : undefined;
}

function splitList(value?: string): string[] {
  if (!value) return [];
  return value.split(",").map((s) => s.trim()).filter(Boolean);
}

const normalizeBrand = (value: string): string =>
  value.normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase().replace(/[^a-z0-9]/g, "");

function readKeysFile(filePath: string): string[] {
  const txt = fs.readFileSync(filePath, "utf8");
  return txt.split(/\r?\n/g).map((s) => s.trim()).filter(Boolean).filter((s) => !s.startsWith("#"));
}

function readSeedCars(): SeedCarInfo[] {
  return findGarageCarFiles(SEEDS_DIR).map((file) => {
    const car = JSON.parse(fs.readFileSync(file, "utf8")) as { brand?: string; class?: string; normalizedKey?: string };
    return { brand: car.brand ?? "", carClass: car.class ?? "", key: car.normalizedKey ?? "" };
  });
}

function stopIfUnknown(label: string, unknown: string[], hint: string): void {
  if (!unknown.length) return;
  console.error(`❌ Unknown ${label}: ${unknown.join(", ")} (${hint})`);
  process.exit(1);
}

function findKeysByClassAndBrand(classes: string[], brands: string[]): string[] {
  const wantedClasses = new Set(classes.map((c) => c.toUpperCase()));
  const wantedBrands = new Set(brands.map(normalizeBrand));
  stopIfUnknown("class", [...wantedClasses].filter((c) => !CLASSES.includes(c)), `use ${CLASSES.join(", ")}`);

  const cars = readSeedCars();
  const knownBrands = new Set(cars.map((car) => normalizeBrand(car.brand)));
  stopIfUnknown("brand", brands.filter((b) => !knownBrands.has(normalizeBrand(b))), "check the brand name in car.json");

  return cars
    .filter((car) => !wantedClasses.size || wantedClasses.has(car.carClass))
    .filter((car) => !wantedBrands.size || wantedBrands.has(normalizeBrand(car.brand)))
    .map((car) => car.key)
    .filter(Boolean);
}

export function resolveKeys(): { keys: string[]; filters: string } {
  const keysArg = getArg("keys") || process.env.SEED_KEYS;
  const fileArg = getArg("file") || process.env.SEED_KEYS_FILE;
  const classes = splitList(getArg("class") || process.env.SEED_CLASS);
  const brands = splitList(getArg("brand") || process.env.SEED_BRAND);

  const keys = splitList(keysArg);
  if (!keys.length && fileArg) keys.push(...readKeysFile(fileArg));
  if (classes.length || brands.length) keys.push(...findKeysByClassAndBrand(classes, brands));

  const filters = [
    classes.length ? `class ${classes.join(", ").toUpperCase()}` : "",
    brands.length ? `brand ${brands.join(", ")}` : "",
  ].filter(Boolean).join(" · ");

  return { keys: [...new Set(keys)], filters };
}