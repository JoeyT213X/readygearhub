/**
 * ReadyGearHub directory data: brands, services and free resources.
 * Gear listings (src/content/items) are grouped into the same categories on /gear/.
 * Entries or listings with a `tech` group also appear on /gear/tech/.
 *
 * Rules:
 *  - `program` = id in src/data/affiliates.ts. Every commercial entry should have one so it
 *    is affiliate-ready. resolveOutbound() emits a tracked link only when that program is
 *    `approved` and has a tracking URL; otherwise the plain official URL is used (no
 *    sponsored label, no tracking). Flip a program in affiliates.ts — do not rewrite entries.
 *  - Government and free resources (NWS, FEMA, Ready.gov, MEMA, CDC, Red Cross, and similar)
 *    must NOT have a `program` field. They stay permanently plain.
 *  - No prices, ratings or invented numbers. Say what the offer is (paid plan, quote service, free public resource).
 *  - /gear/ and /gear/tech/ stay strictly organic-only (no paid ads). Do not use these
 *    pages as paid-ad landing or bridge pages. Choice Home Warranty, REDI, and
 *    Waterdrop Filter are confirmed no-PPC.
 */
import { resolveOutbound } from './affiliates';

export type CategoryId =
  | 'power' | 'water' | 'food' | 'kits' | 'first-aid' | 'lighting' | 'comms'
  | 'offline-entertainment' | 'home-protection' | 'insurance' | 'digital-safety' | 'more';

export type TechGroupId =
  | 'portable-power' | 'home-backup' | 'satcom' | 'weather-radios' | 'water-tech' | 'smart-sensors';

export const techGroups: { id: TechGroupId; name: string; icon: string; blurb: string; note?: string }[] = [
  { id: 'portable-power', name: 'Energy reserves & solar', icon: '🔋',
    blurb: 'A portable energy reserve and a foldable solar panel can run lights, phones, a fridge, or medical devices like a CPAP when the grid is down.' },
  { id: 'home-backup', name: 'Home backup batteries', icon: '🏠',
    blurb: 'Larger battery systems are meant to cover more of the house during a longer outage. Whole-home setups and transfer equipment often need a licensed electrician. Follow the manufacturer\u2019s installation instructions, and keep a working carbon monoxide alarm if you also use a fuel generator to recharge.' },
  { id: 'satcom', name: 'Satellite messengers & satellite access', icon: '📡',
    blurb: 'When cell towers fail after a storm, a satellite messenger or a portable satellite access device can still send a text or an SOS. These tools need a clear view of the sky and a paid satellite subscription. They do not replace 911 where regular phone service still works. Some places restrict satellite communicators; check local rules.' },
  { id: 'weather-radios', name: 'NOAA weather radios', icon: '📻',
    blurb: 'A NOAA weather radio can keep working when the power and your phone network do not, so you can still hear watches and warnings. Look for SAME location coding so you get alerts for your county, and keep spare batteries or a hand-crank option.' },
  { id: 'water-tech', name: 'Water filters & purifiers', icon: '💧',
    blurb: 'Stored water is the first line of defense. A filter or purifier is a backup if that supply runs out or you have to use another source. Each model treats different contaminants \u2014 read the manufacturer\u2019s page for what it does and does not remove.' },
  { id: 'smart-sensors', name: 'Smart leak, freeze & smoke/CO sensors', icon: '🚨',
    blurb: 'Leak, freeze, and smoke/CO sensors can alert you early, including when you are away from home. They add a layer of warning; they do not replace regularly tested smoke and carbon monoxide alarms required by code. Follow the manufacturer\u2019s placement instructions, and check whether a hub, app, or professional install is required.' },
];

export const categories: { id: CategoryId; name: string; icon: string; blurb: string; note?: string }[] = [
  { id: 'power', name: 'Energy Reserves & Prepper Power', icon: '🔋', blurb: 'Energy reserves, solar panels, generators and power banks.',
    note: 'Fuel-burning gear (generators, heaters, stoves) must be used outdoors or as the manufacturer directs, with a working carbon monoxide alarm in your home. Follow each maker\u2019s ventilation instructions.' },
  { id: 'water', name: 'Water', icon: '💧', blurb: 'Filters, purifiers, storage containers and water testing.' },
  { id: 'food', name: 'Food', icon: '🥫', blurb: 'Long-shelf-life food and food-safety guidance for outages.' },
  { id: 'kits', name: 'Emergency kits', icon: '🎒', blurb: 'Ready-made emergency and readiness kits.' },
  { id: 'first-aid', name: 'First Aid', icon: '🩹', blurb: 'First aid kits, supplies and training.',
    note: 'Information here is not professional medical advice. Take a first aid class and ask a clinician what belongs in your kit.' },
  { id: 'lighting', name: 'Lighting', icon: '🔦', blurb: 'Flashlights, headlamps and lanterns for outages.' },
  { id: 'comms', name: 'Comms & Radios', icon: '📻', blurb: 'Weather radios, satellite messengers, two-way radios and official alert sources.' },
  { id: 'offline-entertainment', name: 'Offline entertainment', icon: '🎧',
    blurb: 'Things that can still work when the power or your phone network is down: music and audiobooks you already downloaded, a battery-powered speaker, and physical card games or printed comics that need no electricity. Streaming apps and audiobook services are paid subscriptions. Offline listening only works if you download the titles while you still have a connection, and if your phone, tablet, or speaker still has battery.',
    note: 'Hand-crank and solar weather radios are listed under Comms & Radios and on the newest prep tech page. This section does not include sports cards or sports content.' },
  { id: 'home-protection', name: 'Home Protection & Warranties', icon: '🏠', blurb: 'Smoke and CO alarms, security, home warranties and repair help.',
    note: 'A home warranty is a paid plan with its own coverage limits and exclusions. Read the contract and compare plans before you sign.' },
  { id: 'insurance', name: 'Insurance', icon: '📄', blurb: 'Where to compare coverage, plus official consumer guidance. Insurance is a paid product.' },
  { id: 'digital-safety', name: 'Digital Safety', icon: '🔐', blurb: 'Password managers, VPNs, data-removal services and official security guidance.' },
  { id: 'more', name: 'Warmth, Vehicle, Tools & Retailers', icon: '🧰', blurb: 'Heating backup, cold-weather and vehicle gear, tools, and general retailers.' },
];

export type DirEntry = {
  id: string;
  name: string;
  category: CategoryId;
  type: 'Brand' | 'Retailer' | 'Service' | 'Free resource' | 'Product';
  /** Official plain URL. */
  url: string;
  desc: string;
  /** Honest offer label shown on the card. */
  offer: string;
  /** affiliates.ts program id, if any. */
  program?: string;
  /** If set, this entry also appears in the matching group on /gear/tech/. */
  tech?: TechGroupId;
  /** Optional button label. Defaults to a generic official-site label. */
  cta?: string;
  /** Extra Full Source Directory tabs this card should also appear on. */
  alsoIn?: string[];
};

const BRAND = 'Manufacturer site';
const GOV = 'Free public resource';
const PAID_SUB = 'Paid subscription';
const QUOTE = 'Quote or matching service; terms are set by the provider';
const MARKET = 'Marketplace; terms are set by the seller';

