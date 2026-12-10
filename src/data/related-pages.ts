/**
 * Cross-link targets for the tool, app and checklist pages (connections pass, Dec 2026).
 * Internal pages only. Blurbs reuse the wording in src/lib/app-config.ts so claims stay identical everywhere.
 */
export type RelatedTile = { icon: string; title: string; text: string; href: string };

export const RELATED = {
  checklist: { icon: '📄', title: 'Winter Storm Ready Checklist', text: 'A free 6-page printable checklist, with an emergency contacts page for the fridge.', href: '/winter-storm-ready-checklist/' },
  kitBuilder: { icon: '📋', title: 'Emergency kit builder', text: 'A printable checklist from Ready.gov guidance, sized to your household.', href: '/tools/kit-builder/' },
  outageTimer: { icon: '❄️', title: 'Fridge & freezer outage timer', text: 'A live countdown based on FoodSafety.gov guidance for an unopened fridge or freezer.', href: '/tools/outage-timer/' },
  coldHold: { icon: '🌡️', title: 'Cold Hold', text: 'Log fridge and freezer temperatures during an outage, with official FDA guidance on screen.', href: '/apps/cold-hold/' },
  powerSizer: { icon: '🔋', title: 'Generator & energy-reserve sizer', text: 'Add typical appliance watts, see running and starting totals, and estimate battery hours.', href: '/tools/power-sizer/' },
  solarSizer: { icon: '☀️', title: 'Solar & energy-reserve sizer', text: 'Estimate panel watts and battery watt-hours from your daily load and sun hours.', href: '/tools/solar-sizer/' },
  water: { icon: '💧', title: 'Water storage calculator', text: 'Ready.gov’s one gallon per person per day, sized to your household.', href: '/tools/water-calculator/' },
  food: { icon: '🥫', title: 'Food storage calculator', text: 'Ready.gov’s several-day food guidance turned into calories for your household.', href: '/tools/food-storage-calculator/' },
  newYear: { icon: '🎆', title: 'New Year preparedness reset', text: 'A calm once-a-year pass over your kit, checklist and dates.', href: '/new-year-reset/' },
  runtime: { icon: '⛽', title: 'Runtime Reserve', text: 'Log generator fuel and runtime, and see estimated hours remaining. Works offline.', href: '/apps/runtime-reserve/' },
  allAccounted: { icon: '✅', title: 'All Accounted', text: 'A household check-in board for storms and outages. Not an emergency service.', href: '/apps/all-accounted/' },
  aidDates: { icon: '🩹', title: 'Aid Dates', text: 'Track first-aid and supply expiry dates, soonest first.', href: '/apps/aid-dates/' },
  stormTracker: { icon: '⛈️', title: 'Storm Tracker', text: 'Official National Weather Service alerts for a saved county.', href: '/storm-tracker/' },
  alerts: { icon: '📡', title: 'Live weather alerts', text: 'Current National Weather Service alerts, as a side reference to your plan.', href: '/alerts/' },
  kits: { icon: '🧰', title: 'Storm kits', text: 'Kit ideas grouped by need: light, power, water and warmth.', href: '/kits/' },
  backupPower: { icon: '⚡', title: 'Home Backup Power & Solar', text: 'Energy reserves and backup batteries listed on this site.', href: '/home-backup-power-solar/' },
  offGrid: { icon: '☀️', title: 'Off-Grid Power', text: 'Portable panels and energy reserves for use away from the grid.', href: '/off-grid-power/' },
  outageKits: { icon: '🔦', title: 'Power Outage Kits', text: 'Lights, power banks and the small gear most kits need.', href: '/power-outage-kits/' },
  waterGear: { icon: '💧', title: 'Water & Food Storage', text: 'Bottles, filters and storage for the water line on your list.', href: '/emergency-water/' },
  energyGuide: { icon: '📘', title: 'How to pick an energy reserve', text: 'A plain guide to capacity, output and what to check on the label.', href: '/guides/how-to-pick-an-energy-reserve/' },
  stormGuide: { icon: '📘', title: 'Winter storm & outage guide (South)', text: 'The reasoning behind each step on the checklist.', href: '/guides/winter-storm-power-outage-prep-guide-south/' },
  apps: { icon: '📱', title: 'Offline apps', text: 'Small, installable apps that keep working offline on this device.', href: '/apps/' },
  tools: { icon: '🧮', title: 'All free tools', text: 'Sizers, calculators, the outage timer and the kit builder.', href: '/tools/' },
} satisfies Record<string, RelatedTile>;

export type RelatedId = keyof typeof RELATED;
