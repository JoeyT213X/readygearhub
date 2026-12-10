/**
 * Product picks for the scrolling tile on landing pages (category, lane and Doomsday heroes).
 * Only items that already have a self-hosted photo, no fillers, no tools/resources, at most two
 * per brand so the strip stays mixed. Pure function over the existing catalog, no new data.
 */
import { productPhotoFor } from '../data/product-photos';
import type { CatalogItem } from '../data/full-catalog';

export function pickTileProducts(items: CatalogItem[], limit = 14): CatalogItem[] {
  const counts = new Map<string, number>();
  const out: CatalogItem[] = [];
  for (const item of items) {
    if (item.filler || item.kind === 'tool' || item.kind === 'resource') continue;
    if (!productPhotoFor(item)) continue;
    const brand = (item.sourceName || item.title.split(/\s+/)[0] || item.id).toLowerCase();
    if ((counts.get(brand) || 0) >= 2) continue;
    counts.set(brand, (counts.get(brand) || 0) + 1);
    out.push(item);
    if (out.length >= limit) break;
  }
  return out;
}