export const entries: DirEntry[] = [
  // ---------------- Power ----------------
  { id: 'ecoflow', name: 'EcoFlow', category: 'power', type: 'Brand', url: 'https://www.ecoflow.com/us', desc: 'Energy reserves and solar panels.', offer: BRAND, program: 'ecoflow' },
  { id: 'bluetti', name: 'BLUETTI', category: 'power', type: 'Brand', url: 'https://www.bluettipower.com/', desc: 'Energy reserves, solar panels and home backup systems. Program code AFF5OFF for 5% off at checkout, per BLUETTI.', offer: BRAND, program: 'bluetti' },
  { id: 'jackery', name: 'Jackery', category: 'power', type: 'Brand', url: 'https://www.jackery.com/', desc: 'Energy reserves and SolarSaga solar panels.', offer: BRAND, program: 'jackery' },
  { id: 'anker-solix', name: 'Anker SOLIX', category: 'power', type: 'Brand', url: 'https://www.ankersolix.com/', desc: 'Energy reserves and home energy storage from Anker.', offer: BRAND, program: 'anker-solix' },
  { id: 'goal-zero', name: 'Goal Zero', category: 'power', type: 'Brand', url: 'https://goalzero.com/', desc: 'Energy reserves, solar panels and lanterns.', offer: BRAND, program: 'goal-zero' },
  { id: 'renogy', name: 'Renogy', category: 'power', type: 'Brand', url: 'https://www.renogy.com/', desc: 'Solar panels, solar kits and off-grid components.', offer: BRAND, program: 'renogy' },
  { id: 'allpowers', name: 'ALLPOWERS', category: 'power', type: 'Brand', url: 'https://www.iallpowers.com/', desc: 'Energy reserves and solar panels. Program code ALLPOWERS26 for 10% off at checkout, per ALLPOWERS.', offer: BRAND, program: 'allpowers' },
  { id: 'litime', name: 'LiTime', category: 'power', type: 'Brand', url: 'https://www.litime.com/', desc: 'Lithium batteries, solar kits, and off-grid and RV power gear.', offer: BRAND, program: 'litime' },
  { id: 'oupes', name: 'OUPES', category: 'power', type: 'Brand', url: 'https://www.oupes.com/', desc: 'Energy reserves, solar panels and extra batteries.', offer: BRAND, program: 'oupes' },
  { id: 'pecron', name: 'PECRON', category: 'power', type: 'Brand', url: 'https://www.pecron.com/', desc: 'Energy reserves.', offer: BRAND, program: 'pecron' },
  { id: 'mighty-generators', name: 'Mighty Generators', category: 'power', type: 'Retailer', url: 'https://mightygenerators.com/', desc: 'Generator retailer.', offer: 'Retailer site', program: 'mighty-generators' },
  { id: 'honda-power', name: 'Honda Power Equipment', category: 'power', type: 'Brand', url: 'https://powerequipment.honda.com/generators', desc: 'Portable inverter generators. Run generators outdoors only, per the manual.', offer: BRAND, program: 'honda-power' },
  { id: 'generac', name: 'Generac', category: 'power', type: 'Brand', url: 'https://www.generac.com/', desc: 'Portable and home standby generators. Run generators outdoors only, per the manual.', offer: BRAND, program: 'generac' },
  { id: 'energysage', name: 'EnergySage', category: 'power', type: 'Service', url: 'https://www.energysage.com/', desc: 'Marketplace for comparing rooftop solar and battery installer quotes.', offer: QUOTE, program: 'energysage' },
  { id: 'ecoflow-delta-pro-ultra', name: 'EcoFlow DELTA Pro Ultra', category: 'power', type: 'Product', url: 'https://www.ecoflow.com/us/delta-pro-ultra', desc: 'A whole-home backup battery system from EcoFlow. Installation may require a licensed electrician; follow EcoFlow\u2019s instructions.', offer: BRAND, program: 'ecoflow', tech: 'home-backup' },
  { id: 'anker-solix-f3800', name: 'Anker SOLIX F3800', category: 'power', type: 'Product', url: 'https://www.ankersolix.com/f3800-pps', desc: 'A large portable energy reserve from Anker SOLIX designed for home backup. Anker lists 6,000W output, 3.84 kWh of capacity, 120V/240V output, and optional expansion batteries. Follow Anker\u2019s installation guidance for home-backup accessories.', offer: BRAND, program: 'anker-solix', tech: 'home-backup' },
  { id: 'anker-solix-f3800-plus', name: 'Anker SOLIX F3800 Plus', category: 'power', type: 'Product', url: 'https://www.ankersolix.com/products/f3800-plus', desc: 'A large portable energy reserve listed by Anker SOLIX as the F3800 Plus, at 3,840Wh and 6,000W, for home backup. Follow Anker’s installation guidance for home-backup accessories.', offer: BRAND, program: 'anker-solix', tech: 'home-backup' },
  { id: 'anker-solix-bp2000-gen2', name: 'Anker SOLIX BP2000 Expansion Battery (Gen 2)', category: 'power', type: 'Product', url: 'https://www.ankersolix.com/products/c2000-gen2-expansion-battery', desc: 'An expansion battery listed by Anker SOLIX as the BP2000 (Gen 2), for the C2000 Gen 2 energy reserve.', offer: BRAND, program: 'anker-solix' },
  { id: 'anker-solix-c300-dc-60w-kit', name: 'Anker SOLIX C300 DC + 60W Solar Panel', category: 'power', type: 'Product', url: 'https://www.ankersolix.com/products/c300-dc-60w-portable-solar-panel-1', desc: 'A compact solar-generator kit from Anker SOLIX: the C300 DC with a 60W solar panel.', offer: BRAND, program: 'anker-solix' },
  { id: 'litime-12v-100ah-group24', name: 'LiTime LiHeat 12V 100Ah Group 24 Dual-Mode Self Heating Lithium Battery', category: 'power', type: 'Product', url: 'https://www.litime.com/products/12v-100ah-group-24-bluetooth-self-heating-battery', desc: 'A 12V 100Ah Group 24 lithium battery listed by LiTime as the LiHeat dual-mode self-heating model, for RV and similar 12V systems.', offer: BRAND, program: 'litime' },
  { id: 'litime-24v-230ah', name: 'LiTime LiHeat 24V 230Ah Dual-Mode Self Heating Lithium Battery', category: 'power', type: 'Product', url: 'https://www.litime.com/products/24v-230ah-smart-self-heating-lithium-battery', desc: 'A 24V 230Ah lithium battery listed by LiTime as the LiHeat dual-mode self-heating model, for RV and off-grid systems.', offer: BRAND, program: 'litime' },
  { id: 'litime-12v-100ah-trolling', name: 'LiTime 12V 100Ah TM Lithium Marine Trolling Motor Battery', category: 'power', type: 'Product', url: 'https://www.litime.com/products/12v-100ah-lithium-trolling-motor-battery-with-bluetooth', desc: 'A 12V 100Ah lithium marine trolling-motor battery listed by LiTime with Bluetooth (LiFePO4).', offer: BRAND, program: 'litime' },
  { id: 'litime-diy-solar-generator-kit', name: 'LiTime DIY Solar Generator Complete Power Kit', category: 'power', type: 'Product', url: 'https://www.litime.com/products/litime-diy-solar-generator-complete-power-kit-for-camping-rv-and-off-grid-living', desc: 'A DIY solar generator kit listed by LiTime as a complete power kit for camping, RV, and off-grid living.', offer: BRAND, program: 'litime' },
  { id: 'bluetti-apex-300', name: 'BLUETTI Apex 300 Home Battery Backup', category: 'power', type: 'Product', url: 'https://www.bluettipower.com/products/apex-300-home-battery-backup', desc: 'A home battery backup energy reserve from BLUETTI. Follow BLUETTI\u2019s installation guidance.', offer: BRAND, program: 'bluetti', tech: 'home-backup' },
  { id: 'ready-power', name: 'Ready.gov: Power Outages', category: 'power', type: 'Free resource', url: 'https://www.ready.gov/power-outages', desc: 'Official guidance on preparing for and getting through a power outage.', offer: GOV },

  // ---------------- Water ----------------
  { id: 'lifestraw', name: 'LifeStraw', category: 'water', type: 'Brand', url: 'https://www.lifestraw.com/', desc: 'Portable water filters and purifiers.', offer: BRAND, program: 'lifestraw' },
  { id: 'grayl', name: 'GRAYL', category: 'water', type: 'Brand', url: 'https://grayl.com/', desc: 'Press-style water purifier bottles.', offer: BRAND, program: 'grayl' },
  { id: 'katadyn', name: 'Katadyn', category: 'water', type: 'Brand', url: 'https://katadyn.com/en-us/', desc: 'Backpacking and emergency water filters.', offer: BRAND, program: 'katadyn' },
  { id: 'sawyer', name: 'Sawyer', category: 'water', type: 'Brand', url: 'https://www.sawyer.com/', desc: 'Squeeze and mini water filters.', offer: BRAND, program: 'sawyer' },
  { id: 'berkey', name: 'The Berkey', category: 'water', type: 'Retailer', url: 'https://theberkey.com/', desc: 'Gravity-fed countertop water filter systems.', offer: 'Retailer site', program: 'berkey', tech: 'water-tech', cta: 'See Berkey filters' },
  { id: 'waterdrop', name: 'Waterdrop', category: 'water', type: 'Retailer', url: 'https://www.waterdropfilter.com/', desc: 'Under-sink, countertop and pitcher water filters, including tankless reverse-osmosis systems.', offer: 'Retailer site', program: 'waterdrop', tech: 'water-tech', cta: 'See Waterdrop filters' },
  { id: 'aquasana', name: 'Aquasana', category: 'water', type: 'Brand', url: 'https://www.aquasana.com/', desc: 'Home water filtration systems, including whole-house and under-sink filters.', offer: BRAND, program: 'aquasana', tech: 'water-tech', cta: 'Shop home water filters at Aquasana' },
  { id: 'aquasana-whole-house', name: 'Aquasana whole-house filters', category: 'water', type: 'Product', url: 'https://www.aquasana.com/whole-house-water-filters/', desc: 'Whole-house water filtration systems from Aquasana, installed at the home\'s main water line.', offer: BRAND, program: 'aquasana', tech: 'water-tech', cta: 'Shop whole-house filters at Aquasana' },
  { id: 'aquasana-under-sink', name: 'Aquasana under-sink filters', category: 'water', type: 'Product', url: 'https://www.aquasana.com/under-sink-water-filters/', desc: 'Under-sink water filtration systems from Aquasana, for treating water at a single faucet.', offer: BRAND, program: 'aquasana', tech: 'water-tech', cta: 'Shop under-sink filters at Aquasana' },
  { id: 'ispring', name: 'iSpring Water Systems', category: 'water', type: 'Brand', url: 'https://www.ispringfilter.com/', desc: 'Home water filtration systems, including under-sink and tankless reverse osmosis, countertop dispensers, whole-house filters, and shower and faucet filters.', offer: BRAND, program: 'ispring', tech: 'water-tech', cta: 'Shop home water filters at iSpring' },
  { id: 'tap-score', name: 'Tap Score', category: 'water', type: 'Service', url: 'https://www.mytapscore.com/', desc: 'Mail-in home water test kits that analyze a sample you send.', offer: 'Paid test kits', program: 'tap-score' },
  { id: 'ready-water', name: 'Ready.gov: Water', category: 'water', type: 'Free resource', url: 'https://www.ready.gov/water', desc: 'Official guidance on storing and treating emergency drinking water.', offer: GOV },
  { id: 'cdc-water', name: 'CDC: Water Emergencies', category: 'water', type: 'Free resource', url: 'https://www.cdc.gov/water-emergency/index.html', desc: 'CDC information on safe water during and after emergencies.', offer: GOV },

  // ---------------- Food ----------------
  { id: 'readywise', name: 'ReadyWise', category: 'food', type: 'Brand', url: 'https://readywise.com/', desc: 'Long-shelf-life emergency food kits and supplies.', offer: BRAND, program: 'readywise' },
  { id: 'mountain-house', name: 'Mountain House', category: 'food', type: 'Brand', url: 'https://mountainhouse.com/', desc: 'Freeze-dried meals and emergency food buckets.', offer: BRAND, program: 'mountain-house' },
  { id: 'legacy-food', name: 'Legacy Food Storage', category: 'food', type: 'Brand', url: 'https://legacyfoodstorage.com/', desc: 'Long-term food storage kits.', offer: BRAND, program: 'legacy-food' },
  { id: 'augason-farms', name: 'Augason Farms', category: 'food', type: 'Brand', url: 'https://augasonfarms.com/', desc: 'Emergency food and pantry staples.', offer: BRAND, program: 'augason-farms' },
  { id: 'ready-food', name: 'Ready.gov: Food', category: 'food', type: 'Free resource', url: 'https://www.ready.gov/food', desc: 'Official guidance on stocking and handling food for emergencies.', offer: GOV },
  { id: 'usda-outage-food', name: 'USDA FSIS: Keep Your Food Safe During Emergencies', category: 'food', type: 'Free resource', url: 'https://www.fsis.usda.gov/food-safety/safe-food-handling-and-preparation/emergencies/keep-your-food-safe-during-emergencies', desc: 'Official USDA guidance on what to keep or discard after an outage.', offer: GOV },

  // ---------------- Emergency kits ----------------
  { id: 'redi', name: 'REDI', category: 'kits', type: 'Brand', url: 'https://getredi.com/', desc: 'Emergency and readiness kits.', offer: 'Retailer site', program: 'redi', cta: 'See REDI kits' },

  // ---------------- First aid ----------------
  { id: 'mymedic', name: 'MyMedic', category: 'first-aid', type: 'Brand', url: 'https://mymedic.com/', desc: 'First aid kits and medical supplies.', offer: BRAND, program: 'mymedic' },
  { id: 'amk', name: 'Adventure Medical Kits', category: 'first-aid', type: 'Brand', url: 'https://adventuremedicalkits.com/', desc: 'Outdoor and family first aid kits.', offer: BRAND, program: 'amk' },
  { id: 'first-aid-only', name: 'First Aid Only', category: 'first-aid', type: 'Brand', url: 'https://firstaidonly.com/', desc: 'First aid kits for home, work and vehicles.', offer: BRAND, program: 'first-aid-only' },
  { id: 'mira-safety', name: 'MIRA Safety', category: 'first-aid', type: 'Brand', url: 'https://www.mirasafety.com/', desc: 'Protective and safety equipment.', offer: BRAND, program: 'mira-safety' },
  { id: 'redcross-first-aid', name: 'American Red Cross: First Aid Training', category: 'first-aid', type: 'Service', url: 'https://www.redcross.org/take-a-class/first-aid', desc: 'Class fees vary by course.', offer: 'Training classes (course fees may apply)' },
  { id: 'redcross-prepare', name: 'American Red Cross: How to Prepare', category: 'first-aid', type: 'Free resource', url: 'https://www.redcross.org/get-help/how-to-prepare-for-emergencies.html', desc: 'Preparedness guides and checklists from the Red Cross.', offer: 'Free public resource' },
  { id: 'ready-kit', name: 'Ready.gov: Build a Kit', category: 'first-aid', type: 'Free resource', url: 'https://www.ready.gov/kit', desc: 'Official emergency supply kit checklist, including first aid items.', offer: GOV },

  // ---------------- Lighting ----------------
  { id: 'fenix', name: 'Fenix Lighting', category: 'lighting', type: 'Brand', url: 'https://www.fenixlighting.com/', desc: 'Flashlights and headlamps.', offer: BRAND, program: 'fenix' },
  { id: 'olight', name: 'Olight USA', category: 'lighting', type: 'Brand', url: 'https://www.olightstore.com/', desc: 'Flashlights and EDC lighting.', offer: BRAND, program: 'olight' },
  { id: 'nitecore', name: 'NITECORE', category: 'lighting', type: 'Brand', url: 'https://nitecorestore.com/', desc: 'Flashlights, headlamps, lanterns, power banks and battery chargers.', offer: BRAND, program: 'nitecore' },
  { id: 'petzl', name: 'Petzl', category: 'lighting', type: 'Brand', url: 'https://www.petzl.com/US/en', desc: 'Headlamps.', offer: BRAND, program: 'petzl' },
  { id: 'black-diamond', name: 'Black Diamond', category: 'lighting', type: 'Brand', url: 'https://www.blackdiamondequipment.com/', desc: 'Headlamps and lanterns.', offer: BRAND, program: 'black-diamond' },

  // ---------------- Comms & radios ----------------
  { id: 'rokland', name: 'Rokland', category: 'comms', type: 'Retailer', url: 'https://store.rokland.com/', desc: 'Antennas, Meshtastic and LoRa gear, and long-range Wi-Fi adapters from a U.S. shop.', offer: 'Retailer site', program: 'rokland' },
  { id: 'midland', name: 'Midland Radio', category: 'comms', type: 'Brand', url: 'https://midlandusa.com/', desc: 'Weather alert radios and two-way radios.', offer: BRAND, program: 'midland' },
  { id: 'eton', name: 'Eton', category: 'comms', type: 'Brand', url: 'https://etoncorp.com/', desc: 'Hand-crank and solar emergency radios.', offer: BRAND, program: 'eton' },
  { id: 'garmin', name: 'Garmin inReach', category: 'comms', type: 'Brand', url: 'https://www.garmin.com/en-US/c/outdoor-recreation/satellite-communicators/', desc: 'Satellite communicators. A subscription plan is needed for satellite messaging; check the maker\u2019s plan terms.', offer: BRAND, program: 'garmin' },
  { id: 'garmin-inreach-messenger', name: 'Garmin inReach Messenger', category: 'comms', type: 'Product', url: 'https://www.garmin.com/en-US/p/793265/', desc: 'A compact satellite communicator for two-way messaging and SOS when you are outside cell coverage. A satellite subscription is required; check Garmin\u2019s plan terms.', offer: BRAND, program: 'garmin', tech: 'satcom' },
  { id: 'zoleo-satellite-communicator', name: 'ZOLEO Satellite Communicator', category: 'comms', type: 'Product', url: 'https://www.zoleo.com/en-us/product/zoleo-global-satellite-communicator', desc: 'A satellite communicator for two-way messaging, check-ins, and SOS beyond cell coverage, via the Iridium network. An active subscription is required, and the device needs a clear view of the sky.', offer: BRAND, program: 'zoleo', tech: 'satcom' },
  { id: 'iridium-go-exec', name: 'Iridium GO! exec', category: 'comms', type: 'Product', url: 'https://www.iridium.com/products/iridium-go-exec-portable-wireless-access-device', desc: 'A portable, battery-powered satellite Wi-Fi access device from Iridium. A satellite service plan is required.', offer: BRAND, program: 'iridium', tech: 'satcom' },
  { id: 'bluecosmo', name: 'BlueCosmo (ZOLEO)', category: 'comms', type: 'Retailer', url: 'https://www.bluecosmo.com/', desc: 'Satellite messenger devices and service plans. Satellite service is a paid plan.', offer: 'Retailer site', program: 'bluecosmo' },
  { id: 'acurite', name: 'AcuRite', category: 'comms', type: 'Brand', url: 'https://www.acurite.com/', desc: 'Home weather stations and thermometers.', offer: BRAND, program: 'acurite' },
  { id: 'nws', name: 'National Weather Service', category: 'comms', type: 'Free resource', url: 'https://www.weather.gov/', desc: 'Official forecasts, watches and warnings.', offer: GOV },
  { id: 'nwr', name: 'NOAA Weather Radio', category: 'comms', type: 'Free resource', url: 'https://www.weather.gov/nwr/', desc: 'National Weather Service information on all-hazards weather radio.', offer: GOV },
  { id: 'fema', name: 'FEMA', category: 'comms', type: 'Free resource', url: 'https://www.fema.gov/', desc: 'Federal disaster information, assistance and preparedness.', offer: GOV },
  { id: 'fema-app', name: 'FEMA Mobile App', category: 'comms', type: 'Free resource', url: 'https://www.fema.gov/about/news-multimedia/mobile-products', desc: 'FEMA\u2019s official mobile app and alert resources.', offer: GOV },
  { id: 'ready-gov', name: 'Ready.gov', category: 'comms', type: 'Free resource', url: 'https://www.ready.gov/', desc: 'Official preparedness hub for hazards, plans and kits.', offer: GOV },
  { id: 'ready-alerts', name: 'Ready.gov: Alerts and Warnings', category: 'comms', type: 'Free resource', url: 'https://www.ready.gov/alerts', desc: 'How emergency alerts reach you and how to sign up.', offer: GOV },
  { id: 'mema', name: 'MEMA (Mississippi Emergency Management Agency)', category: 'comms', type: 'Free resource', url: 'https://www.msema.org/', desc: 'Official Mississippi emergency management information.', offer: GOV },

  // ---------------- Home protection & warranties ----------------
  { id: 'choice-home-warranty', name: 'Choice Home Warranty', category: 'home-protection', type: 'Service', url: 'https://www.choicehomewarranty.com/', desc: 'Sells home warranty plans for major systems and appliances. A warranty is a paid plan; check the price and coverage terms before you sign up.', offer: 'Paid plan: check price and terms', program: 'choice-home-warranty' },
  { id: 'american-home-shield', name: 'American Home Shield', category: 'home-protection', type: 'Service', url: 'https://www.ahs.com/', desc: 'Sells home warranty plans. A warranty is a paid plan; check the price and coverage terms.', offer: 'Paid plan: check price and terms', program: 'american-home-shield' },
  { id: 'kidde', name: 'Kidde', category: 'home-protection', type: 'Brand', url: 'https://www.kidde.com/', desc: 'Smoke, carbon monoxide and fire extinguisher products.', offer: BRAND, program: 'kidde' },
  { id: 'ring', name: 'Ring', category: 'home-protection', type: 'Brand', url: 'https://ring.com/', desc: 'Doorbells, cameras and home security devices. Some features need a paid plan.', offer: BRAND, program: 'ring' },
  { id: 'flo-smart-water-monitor', name: 'Flo by Moen Smart Water Monitor and Shutoff', category: 'home-protection', type: 'Product', url: 'https://www.moen.com/products/900-001', desc: 'An in-line device that monitors household water flow, sends leak alerts, and can automatically shut off the supply, per Moen.', offer: BRAND, program: 'moen', tech: 'smart-sensors' },
  { id: 'yolink-water-leak-sensor-5', name: 'YoLink Water Leak Sensor 5', category: 'home-protection', type: 'Product', url: 'https://shop.yosmart.com/products/ys7986', desc: 'A water leak sensor from YoLink that can send app alerts. Automatic shutoff needs a compatible valve sold separately.', offer: BRAND, program: 'yolink', tech: 'smart-sensors' },
  { id: 'ring-flood-freeze-sensor', name: 'Ring Flood & Freeze Sensor', category: 'home-protection', type: 'Product', url: 'https://ring.com/products/flood-and-freeze-sensor', desc: 'A Ring sensor for standing water and freezing temperatures, with alerts on your phone.', offer: BRAND, program: 'ring', tech: 'smart-sensors' },
  { id: 'kidde-smart-combo-smoke-co', name: 'Kidde Smart Combo Smoke + CO Alarm', category: 'home-protection', type: 'Product', url: 'https://www.kidde.com/products/smart/smart-combo-smoke-co-alarm-hardwired-aa-backup-battery', desc: 'A hardwired Kidde smoke and carbon monoxide alarm with AA backup batteries, Wi-Fi setup, and notifications in the Kidde app, per Kidde. Follow the manufacturer\u2019s placement instructions and local code.', offer: BRAND, program: 'kidde', tech: 'smart-sensors' },
  { id: 'cove', name: 'Cove Smart Home Security', category: 'home-protection', type: 'Service', url: 'https://www.covesmart.com/', desc: 'Home security systems with monitoring plans.', offer: 'Paid monitoring plans', program: 'cove' },
  { id: 'angi', name: 'Angi', category: 'home-protection', type: 'Service', url: 'https://www.angi.com/', desc: 'Find local contractors for repairs.', offer: QUOTE, program: 'angi' },
  { id: 'modernize', name: 'Modernize', category: 'home-protection', type: 'Service', url: 'https://modernize.com/', desc: 'Matches homeowners with local home-improvement contractors.', offer: QUOTE, program: 'modernize' },
  { id: 'networx', name: 'Networx', category: 'home-protection', type: 'Service', url: 'https://www.networx.com/', desc: 'Connects homeowners with local contractors.', offer: QUOTE, program: 'networx' },
  { id: 'leaffilter', name: 'LeafFilter', category: 'home-protection', type: 'Service', url: 'https://www.leaffilter.com/', desc: 'Gutter protection installation.', offer: 'Paid installation service', program: 'leaffilter' },
  { id: 'ready-home-fires', name: 'Ready.gov: Home Fires', category: 'home-protection', type: 'Free resource', url: 'https://www.ready.gov/home-fires', desc: 'Official home fire safety and smoke alarm guidance.', offer: GOV },

  // ---------------- Insurance ----------------
  { id: 'liberty-mutual', name: 'Liberty Mutual', category: 'insurance', type: 'Service', url: 'https://www.libertymutual.com/', desc: 'Home, auto and renters insurance. You can start a quote online; coverage is a paid policy.', offer: 'Insurance quote; policy is paid', program: 'liberty-mutual' },
  { id: 'hiscox', name: 'Hiscox Small Business Insurance', category: 'insurance', type: 'Service', url: 'https://www.hiscox.com/small-business-insurance', desc: 'Small-business insurance. You can start a quote online; coverage is a paid policy.', offer: 'Insurance quote; policy is paid', program: 'hiscox' },
  { id: 'axa-travel', name: 'AXA Travel Insurance', category: 'insurance', type: 'Service', url: 'https://www.axatravelinsurance.com/', desc: 'Travel insurance plans. Plans are paid; compare coverage terms.', offer: 'Paid plans', program: 'axa-insurance-usa' },
  { id: 'floodsmart', name: 'FloodSmart (NFIP)', category: 'insurance', type: 'Free resource', url: 'https://www.floodsmart.gov/', desc: 'Official National Flood Insurance Program information. Home policies usually do not cover flooding.', offer: GOV },
  { id: 'naic', name: 'NAIC: Consumer Insurance Information', category: 'insurance', type: 'Free resource', url: 'https://content.naic.org/consumer', desc: 'Consumer guides from the National Association of Insurance Commissioners.', offer: GOV },
  { id: 'mid', name: 'Mississippi Insurance Department', category: 'insurance', type: 'Free resource', url: 'https://www.mid.ms.gov/', desc: 'State insurance regulator with consumer help and complaint resources.', offer: GOV },
  { id: 'ready-floods', name: 'Ready.gov: Floods', category: 'insurance', type: 'Free resource', url: 'https://www.ready.gov/floods', desc: 'Official flood preparedness guidance.', offer: GOV },

  // ---------------- Digital safety ----------------
  { id: 'nordpass', name: 'NordPass', category: 'digital-safety', type: 'Service', url: 'https://nordpass.com/', desc: 'Password manager. Free and paid tiers may exist; check the provider\u2019s current plans.', offer: 'Password manager (see provider plans)', program: 'nordpass' },
  { id: 'nordvpn', name: 'NordVPN', category: 'digital-safety', type: 'Service', url: 'https://nordvpn.com/', desc: 'VPN service sold as a paid subscription.', offer: PAID_SUB, program: 'nordvpn' },
  { id: 'surfshark', name: 'Surfshark', category: 'digital-safety', type: 'Service', url: 'https://surfshark.com/', desc: 'VPN service sold as a paid subscription.', offer: PAID_SUB, program: 'surfshark' },
  { id: 'expressvpn', name: 'ExpressVPN', category: 'digital-safety', type: 'Service', url: 'https://www.expressvpn.com/', desc: 'VPN service sold as a paid subscription.', offer: PAID_SUB, program: 'expressvpn' },
  { id: 'cyberghost', name: 'CyberGhost', category: 'digital-safety', type: 'Service', url: 'https://www.cyberghostvpn.com/', desc: 'VPN service sold as a paid subscription.', offer: PAID_SUB, program: 'cyberghost' },
  { id: 'pia', name: 'Private Internet Access', category: 'digital-safety', type: 'Service', url: 'https://www.privateinternetaccess.com/', desc: 'VPN service sold as a paid subscription.', offer: PAID_SUB, program: 'private-internet-access' },
  { id: 'proton', name: 'Proton', category: 'digital-safety', type: 'Service', url: 'https://proton.me/', desc: 'Privacy-focused email, VPN, drive and password tools. Free and paid tiers may exist; check current plans.', offer: 'See provider plans', program: 'proton' },
  { id: 'roboform', name: 'RoboForm', category: 'digital-safety', type: 'Service', url: 'https://www.roboform.com/', desc: 'Password manager.', offer: 'See provider plans', program: 'roboform' },
  { id: '1password', name: '1Password', category: 'digital-safety', type: 'Service', url: 'https://1password.com/', desc: 'Password manager sold as a paid subscription.', offer: PAID_SUB, program: '1password' },
  { id: 'deleteme', name: 'DeleteMe', category: 'digital-safety', type: 'Service', url: 'https://joindeleteme.com/', desc: 'Personal data-removal service sold as a paid subscription.', offer: PAID_SUB, program: 'deleteme' },
  { id: 'incogni', name: 'Incogni', category: 'digital-safety', type: 'Service', url: 'https://incogni.com/', desc: 'Personal data-removal service sold as a paid subscription.', offer: PAID_SUB, program: 'incogni' },
  { id: 'monarch', name: 'Monarch', category: 'digital-safety', type: 'Service', url: 'https://www.monarchmoney.com/', desc: 'Personal finance and budgeting app; useful for tracking an emergency fund.', offer: 'See provider plans', program: 'monarch' },
  { id: 'cisa-sow', name: 'CISA: Secure Our World', category: 'digital-safety', type: 'Free resource', url: 'https://www.cisa.gov/secure-our-world/secure-yourself-your-family', desc: 'Official basic cybersecurity tips: passwords, updates, phishing, MFA.', offer: GOV },
  { id: 'identitytheft', name: 'IdentityTheft.gov', category: 'digital-safety', type: 'Free resource', url: 'https://www.identitytheft.gov/', desc: 'FTC\u2019s official site to report identity theft and get a recovery plan.', offer: GOV },

  // ---------------- Warmth, vehicle, tools & retailers ----------------
  { id: 'coleman', name: 'Coleman', category: 'more', type: 'Brand', url: 'https://www.coleman.com/', desc: 'Camping stoves, coolers and outdoor gear. Use fuel-burning stoves outdoors only.', offer: BRAND, program: 'coleman' },
  { id: 'yeti', name: 'YETI', category: 'more', type: 'Brand', url: 'https://www.yeti.com/', desc: 'Coolers and insulated drinkware.', offer: BRAND, program: 'yeti' },
  { id: 'carhartt', name: 'Carhartt', category: 'more', type: 'Brand', url: 'https://www.carhartt.com/', desc: 'Workwear and cold-weather clothing.', offer: BRAND, program: 'carhartt' },
  { id: 'hunter-boots', name: 'Hunter Boots', category: 'more', type: 'Brand', url: 'https://www.hunterboots.com/us/en_us/', desc: 'Rain and wet-weather boots.', offer: BRAND, program: 'hunter-boots' },
  { id: 'magid', name: 'Magid Glove & Safety', category: 'more', type: 'Brand', url: 'https://www.magidglove.com/', desc: 'Work gloves and safety gear.', offer: BRAND, program: 'magid' },
  { id: 'mro-supreme', name: 'MRO Supreme', category: 'more', type: 'Retailer', url: 'https://www.mrosupreme.com/', desc: 'Maintenance, repair and operations supplies and tools.', offer: 'Retailer site', program: 'mro-supreme' },
  { id: 'bass-pro', name: 'Bass Pro Shops', category: 'more', type: 'Retailer', url: 'https://www.basspro.com/c/camping', desc: 'Outdoor retailer with camping, cooking, lighting, and weather gear.', offer: 'Retailer site', program: 'bass-pro' },
  { id: 'cabelas', name: "Cabela's", category: 'more', type: 'Retailer', url: 'https://www.cabelas.com/c/camping', desc: 'Outdoor retailer with camping, cooking, lighting, and weather gear.', offer: 'Retailer site', program: 'cabelas' },
  { id: 'academy', name: 'Academy Sports + Outdoors', category: 'more', type: 'Retailer', url: 'https://www.academy.com/', desc: 'Outdoor retailer with camping, cooking, lighting, and weather gear, plus games you can use when the power is out.', offer: 'Retailer site', program: 'academy', alsoIn: ['fun', 'outdoor'] },
  { id: 'sportsmans', name: "Sportsman's Warehouse", category: 'more', type: 'Retailer', url: 'https://www.sportsmans.com/camping-gear-supplies/c/cat100829', desc: 'Outdoor retailer with camping, cooking, lighting, and emergency gear.', offer: 'Retailer site', program: 'sportsmans' },
  { id: 'sportsmans-guide', name: "Sportsman's Guide", category: 'more', type: 'Retailer', url: 'https://www.sportsmansguide.com/department/camping?d=117', desc: 'Catalog retailer with camping, cooking, lighting, and outdoor gear, including items useful on an overland trip.', offer: 'Retailer site', program: 'sportsmans-guide', alsoIn: ['fun', 'outdoor', 'vehicles'] },
  { id: 'dicks', name: "DICK'S Sporting Goods", category: 'more', type: 'Retailer', url: 'https://www.dickssportinggoods.com/c/camping-hiking-gear', desc: 'Retailer with camping, cooking, lighting, and outdoor gear.', offer: 'Retailer site', program: 'dicks' },
  { id: 'walmart', name: 'Walmart', category: 'more', type: 'Retailer', url: 'https://www.walmart.com/', desc: 'General retailer.', offer: 'Retailer site', program: 'walmart', alsoIn: ['fun'] },
  { id: 'home-depot', name: 'The Home Depot', category: 'more', type: 'Retailer', url: 'https://www.homedepot.com/', desc: 'Home improvement retailer.', offer: 'Retailer site', program: 'home-depot' },
  { id: 'ace-hardware', name: 'Ace Hardware', category: 'more', type: 'Retailer', url: 'https://www.acehardware.com/', desc: 'Hardware retailer.', offer: 'Retailer site', program: 'ace-hardware' },
  { id: 'amazon', name: 'Amazon', category: 'more', type: 'Retailer', url: 'https://www.amazon.com/', desc: 'General retailer.', offer: 'Retailer site', program: 'amazon' },

  // ---------------- Offline entertainment ----------------
  { id: 'audible', name: 'Audible', category: 'offline-entertainment', type: 'Service', url: 'https://www.audible.com/', desc: 'A paid audiobook and podcast service from Amazon. You can download titles to listen later, including when you do not have a signal, as long as your device still has battery.', offer: PAID_SUB, program: 'amazon', alsoIn: ['audio'] },
  { id: 'amazon-music', name: 'Amazon Music Unlimited', category: 'offline-entertainment', type: 'Service', url: 'https://www.amazon.com/music/unlimited', desc: 'A paid music streaming plan from Amazon. Amazon says you can download songs and albums to play offline. Download the music while you still have a connection, and keep your device charged.', offer: PAID_SUB, program: 'amazon', alsoIn: ['audio'] },
  { id: 'apple-music', name: 'Apple Music', category: 'offline-entertainment', type: 'Service', url: 'https://www.apple.com/apple-music/', desc: 'A paid music streaming plan from Apple. Apple says you can download music and playlists to play offline on a compatible device. Download the music while you still have a connection, and keep your device charged.', offer: PAID_SUB, program: 'apple-services', alsoIn: ['audio'] },
  { id: 'jbl-flip-7', name: 'JBL Flip 7', category: 'offline-entertainment', type: 'Product', url: 'https://www.jbl.com/FLIP-7.html', desc: 'A portable Bluetooth speaker from JBL with a rechargeable battery. JBL describes the Flip 7 as waterproof and drop-proof. Charge it while you have power if you want to use it during an outage.', offer: BRAND, program: 'jbl', alsoIn: ['audio'] },
  { id: 'sonos-roam-2', name: 'Sonos Roam 2', category: 'offline-entertainment', type: 'Product', url: 'https://www.sonos.com/en-us/shop/roam-2', desc: 'A portable Bluetooth speaker from Sonos with a rechargeable battery. Sonos describes Roam 2 as waterproof. It can also connect to Wi-Fi at home. Charge it while you have power if you want to use it during an outage.', offer: BRAND, program: 'sonos', alsoIn: ['audio'] },
  { id: 'skullcandy-session-360', name: 'Skullcandy Session 360', category: 'offline-entertainment', type: 'Product', url: 'https://www.skullcandy.com/products/session-360', desc: 'A portable Bluetooth speaker from Skullcandy with a rechargeable battery. Skullcandy describes it as a rugged, waterproof speaker. Charge it while you have power if you want to use it during an outage.', offer: BRAND, program: 'skullcandy', alsoIn: ['audio'] },
  { id: 'tcgplayer', name: 'TCGplayer', category: 'offline-entertainment', type: 'Retailer', url: 'https://www.tcgplayer.com/', desc: 'A marketplace for trading card games such as Pokémon and Magic: The Gathering. Cards and decks are physical, so they do not need power or a signal once you have them.', offer: MARKET, program: 'tcgplayer', alsoIn: ['fun'] },
  { id: 'pokemon-tcg', name: 'Pokémon Trading Card Game', category: 'offline-entertainment', type: 'Brand', url: 'https://www.pokemon.com/us/pokemon-tcg', desc: 'The official Pokémon Trading Card Game site, with current game information and official product news. The cards themselves are a physical game that needs no power.', offer: BRAND, program: 'pokemon-tcg', alsoIn: ['fun'] },
  { id: 'magic-the-gathering', name: 'Magic: The Gathering', category: 'offline-entertainment', type: 'Brand', url: 'https://magic.wizards.com/en/products', desc: 'The official Magic: The Gathering products site from Wizards of the Coast. Magic is a physical card game that needs no power once you have a deck.', offer: BRAND, program: 'wizards-mtg', alsoIn: ['fun'] },
  { id: 'dc-shop-books', name: 'DC Shop Books & Comics', category: 'offline-entertainment', type: 'Retailer', url: 'https://shop.dc.com/collections/books', desc: 'The official DC Shop collection of comic books and graphic novels. Printed comics need no power to read.', offer: 'Official shop', program: 'dc-shop', alsoIn: ['fun'] },
  { id: 'amazon-comics', name: 'Amazon Comics & Graphic Novels', category: 'offline-entertainment', type: 'Retailer', url: 'https://www.amazon.com/comics', desc: "Amazon's Comics & Graphic Novels store, including print and some digital titles. Digital comics need a charged device; printed comics do not need power.", offer: 'Retailer site', program: 'amazon', alsoIn: ['fun'] },
  // Amazon satcom and smart-sensor cards (Dec 4, 2026) so they also appear on /gear/tech/.
  { id: 'amz-b0dfhngdgm', name: "Garmin inReach Messenger Plus", category: 'comms', type: 'Product', url: 'https://www.amazon.com/dp/B0DFHNGDGM', desc: "A satellite messenger for two-way texts and SOS when you are outside cell coverage. A Garmin satellite subscription is required; check the current plan terms on the product page.", offer: 'On Amazon', program: 'amazon', tech: 'satcom' },
  { id: 'amz-b0cxkrf6y3', name: "Garmin inReach Mini 2 bundle", category: 'comms', type: 'Product', url: 'https://www.amazon.com/dp/B0CXKRF6Y3', desc: "The inReach Mini 2 satellite communicator sold as a bundle. Two-way messaging and SOS still need an active Garmin satellite subscription; confirm what is in the bundle on the product page.", offer: 'On Amazon', program: 'amazon', tech: 'satcom' },
  { id: 'amz-b0h4s93gd2', name: "ACR Bivy Stick satellite messenger", category: 'comms', type: 'Product', url: 'https://www.amazon.com/dp/B0H4S93GD2', desc: "A compact satellite messenger for two-way texts and SOS beyond cell coverage. An active satellite subscription is required, and the device needs a clear view of the sky.", offer: 'On Amazon', program: 'amazon', tech: 'satcom' },
  { id: 'amz-b0f1dr6wln', name: "ACR Bivy Stick MESH satellite messenger", category: 'comms', type: 'Product', url: 'https://www.amazon.com/dp/B0F1DR6WLN', desc: "An ACR Bivy Stick MESH satellite messenger for two-way texts and SOS. An active subscription is required; confirm mesh features and plan terms on the product page.", offer: 'On Amazon', program: 'amazon', tech: 'satcom' },
  { id: 'amz-b08f998mfh', name: "SPOT Gen4 satellite messenger", category: 'comms', type: 'Product', url: 'https://www.amazon.com/dp/B08F998MFH', desc: "A one-way satellite messenger for check-ins and SOS when you have a clear view of the sky. A SPOT subscription is required; two-way texting is not part of this model.", offer: 'On Amazon', program: 'amazon', tech: 'satcom' },
  { id: 'amz-b07dyc1pgr', name: "SPOT X Bluetooth two-way satellite messenger", category: 'comms', type: 'Product', url: 'https://www.amazon.com/dp/B07DYC1PGR', desc: "A two-way satellite messenger with Bluetooth that can send and receive texts and an SOS. A SPOT subscription is required.", offer: 'On Amazon', program: 'amazon', tech: 'satcom' },
  { id: 'amz-b0bg2ghy67', name: "YoLink water leak sensors, 3-pack with SpeakerHub", category: 'home-protection', type: 'Product', url: 'https://www.amazon.com/dp/B0BG2GHY67', desc: "A three-pack of YoLink leak sensors sold with a SpeakerHub so the sensors can send alerts. Automatic water shutoff needs a compatible valve, sold separately.", offer: 'On Amazon', program: 'amazon', tech: 'smart-sensors' },
  { id: 'amz-b084wyb8pm', name: "YoLink water leak sensors, 4-pack with hub", category: 'home-protection', type: 'Product', url: 'https://www.amazon.com/dp/B084WYB8PM', desc: "A four-pack of YoLink leak sensors sold with a hub for app alerts. Automatic shutoff needs a compatible valve, sold separately.", offer: 'On Amazon', program: 'amazon', tech: 'smart-sensors' },
  { id: 'amz-b0chrdxqbp', name: "YoLink Leak Sensor 4 with 105 dB alarm, 3-pack and hub", category: 'home-protection', type: 'Product', url: 'https://www.amazon.com/dp/B0CHRDXQBP', desc: "A three-pack of YoLink Leak Sensor 4 units, listed with a 105 dB on-device alarm, sold with a hub. Confirm current kit contents on the product page.", offer: 'On Amazon', program: 'amazon', tech: 'smart-sensors' },
  { id: 'amz-b0f2mz49rx', name: "YoLink X3 water shutoff kit", category: 'home-protection', type: 'Product', url: 'https://www.amazon.com/dp/B0F2MZ49RX', desc: "A YoLink X3 kit that combines leak sensing with a shutoff valve. Follow the maker\u2019s install notes; some plumbing setups need a professional.", offer: 'On Amazon', program: 'amazon', tech: 'smart-sensors' },
  { id: 'amz-b0cnt6mgtq', name: "YoLink shutoff X3 with EVO valve operator", category: 'home-protection', type: 'Product', url: 'https://www.amazon.com/dp/B0CNT6MGTQ', desc: "A YoLink X3 shutoff kit sold with the EVO valve operator. Follow the maker\u2019s install notes, and confirm compatibility with your valve on the product page.", offer: 'On Amazon', program: 'amazon', tech: 'smart-sensors' },
  { id: 'amz-b0dqlfc3q6', name: "GoveeLife Leak Detector 1s, 5-pack", category: 'home-protection', type: 'Product', url: 'https://www.amazon.com/dp/B0DQLFC3Q6', desc: "A five-pack of GoveeLife Leak Detector 1s sensors for app alerts when they detect water. A hub or Wi-Fi setup may be required; check the listing.", offer: 'On Amazon', program: 'amazon', tech: 'smart-sensors' },
  { id: 'amz-b0c3b91tjb', name: "GoveeLife Leak Detector 2, 6-pack", category: 'home-protection', type: 'Product', url: 'https://www.amazon.com/dp/B0C3B91TJB', desc: "A six-pack of GoveeLife Leak Detector 2 sensors for water alerts. Confirm whether a hub or app account is required on the product page.", offer: 'On Amazon', program: 'amazon', tech: 'smart-sensors' },
  { id: 'amz-b0fp3mm8w4', name: "Kidde Smart Smoke & CO alarm with Ring, battery (RGCUDR-RW)", category: 'home-protection', type: 'Product', url: 'https://www.amazon.com/dp/B0FP3MM8W4', desc: "A battery-powered Kidde combination smoke and carbon monoxide alarm listed for use with Ring. Follow Kidde\u2019s placement instructions and local code; this does not replace regularly tested alarms required by code.", offer: 'On Amazon', program: 'amazon', tech: 'smart-sensors' },
  { id: 'amz-b0f7n7wgwy', name: "Kidde Smart Smoke & CO alarm with Ring, hardwire (RGCUAR-RW)", category: 'home-protection', type: 'Product', url: 'https://www.amazon.com/dp/B0F7N7WGWY', desc: "A hardwired Kidde combination smoke and carbon monoxide alarm listed for use with Ring. Follow Kidde\u2019s placement instructions and local code, and use a qualified installer if you are not comfortable with household wiring.", offer: 'On Amazon', program: 'amazon', tech: 'smart-sensors' },
  { id: 'amz-b0dy21v8mg', name: "First Alert 10-year smoke & CO alarm (SMCO410)", category: 'home-protection', type: 'Product', url: 'https://www.amazon.com/dp/B0DY21V8MG', desc: "A sealed-battery combination smoke and carbon monoxide alarm from First Alert, listed as a 10-year unit. Follow the maker\u2019s placement instructions and local code.", offer: 'On Amazon', program: 'amazon', tech: 'smart-sensors' },
  { id: 'amz-b00176t9oy', name: 'Midland WR120 NOAA Weather Radio', category: 'comms', type: 'Product', url: 'https://www.amazon.com/dp/B00176T9OY', desc: 'A plug-in weather radio with a battery backup that sounds an alert when a storm warning is issued for your area.', offer: 'On Amazon', program: 'amazon', tech: 'weather-radios' },
  { id: 'amz-b001eug3ii', name: 'Kaito KA500 Emergency Radio', category: 'comms', type: 'Product', url: 'https://www.amazon.com/dp/B001EUG3II', desc: 'A radio with a hand crank, solar panel and USB charger. It picks up AM/FM, shortwave and weather alerts.', offer: 'On Amazon', program: 'amazon', tech: 'weather-radios' },

];

