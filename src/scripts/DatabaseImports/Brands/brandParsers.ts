import path from "path";
import { SeedBrand } from "@/scripts/DatabaseImports/Brands/seedTypes";

export type BrandLocation = { lat: number; lng: number };
export type BrandResource = { text: string; url: string };

export function deriveBrandName(seed: SeedBrand, file: string): string | null {
  const s = seed as any;
  const raw = (seed.brand || s.Brand || s.name || s.Name || "").toString().trim();
  if (raw) return raw;

  const base = path.basename(file, ".json").trim();
  return base || null;
}

export function toTrimmedString(value: unknown): string {
  return value == null ? "" : String(value).trim();
}

export function toStringArray(value: unknown): string[] {
  if (Array.isArray(value)) {
    return value.map(toTrimmedString).filter((v) => v.length > 0);
  }
  const single = toTrimmedString(value);
  return single ? [single] : [];
}

export function toYearOrNull(value: unknown): number | null {
  if (value === null || value === undefined || value === "") return null;
  const n = typeof value === "number" ? value : Number(value);
  return Number.isFinite(n) ? n : null;
}

function toCoord(value: unknown): number | null {
  return typeof value === "number" && Number.isFinite(value) ? value : null;
}

export function toLocationOrNull(seed: SeedBrand): BrandLocation | null {
  const loc = (seed.location || {}) as { lat?: unknown; lng?: unknown };
  const lat = toCoord(loc.lat);
  const lng = toCoord(loc.lng);
  return lat !== null && lng !== null ? { lat, lng } : null;
}

export function toResourcesOptional(
  value: SeedBrand["resources"]
): BrandResource[] | undefined {
  if (!Array.isArray(value)) return undefined;

  const out = value
    .map((r) => {
      const text = toTrimmedString(r?.text);
      const url = toTrimmedString(r?.url);
      return text && url ? { text, url } : null;
    })
    .filter((r): r is BrandResource => r !== null);

  return out.length ? out : undefined;
}