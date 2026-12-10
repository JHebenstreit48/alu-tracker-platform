import { SeedBrand, BrandDoc, makeSlug } from "@/scripts/DatabaseImports/Brands/seedTypes";
import {
  deriveBrandName,
  toTrimmedString,
  toStringArray,
  toYearOrNull,
  toLocationOrNull,
  toResourcesOptional,
} from "@/scripts/DatabaseImports/Brands/brandParsers";

export type BuiltBrand = { doc: BrandDoc; missing: string[] };

// Only brand + slug are required; everything else can be filled in later.
export function buildBrandDoc(seed: SeedBrand, file: string): BuiltBrand {
  const brand = deriveBrandName(seed, file);
  if (!brand) throw new Error("brand not found");

  const slug = makeSlug(seed.slug, brand);
  if (!slug) throw new Error("slug could not be derived");

  const description = toTrimmedString(seed.description);
  const logo = toTrimmedString(seed.logo);
  const country = toStringArray(seed.country);
  const established = toYearOrNull(seed.established);
  const location = toLocationOrNull(seed);
  const headquarters = toTrimmedString(seed.headquarters);
  const primaryMarket = toTrimmedString(seed.primaryMarket);
  const resources = toResourcesOptional(seed.resources);

  const missing: string[] = [];
  if (!description) missing.push("description");
  if (!logo) missing.push("logo");
  if (!country.length) missing.push("country");
  if (established === null) missing.push("established");
  if (!location) missing.push("location");

  const doc: BrandDoc = {
    slug,
    brand,
    description,
    logo,
    country,
    established,
    location,
    ...(headquarters ? { headquarters } : {}),
    ...(primaryMarket ? { primaryMarket } : {}),
    ...(resources ? { resources } : {}),
  };

  return { doc, missing };
}