/** Gear listing id -> category. Anything not listed falls into 'more'. */
const itemCategory: Record<string, CategoryId> = {};
const put = (cat: CategoryId, ids: string[]) => ids.forEach((i) => (itemCategory[i] = cat));
put('backup-power', ['champion-4000-dual-fuel-inverter', 'champion-12500-trifuel', 'generac-5200-dual-fuel-inverter', 'reliance-31410crk', 'square-d-homcgk2c', 'generac-homelink-30', 'flame-king-20lb', 'champion-12ft-propane-hose', 'gentent-open-frame', 'bluetti-apex-300-home-integration-kit', 'anker-solix-f3800-10c-backup-kit', 'kidde-plugin-battery-co']);
put('power', ['anker-prime-power-bank-20k-220w', 'nitecore-nb20000-gen3', 'nitecore-summit-10', 'nitecore-sc4', 'anker-solix-c1000x', 'anker-solix-f2000', 'anker-solix-f3800-plus', 'anker-solix-c1000x-gen2', 'anker-solix-c2000-gen2', 'anker-solix-bp2000-gen2', 'anker-solix-c300-dc-60w-kit', 'litime-12v-100ah-group24', 'litime-24v-230ah', 'litime-12v-100ah-trolling', 'litime-diy-solar-generator-kit', 'litime-12v-50ah', 'litime-12v-200ah-bluetooth', 'litime-1000w-12v-inverter', 'litime-2000w-12v-inverter-ats', 'litime-30a-mppt', 'litime-12v-10a-charger', 'litime-12v-40a-dc-dc', 'bluetti-200w-solar-panel', 'bluetti-ac180', 'bluetti-ac70',
  'ecoflow-400w-portable-solar-panel', 'ecoflow-delta-3-plus', 'ecoflow-river-3-plus', 'generac-iq3500', 'goal-zero-nomad-100-plus', 'goal-zero-nomad-50',
  'goal-zero-yeti-1500', 'honda-eu2200i', 'honda-eu3200i', 'jackery-explorer-1000-plus', 'jackery-explorer-300-v2', 'jackery-solarsaga-100-prime',
  'jackery-solarsaga-200', 'renogy-100w-12v-solar-kit',
  'oupes-exodus-350', 'oupes-exodus-700', 'oupes-mega-1', 'oupes-mega-1-lite', 'oupes-mega-2-v2',
  'oupes-exodus-700-100w-solar-kit', 'oupes-mega-1-240w-solar-kit', 'oupes-mega-2-v2-240w-solar-kit',
  'oupes-b2-v2-extra-battery', 'oupes-240w-portable-solar-panel', 'oupes-100w-portable-solar-panel', 'oupes-ups-1200']);
