/**
 * Crawl Space & Basement sections for /directory/crawl-space-basement/ (AlorAir, Awin 104549).
 * Cards come from src/content/items/alorair-*.md and are rehomed onto this category in full-catalog.ts.
 * Brand PPC is banned by the program: never bid on Alorair terms. Cards are hidden in paid-ad sessions.
 */
export type CrawlSectionId = 'dehumidifiers' | 'combos-fans' | 'filters-parts';
export const crawlSections: { id: CrawlSectionId; name: string; blurb: string }[] = [
  { id: 'dehumidifiers', name: 'Dehumidifiers', blurb: 'Crawl space and basement units, sized by the maker for about 1,000 to 1,500 sq ft.' },
  { id: 'combos-fans', name: 'Combos & vent fans', blurb: 'Air exchange for vented crawl spaces, alone or bundled with a dehumidifier.' },
  { id: 'filters-parts', name: 'Filters, controls & install parts', blurb: 'Replacement filters, a wired remote, a hanging kit and ducting. Check model compatibility on each page.' },
];
const ORDER = ['alorair-helios-d35', 'alorair-helios-mp35', 'alorair-sentinel-hd55-blue', 'alorair-helios-mp55', 'alorair-mp55-ventirpro-s2-combo', 'alorair-ventirpro-260-fan', 'alorair-sentinel-remote-controller', 'alorair-helios-mp55-filter-3pack', 'alorair-sentinel-hd55-merv8-filter-4pack', 'alorair-dehumidifier-hanging-kit', 'alorair-10in-intake-duct'];
export function crawlRank(id: string): number {
  const i = ORDER.indexOf(id);
  return i < 0 ? 9999 : i;
}