put('water', ['datrex-emergency-water-dx1000w', 'grayl-geopress-24oz', 'grayl-ultrapress-16-9oz', 'katadyn-befree-0-6l', 'lifestraw-family', 'lifestraw-personal',
  'lifestraw-straw-emergency-pack', 'reliance-aqua-tainer', 'reliance-jumbo-tainer-2', 'sawyer-mini-water-filter', 'sawyer-squeeze-water-filter', 'waterbob',
  'ispring-rcc7', 'ispring-rcc7ak', 'ispring-ro500', 'ispring-rcd100', 'ispring-wgb21b', 'ispring-wgb32b', 'ispring-sf2s', 'ispring-df1',
  'epic-pure-xp-pitcher', 'epic-nano-xp-pitcher', 'epic-smart-shield', 'epic-smart-shield-max', 'epic-og-ultimate-travel-bottle']);
put('food', ['augason-farms-30-day-1-person', 'augason-farms-3-month-emergency-food', 'augason-farms-lunch-dinner-variety-pail', 'backpackers-pantry-3-day-meal-kit-meat', 'backpackers-pantry-14-day-emergency-kit-meat', 'mountain-house-classic-bucket', 'mountain-house-beef-stew-pouch', 'mountain-house-breakfast-skillet-pouch', 'mountain-house-macaroni-cheese-2-pack', 'readywise-4-week-food-supply', 'readywise-72-hour-food-kit', 'readywise-1-month-two-bucket-bundle', 'readywise-powdered-eggs-144-servings', 'legacy-120-serving-entree-bucket', 'legacy-60-serving-entree-bucket', 'legacy-premium-240-serving-package', 'survival-frog-beef-canned-meat']);
put('kits', ['redi-the-roadie', 'redi-roadie-plus', 'redi-roadie-pro', 'redi-trauma-pack', 'readywise-5-day-survival-backpack', 'augason-farms-grab-and-go-backpack', 'readywise-72-hour-food-kit', 'my-patriot-supply-72-hour-go-bag', 'backpackers-pantry-3-day-meal-kit-meat', 'backpackers-pantry-14-day-emergency-kit-meat']);
put('first-aid', ['amk-adventure-first-aid-family', 'amk-adventure-first-aid-2-0', 'amk-mountain-series-explorer', 'amk-mountain-series-hiker', 'amk-trauma-pak-quikclot', 'amk-ultralight-watertight-9',
  'amk-blister-medic-kit', 'amk-sports-first-aid-kit', 'amk-trauma-tourniquet', 'amk-dental-medic-kit', 'first-aid-only-50-person-272', 'mymedic-myfak', 'mymedic-bleeding-control-kit', 'mymedic-everyday-carry', 'mymedic-cat-tourniquet-gen-7', 'philips-heartstart-onsite', 'sam-splint', 'sam-chest-seals', 'leatherman-raptor-rescue']);
put('lighting', ['biolite-alpenglow-500', 'black-diamond-spot-400', 'eton-blackout-buddy-h2o', 'fenix-hm65r-v2', 'goal-zero-lighthouse-600', 'petzl-actik-core', 'nitecore-edc29', 'nitecore-edc37', 'nitecore-hc65-uhe', 'nitecore-edc25', 'nitecore-nu33', 'nitecore-lr70', 'wuben-a1', 'wuben-lightok-x1', 'wuben-a22', 'wuben-h1', 'wuben-e7', 'wuben-lightok-x2', 'wuben-c2', 'wuben-c3', 'wuben-e12r', 'wuben-f5', 'wuben-g5', 'wuben-x1-pro', 'wuben-x2-pro', 'wuben-h4', 'wuben-lightok-x0']);
put('comms', ['rokland-meshtac-gooseneck', 'rokland-meshtac-whip', 'rokland-8dbi-omni-915', 'rokland-3dbi-fiberglass', 'rokland-wide-spectrum-antenna', 'alfa-aoa-915-10acm', 'alfa-awus036axml', 'alfa-tube-uac2', 'alfa-aoa-2409n', 'eton-red-cross-frx2', 'eton-elite-executive-radio', 'eton-elite-traveler-radio', 'eton-elite-field-radio', 'eton-red-cross-journey-radio', 'garmin-inreach-mini-2', 'midland-er310-crank-radio', 'midland-wr400', 'midland-t71vp3-xtalker', 'midland-gxt1000x3vp4', 'midland-gxt67-pro', 'midland-mxt115p', 'midland-cliptalk', 'midland-er310pro', 'cobra-75-allroad', 'cobra-29lx', 'cobra-29ltd', 'cobra-25ltd']);
put('offline-entertainment', ['colabox-l2-plus', 'colastick-v1-plus', 'traxxas-trx4-ford-bronco', 'traxxas-maxx', 'traxxas-slash-2wd-xl5', 'traxxas-x-maxx', 'traxxas-rustler-2wd-brushless', 'traxxas-2s-lipo-completer', 'traxxas-trx4-land-rover-defender', 'traxxas-slash-4x4-brushless', 'traxxas-stampede-2wd-brushless']);
put('home-protection', ['eton-blackout-buddy-co', 'kidde-kn-cob-lp2', 'kidde-pro-210']);
put('more', ['tidewe-inferno-heated-jacket', 'tidewe-silentrace-heated-jacket', 'tidewe-thermcore-heated-vest', 'tidewe-thermshift-heated-vest', 'tidewe-torridseeker-heated-waders', 'tidewe-aquawade-pro-waders', 'bogs-bozeman-ii-tall', 'bogs-bozeman-ii-vibram-arctic-grip', 'bogs-arcata-ii-lace', 'bogs-arcata-ii-plaid', 'bogs-arcata-urban-ii-leather', 'bogs-arcata-ii-dash-kids', 'bogs-snow-shell-cosmic-forest']);

export const categoryForItem = (id: string): CategoryId => itemCategory[id] ?? 'more';

/** Gear listing id -> tech group for /gear/tech/. Listings not listed here stay off that page. */
const itemTech: Record<string, TechGroupId> = {};
const putTech = (group: TechGroupId, ids: string[]) => ids.forEach((i) => (itemTech[i] = group));
putTech('portable-power', [
  'ecoflow-delta-3-plus', 'ecoflow-river-3-plus', 'ecoflow-400w-portable-solar-panel',
  'jackery-explorer-1000-plus', 'bluetti-ac180', 'anker-solix-c1000x', 'anker-solix-c1000x-gen2', 'anker-solix-c2000-gen2', 'anker-solix-c300-dc-60w-kit', 'anker-solix-bp2000-gen2', 'goal-zero-yeti-1500',
  'oupes-exodus-350', 'oupes-exodus-700', 'oupes-mega-1', 'oupes-mega-1-lite', 'oupes-mega-2-v2',
  'oupes-exodus-700-100w-solar-kit', 'oupes-mega-1-240w-solar-kit', 'oupes-mega-2-v2-240w-solar-kit',
  'oupes-b2-v2-extra-battery', 'oupes-240w-portable-solar-panel', 'oupes-100w-portable-solar-panel',
]);
putTech('home-backup', ['anker-solix-f3800-plus', 'anker-solix-f3800-10c-backup-kit', 'bluetti-apex-300-home-integration-kit', 'oupes-guardian-6000-v2', 'oupes-ups-1200', 'anker-solix-f2000']);
putTech('satcom', ['garmin-inreach-mini-2']);
putTech('weather-radios', ['midland-wr400', 'midland-er310-crank-radio', 'eton-red-cross-frx2', 'eton-red-cross-journey-radio', 'midland-er310pro', 'eton-elite-executive-radio', 'eton-elite-field-radio', 'eton-elite-traveler-radio']);
putTech('water-tech', ['grayl-geopress-24oz', 'lifestraw-family', 'sawyer-mini-water-filter', 'katadyn-befree-0-6l',
  'ispring-rcc7', 'ispring-rcc7ak', 'ispring-ro500', 'ispring-rcd100', 'ispring-wgb21b', 'ispring-wgb32b', 'ispring-sf2s', 'ispring-df1',
  'epic-pure-xp-pitcher', 'epic-nano-xp-pitcher', 'epic-smart-shield', 'epic-smart-shield-max', 'epic-og-ultimate-travel-bottle']);

export const techGroupForItem = (id: string): TechGroupId | undefined => itemTech[id];

export type ResolvedEntry = DirEntry & { href: string; affiliate: boolean; programId: string };

/** Resolve the outbound link through the shared helper. Free resources omit `program` and stay plain. */
export function resolveEntry(e: DirEntry): ResolvedEntry {
  const out = resolveOutbound(e.program, e.url, e.id);
  return { ...e, href: out.href, affiliate: out.affiliate, programId: out.programId };
}

/**
 * Dec 9, 2026 fill: paying listings from approved programs (Amazon tag, Awin 3160581, Rokland/GoAffPro, REDI,
 * Nord, Surfshark, Choice Home Warranty) cross-listed into the /gear/ sections that went thin after the unpaid cut.
 * Ids are Full Source Directory catalog ids; the card and its tracked link come from the catalog itself.
 */
export const gearHubExtras: Partial<Record<CategoryId, string[]>> = {
  kits: ['redi-the-roadie', 'redi-roadie-plus', 'redi-roadie-pro', 'redi-trauma-pack', 'amz-b0ghcdvc7q', 'amz-b07xkgwnp8', 'amz-b01hgslb6k', 'amz-b0013axy54'],
  lighting: ['nitecore-edc29', 'nitecore-hc65-uhe', 'nitecore-lr70', 'wuben-x1-pro', 'wuben-h1', 'wuben-f5', 'amz-b079ddc5c6', 'amz-b01iqxdtgy'],
  comms: ['amz-b001eug3ii', 'amz-b00176t9oy', 'amz-b001wmfyh4', 'amz-b019riozvk', 'amz-b0f1dr6wln', 'amz-b08f998mfh', 'rokland-meshtac-gooseneck', 'amz-b000i3f91o'],
  'home-protection': ['choice-home-warranty', 'amz-b0dy21v8mg', 'amz-b0ffvpfmfr', 'amz-b0fp3mm8w4', 'amz-b0c3b91tjb', 'amz-b005p12c5a', 'amz-b01gwf2r70', 'amz-b09x6bt44d'],
  'digital-safety': ['nordvpn', 'nordpass', 'surfshark', 'amz-b073sdlwxd'],
  'offline-entertainment': ['amz-b0cfpjyx7p', 'amz-b0d6wd2qsq', 'amz-b0ctp56c5r', 'amz-b01mtb55wh', 'amz-b07p6mzpk3', 'amz-b0f8pkn4b7', 'amz-b00a2hd40e', 'amz-b08dj7bm11'],
};
