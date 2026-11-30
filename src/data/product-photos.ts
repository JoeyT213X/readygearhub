/**
 * Official product photos from affiliate-network catalogs and product feeds.
 * Files live in /public/directory/photos/{key}-{width}.webp. Widths never exceed
 * the source pixel size (no upscaling). Credits: IMAGE_CREDITS.md.
 */
import { CARD_PHOTOS, CARD_BRAND_REUSE } from './card-photos';

export type ProductPhoto = {
  key: string;
  /** Photorealistic concept image (no official photo was available); the card shows a "Concept image" tag. */
  concept?: boolean;
  /** Full-frame photo (installation, vehicle, scene) shown edge to edge instead of on the tinted stage. */
  scene?: boolean;
  alt: string;
  src: string;
  srcset: string;
  widths: number[];
};

const ENTRIES: Record<string, { alt: string; widths: number[] }> = {
  'anker-solix-ps400': { alt: 'Anker SOLIX PS400 bifacial portable solar panel', widths: [480, 960, 1000] },
  'anker-solix-ps100': { alt: 'Anker SOLIX PS100 bifacial portable solar panel', widths: [480, 960, 1600] },
  'anker-solix-c2000-gen2-400w-kit': { alt: 'Anker SOLIX C2000 Gen 2 portable energy reserve with a 400W solar panel kit', widths: [480, 960, 1600] },
  'anker-solix-f3800-plus': { alt: 'Anker SOLIX F3800 Plus portable energy reserve', widths: [480, 960, 1600] },
  'anker-solix-c1000x': { alt: 'Anker SOLIX C1000 portable energy reserve', widths: [480, 960, 1200] },
  'litime-12v-100ah-group24': { alt: 'LiTime LiHeat 12V 100Ah Group 24 self-heating lithium battery', widths: [480, 960, 1000] },
  'litime-24v-230ah': { alt: 'LiTime LiHeat 24V 230Ah self-heating lithium battery', widths: [480, 960, 1000] },
  'litime-12v-100ah-trolling': { alt: 'LiTime 12V 100Ah TM lithium marine trolling-motor battery', widths: [480, 960, 1000] },
  'litime-diy-solar-generator-kit': { alt: 'LiTime DIY solar generator complete power kit', widths: [480, 960, 1000] },
  'wuben-a1': { alt: 'Wuben A1 portable spotlight, listed as 20,000 lumens', widths: [480, 960, 1600] },
  'wuben-lightok-x1': { alt: 'Wuben Lightok X1 rechargeable flashlight, listed as 12,000 lumens, in black', widths: [480, 960, 1600] },
  'wuben-a22': { alt: 'Wuben A22 rechargeable flashlight, listed as 4,500 lumens', widths: [480, 960, 1000] },
  'wuben-h1': { alt: 'Wuben H1 rechargeable headlamp, listed as 1,200 lumens', widths: [480, 900] },
  'wuben-e7': { alt: 'Wuben E7 rechargeable headlamp, listed as 1,800 lumens, in black', widths: [480, 960, 1000] },
  'wuben-lightok-x2': { alt: 'Wuben Lightok X2 rechargeable flashlight, listed as 2,500 lumens, in white', widths: [480, 960, 1600] },
  'wuben-c2': { alt: 'Wuben C2 rechargeable everyday-carry flashlight, listed as 2,000 lumens', widths: [480, 960, 1600] },
  'anker-solix-c1000x-gen2': { alt: 'Anker SOLIX C1000 Gen 2 portable energy reserve', widths: [480, 960, 1600] },
  'anker-solix-c2000-gen2': { alt: 'Anker SOLIX C2000 Gen 2 portable energy reserve', widths: [480, 960, 1600] },
  'anker-solix-ps200': { alt: 'Anker SOLIX PS200 bifacial portable solar panel', widths: [480, 960, 1600, 2000] },
  'anker-solix-bp3800': { alt: 'Anker SOLIX BP3800 expansion battery, listed as 3,840Wh, for the F3800 series', widths: [480, 960, 1600, 2000] },
  'anker-solix-bp2000-gen2': { alt: 'Anker SOLIX BP2000 expansion battery (Gen 2), for the C2000 Gen 2', widths: [480, 960, 1600, 2000] },
  'anker-solix-c300x': { alt: 'Anker SOLIX C300X portable energy reserve, listed as 288Wh and 300W', widths: [480, 960, 1600, 2000] },
  'anker-solix-c800x-100w-kit': { alt: 'Anker SOLIX C800X portable energy reserve with a 100W solar panel kit', widths: [480, 960, 1600, 2000] },
  'anker-solix-c300-dc-60w-kit': { alt: 'Anker SOLIX C300 DC solar generator with a 60W solar panel', widths: [480, 960, 1600, 2000] },
  'litime-12v-50ah': { alt: 'LiTime 12V 50Ah lithium battery', widths: [480, 960, 1600] },
  'litime-12v-200ah-bluetooth': { alt: 'LiTime 12V 200Ah Bluetooth lithium battery', widths: [480, 960, 1000] },
  'litime-1000w-12v-inverter': { alt: 'LiTime 1000W 12V pure sine wave inverter', widths: [480, 960, 1000] },
  'litime-2000w-12v-inverter-ats': { alt: 'LiTime 2000W 12V pure sine wave inverter with an automatic transfer switch', widths: [480, 960, 1000] },
  'litime-30a-mppt': { alt: 'LiTime 30A MPPT solar charge controller', widths: [480, 960, 1000] },
  'litime-12v-10a-charger': { alt: 'LiTime 12V 10A LiFePO4 battery charger', widths: [480, 960, 1600] },
  'litime-12v-40a-dc-dc': { alt: 'LiTime 12V 40A DC-to-DC battery charger', widths: [480, 960, 1000] },
  'wuben-c3': { alt: 'Wuben C3 rechargeable flashlight, listed as 1,200 lumens, in black', widths: [480, 960, 1600] },
  'wuben-e12r': { alt: 'Wuben E12R rechargeable power-bank flashlight, listed as 1,200 lumens, in black', widths: [480, 900] },
  'wuben-f5': { alt: 'Wuben F5 rechargeable camping and tent light, in gray', widths: [480, 960, 1600] },
  'wuben-g5': { alt: 'Wuben G5 rechargeable keychain flashlight, listed as 400 lumens, in black', widths: [480, 960, 1600] },
  'wuben-x1-pro': { alt: 'Wuben X1 Pro rechargeable flashlight, listed as 12,300 lumens, in white', widths: [480, 960, 1600] },
  'wuben-x2-pro': { alt: 'Wuben X2 Pro+ rechargeable magnetic flashlight, listed as 1,500 lumens, in black', widths: [480, 960, 1600] },
  'wuben-h4': { alt: 'Wuben H4 rechargeable headlamp, in black', widths: [480, 960, 1600] },
  'wuben-lightok-x0': { alt: 'Wuben Lightok X0 rechargeable pocket flashlight, listed as 1,100 lumens, in black', widths: [480, 900] },
  'ispring-rcc7': { alt: 'iSpring RCC7 5-stage under-sink reverse osmosis system with a brushed nickel faucet and storage tank', widths: [480, 960, 1500] },
  'ispring-rcc7ak': { alt: 'iSpring RCC7AK alkaline 6-stage under-sink reverse osmosis system with a remineralization stage and storage tank', widths: [480, 960, 1500] },
  'ispring-ro500': { alt: 'iSpring RO500-BN tankless reverse osmosis system with a brushed nickel faucet', widths: [480, 960, 1600] },
  'ispring-rcd100': { alt: 'iSpring RCD100 5-stage countertop reverse osmosis water dispenser', widths: [480, 960, 1500] },
  'ispring-wgb21b': { alt: 'iSpring WGB21B 2-stage whole-house water filter with sediment and carbon-block cartridges', widths: [480, 960, 1356] },
  'ispring-wgb32b': { alt: 'iSpring WGB32B 3-stage whole-house water filter with 20-inch sediment and carbon-block cartridges', widths: [480, 960, 1500] },
  'ispring-sf2s': { alt: 'iSpring SF2S 33-stage shower filter with a replaceable cartridge', widths: [480, 960, 1493] },
  'ispring-df1': { alt: 'iSpring DF1 chrome faucet-mount drinking-water filter', widths: [480, 960, 1500] },
  'bluetti-ac180': { alt: 'BLUETTI AC180 portable energy reserve, listed as 1,152Wh and 1,800W', widths: [480, 960, 1200] },
  'redi-the-roadie': { alt: 'REDI The Roadie car emergency kit', widths: [480, 960, 1600, 3000] },
  'redi-roadie-plus': { alt: 'REDI The Roadie PLUS car emergency kit', widths: [480, 960, 1200] },
  'redi-roadie-pro': { alt: 'REDI The Roadie PRO hard-case roadside emergency kit', widths: [480, 960, 1600, 3000] },
  'redi-trauma-pack': { alt: 'REDI The Trauma Pack first-aid kit', widths: [480, 960, 1500] },
  'berkey-big-berkey': { alt: 'Big Berkey gravity-fed water filter', widths: [390] },
  'berkey-travel-berkey': { alt: 'Travel Berkey gravity-fed water filter', widths: [390] },
  'aquatru-carafe': { alt: 'AquaTru Carafe countertop reverse osmosis system', widths: [480, 960, 1600, 2000] },
  'clearly-filtered-pitcher': { alt: 'Clearly Filtered Water Pitcher', widths: [480, 960, 1200] },
  'jackery-explorer-2000-v2': { alt: 'Jackery Explorer 2000 v2 portable energy reserve', widths: [480, 960, 1600] },
  'ecoflow-delta-2-max': { alt: 'EcoFlow DELTA 2 Max portable energy reserve', widths: [480, 960, 1500] },
  'goal-zero-yeti-500': { alt: 'Goal Zero Yeti 500 portable energy reserve', widths: [480, 960, 1600, 2100] },
  'goal-zero-yeti-700': { alt: 'Goal Zero Yeti 700 portable energy reserve', widths: [480, 960, 1600, 2100] },
  'instant-pot-duo-6qt': { alt: 'Instant Pot Duo 6QT Multi-Use Pressure Cooker', widths: [480, 766] },
  'instant-pot-vortex-plus-6qt': { alt: 'Instant Pot Vortex Plus 6QT ClearCook Air Fryer', widths: [480, 798] },
  'instant-pot-duo-plus-6qt': { alt: 'Instant Pot Duo Plus 6QT Multi-Use Pressure Cooker', widths: [480, 960, 1600, 1982] },
  'owala-freesip-24': { alt: 'Owala FreeSip 24 oz water bottle', widths: [480, 960, 1080] },
  'hydro-flask-32-wide': { alt: 'Hydro Flask 32 oz Wide Mouth water bottle', widths: [480, 960, 1200] },
  'hydro-flask-40-wide': { alt: 'Hydro Flask 40 oz Wide Mouth water bottle', widths: [480, 960, 1200] },
  'yeti-rambler-16-travel': { alt: 'YETI Rambler 16 oz Travel Bottle in Riverhead Green', widths: [480, 960, 1200] },
  'peak-refuel-homestyle-chicken-rice': { alt: 'Peak Refuel Homestyle Chicken & Rice freeze-dried meal pouch', widths: [480, 960, 1000] },
  'peak-refuel-biscuits-sausage-gravy': { alt: 'Peak Refuel Biscuits & Sausage Gravy freeze-dried meal pouch', widths: [480, 960, 1000] },
  'peak-refuel-entree-essentials-bucket-2': { alt: 'Peak Refuel Entree Essentials Bucket 2.0', widths: [480, 960, 1600, 1950] },
  'mountain-house-best-sellers-kit': { alt: 'Mountain House Best Sellers Kit', widths: [480, 960, 1600, 2048] },
  'sony-wh-1000xm6': { alt: 'Sony WH-1000XM6 wireless headphones in black', widths: [480, 960, 1200] },
  'apple-airpods-pro-3': { alt: 'Apple AirPods Pro 3', widths: [480, 960, 1200] },
  'apple-airpods-5': { alt: 'Apple AirPods 5', widths: [480, 960, 1200] },
  'apple-airpods-max-2': { alt: 'Apple AirPods Max 2', widths: [480, 960, 1200] },
  '1password-password-manager': { alt: '1Password', widths: [480, 960, 1200] },
  'apple-airtag': { alt: 'Apple AirTag', widths: [480, 960, 1200] },
  'milwaukee-2904-20': { alt: 'Milwaukee M18 FUEL 1/2-inch Hammer Drill/Driver 2904-20', widths: [480, 960, 1600, 4000] },
  'milwaukee-2853-20': { alt: 'Milwaukee M18 FUEL 1/4-inch Hex Impact Driver 2853-20', widths: [480, 960, 1600, 2000] },
  'milwaukee-2960-20': { alt: 'Milwaukee M18 FUEL 3/8-inch Mid-Torque Impact Wrench 2960-20', widths: [480, 960, 1600, 2000] },
  'noco-gb70': { alt: 'NOCO Boost HD GB70 jump starter', widths: [480, 960, 1600, 5000] },
  'noco-boost-air': { alt: 'NOCO Boost Air jump starter and air compressor', widths: [480, 960, 1200] },
  'garmin-dash-cam-mini-3': { alt: 'Garmin Dash Cam Mini 3', widths: [480, 600] },
  'noco-air20': { alt: 'NOCO AIR20 portable air compressor', widths: [480, 960, 1200] },
  'catan-base-game': { alt: 'CATAN base game box', widths: [480, 800] },
  'wingspan-board-game': { alt: 'Wingspan board game box', widths: [480, 960, 1345] },
  'nintendo-switch-2': { alt: 'Nintendo Switch 2', widths: [480, 616] },
  'mario-kart-world': { alt: 'Mario Kart World for Nintendo Switch 2', widths: [480, 960, 1600, 1920] },
  'skydio-x10': { alt: 'Skydio X10', widths: [480, 960, 1600] },
  'rivian-r1s': { alt: 'Rivian R1S', widths: [480, 960, 1600, 3000] },
  'rivian-r1t': { alt: 'Rivian R1T', widths: [480, 960, 1600, 3000] },
  'ring-battery-doorbell-4k-pro': { alt: 'Ring Battery Doorbell 4K Pro', widths: [480, 776] },
  'eufy-solocam-s340': { alt: 'eufy SoloCam S340 outdoor security camera', widths: [480, 960, 1500] },
  'google-nest-cam-indoor-wired-3rd-gen': { alt: 'Google Nest Cam Indoor wired 3rd generation', widths: [430] },
  'reolink-trackmix-wifi': { alt: 'Reolink TrackMix WiFi PTZ security camera', widths: [480, 960, 1340] },
  'harvest-right-countertop-360': { alt: 'Harvest Right Countertop 360 freeze dryer', widths: [480, 960, 1600, 4052] },
  'milwaukee-2719-20': { alt: 'Milwaukee M18 FUEL Hackzall 2719-20', widths: [480, 960, 1600, 4000] },
  'toyota-rav4-2027': { alt: '2027 Toyota RAV4 Hybrid Limited AWD', widths: [480, 960, 1600, 2048] },
  'toyota-tundra-2027': { alt: '2027 Toyota Tundra SR5', widths: [480, 960, 1600, 2048] },
  'tidewe-inferno-heated-jacket': { alt: 'TideWe Inferno heated camo hunting jacket, front and back, with a heat-zone overlay on the official product photo', widths: [480, 800] },
  'tidewe-silentrace-heated-jacket': { alt: 'TideWe SilenTrace two-piece heated hunting jacket set, a camo outer jacket and a tan mid-layer', widths: [480, 800] },
  'tidewe-thermcore-heated-vest': { alt: 'TideWe ThermCore camo heated hunting vest, front and back, with a heat-zone overlay on the official product photo', widths: [480, 960, 1600] },
  'tidewe-thermshift-heated-vest': { alt: 'TideWe ThermShift camo heated vest, front and back, shown with a battery pack and stuff sack in the official product photo', widths: [480, 960, 1200] },
  'tidewe-torridseeker-heated-waders': { alt: 'TideWe TorridSeeker heated chest waders with an insulated rubber bootfoot, shown with a heat-zone overlay on the official product photo', widths: [480, 960, 1600] },
  'tidewe-aquawade-pro-waders': { alt: 'TideWe AquaWade Pro insulated chest waders with a waterproof rubber bootfoot', widths: [480, 800] },
  'epic-pure-xp-pitcher': { alt: 'Epic Pure XP water filter pitcher with a bamboo handle', widths: [480, 960, 1600] },
  'epic-nano-xp-pitcher': { alt: 'Epic Nano XP water filter pitcher with a bamboo handle and a dark reservoir', widths: [480, 960, 1600] },
  'epic-smart-shield': { alt: 'Epic Smart Shield under-sink water filter system with bracket, cartridge, and tubing', widths: [480, 960, 1600] },
  'epic-smart-shield-max': { alt: 'Epic Smart Shield Max under-sink water filter with a replacement cartridge', widths: [480, 960, 1600] },
  'epic-og-ultimate-travel-bottle': { alt: 'Epic OG Ultimate Travel Bottle, a Nalgene bottle shown with a replaceable Epic filter', widths: [480, 600] },
  'hoverair-x1': { alt: 'HOVERAir X1 self-flying camera in black, official product photo', widths: [480, 960, 1600] },
  'hoverair-x1-pro-promax': { alt: 'HOVERAir X1 PROMAX self-flying camera, official product photo', widths: [480, 960, 1600] },
  'hoverair-aqua': { alt: 'HOVERAir AQUA waterproof self-flying camera in orange, official product photo', widths: [480, 960, 1600] },
  'hoverair-x1-smart': { alt: 'HOVERAir X1 Smart self-flying camera, official product photo', widths: [480, 960, 1600, 1800] },
  'ri-fx-navi-embodied-ai-quadruped-robot': { alt: 'FX Navi embodied AI quadruped robot from Faraday Future, official product photo', widths: [480, 960, 1600, 1800] },
  'ri-fx-aegis-quadruped-robot-dog': { alt: 'FX Aegis quadruped robot dog from Faraday Future, official product photo', widths: [480, 960, 1600, 1800] },
  'ri-fx-aegis-ultra': { alt: 'FX Aegis Ultra quadruped robot dog from Faraday Future, official product photo', widths: [480, 960, 1600, 1800] },
  'ri-fx-aegis-ultra-w-wheel-legged-robot-dog': { alt: 'FX Aegis Ultra-W wheel-legged robot dog from Faraday Future, official product photo', widths: [480, 960, 1056] },
  'ri-galileo-c1': { alt: 'Galileo C1 small quadruped robot dog, official product photo', widths: [480, 500] },
  'ri-galileo-c1-w': { alt: 'Galileo C1-W wheeled quadruped robot dog, official product photo', widths: [480, 500] },
  'ri-pudu-d5-quadruped-robot': { alt: 'PUDU D5 quadruped robot dog, official product photo', widths: [480, 800] },
  'ri-pudu-d5-w-wheeled-quadruped-robot': { alt: 'PUDU D5-W wheeled quadruped robot dog, official product photo', widths: [480, 500] },
  'ri-magiclab-magicdog-quadruped-robot': { alt: 'MagicLab MagicDog quadruped robot, official product photo', widths: [480, 960, 1200] },
  'ri-mirrorme-bpx-pro': { alt: 'MirrorMe BPX Pro quadruped robot, official product photo', widths: [480, 960, 1200] },
  'oupes-exodus-350': { alt: 'OUPES Exodus 350 portable energy reserve, listed as 288Wh and 350W', widths: [480, 960, 1600] },
  'oupes-exodus-700': { alt: 'OUPES Exodus 700 portable energy reserve, listed as 576Wh and 700W', widths: [480, 960, 1600] },
  'oupes-mega-1': { alt: 'OUPES Mega 1 portable energy reserve, listed as 1,024Wh and 2,000W', widths: [480, 768] },
  'oupes-mega-1-lite': { alt: 'OUPES Mega 1 Lite portable energy reserve, listed as 1,024Wh and 2,000W', widths: [480, 960, 1200] },
  'oupes-mega-2-v2': { alt: 'OUPES Mega 2 V2 portable energy reserve, listed as 2,048Wh and 2,500W', widths: [480, 960, 1600] },
  'oupes-guardian-6000-v2': { alt: 'OUPES Guardian 6000 V2 home-backup energy reserve', widths: [480, 960, 1200] },
  'oupes-exodus-700-100w-solar-kit': { alt: 'OUPES Exodus 700 energy reserve with a 100W portable solar panel', widths: [480, 960, 1200] },
  'oupes-mega-1-240w-solar-kit': { alt: 'OUPES Mega 1 energy reserve with a 240W portable solar panel', widths: [480, 768] },
  'oupes-mega-2-v2-240w-solar-kit': { alt: 'OUPES Mega 2 V2 energy reserve with a 240W bifacial solar panel', widths: [480, 960, 1200] },
  'oupes-b2-v2-extra-battery': { alt: 'OUPES B2 V2 extra battery for compatible energy reserves', widths: [480, 960, 1600] },
  'oupes-240w-portable-solar-panel': { alt: 'OUPES 240W portable solar panel', widths: [480, 960, 1200] },
  'oupes-100w-portable-solar-panel': { alt: 'OUPES 100W portable solar panel', widths: [480, 960, 1200] },
  'oupes-ups-1200': { alt: 'OUPES UPS 1200 backup battery, listed as 368Wh and 1,200W', widths: [480, 960, 1600] },
};



const BY_ID: Record<string, string> = {
  'anker-solix-ps400': 'anker-solix-ps400',
  'anker-solix-ps100': 'anker-solix-ps100',
  'anker-solix-c2000-gen2-400w-kit': 'anker-solix-c2000-gen2-400w-kit',
  'anker-solix-f3800-plus': 'anker-solix-f3800-plus',
  'anker-solix-c1000x': 'anker-solix-c1000x',
  'litime-12v-100ah-group24': 'litime-12v-100ah-group24',
  'litime-24v-230ah': 'litime-24v-230ah',
  'litime-12v-100ah-trolling': 'litime-12v-100ah-trolling',
  'litime-diy-solar-generator-kit': 'litime-diy-solar-generator-kit',
  'wuben-a1': 'wuben-a1',
  'wuben-lightok-x1': 'wuben-lightok-x1',
  'wuben-a22': 'wuben-a22',
  'wuben-h1': 'wuben-h1',
  'wuben-e7': 'wuben-e7',
  'wuben-lightok-x2': 'wuben-lightok-x2',
  'wuben-c2': 'wuben-c2',
  'anker-solix-c1000x-gen2': 'anker-solix-c1000x-gen2',
  'anker-solix-c2000-gen2': 'anker-solix-c2000-gen2',
  'anker-solix-ps200': 'anker-solix-ps200',
  'anker-solix-bp3800': 'anker-solix-bp3800',
  'anker-solix-bp2000-gen2': 'anker-solix-bp2000-gen2',
  'anker-solix-c300x': 'anker-solix-c300x',
  'anker-solix-c800x-100w-kit': 'anker-solix-c800x-100w-kit',
  'anker-solix-c300-dc-60w-kit': 'anker-solix-c300-dc-60w-kit',
  'litime-12v-50ah': 'litime-12v-50ah',
  'litime-12v-200ah-bluetooth': 'litime-12v-200ah-bluetooth',
  'litime-1000w-12v-inverter': 'litime-1000w-12v-inverter',
  'litime-2000w-12v-inverter-ats': 'litime-2000w-12v-inverter-ats',
  'litime-30a-mppt': 'litime-30a-mppt',
  'litime-12v-10a-charger': 'litime-12v-10a-charger',
  'litime-12v-40a-dc-dc': 'litime-12v-40a-dc-dc',
  'wuben-c3': 'wuben-c3',
  'wuben-e12r': 'wuben-e12r',
  'wuben-f5': 'wuben-f5',
  'wuben-g5': 'wuben-g5',
  'wuben-x1-pro': 'wuben-x1-pro',
  'wuben-x2-pro': 'wuben-x2-pro',
  'wuben-h4': 'wuben-h4',
  'wuben-lightok-x0': 'wuben-lightok-x0',
  'ispring-rcc7': 'ispring-rcc7',
  'ispring-rcc7ak': 'ispring-rcc7ak',
  'ispring-ro500': 'ispring-ro500',
  'ispring-rcd100': 'ispring-rcd100',
  'ispring-wgb21b': 'ispring-wgb21b',
  'ispring-wgb32b': 'ispring-wgb32b',
  'ispring-sf2s': 'ispring-sf2s',
  'ispring-df1': 'ispring-df1',
  'redi-the-roadie': 'redi-the-roadie',
  'redi-roadie-plus': 'redi-roadie-plus',
  'redi-roadie-pro': 'redi-roadie-pro',
  'redi-trauma-pack': 'redi-trauma-pack',
  'berkey-big-berkey': 'berkey-big-berkey',
  'berkey-travel-berkey': 'berkey-travel-berkey',
  'aquatru-carafe': 'aquatru-carafe',
  'clearly-filtered-pitcher': 'clearly-filtered-pitcher',
  'jackery-explorer-2000-v2': 'jackery-explorer-2000-v2',
  'ecoflow-delta-2-max': 'ecoflow-delta-2-max',
  'goal-zero-yeti-500': 'goal-zero-yeti-500',
  'goal-zero-yeti-700': 'goal-zero-yeti-700',
  'instant-pot-duo-6qt': 'instant-pot-duo-6qt',
  'instant-pot-vortex-plus-6qt': 'instant-pot-vortex-plus-6qt',
  'instant-pot-duo-plus-6qt': 'instant-pot-duo-plus-6qt',
  'owala-freesip-24': 'owala-freesip-24',
  'hydro-flask-32-wide': 'hydro-flask-32-wide',
  'hydro-flask-40-wide': 'hydro-flask-40-wide',
  'yeti-rambler-16-travel': 'yeti-rambler-16-travel',
  'peak-refuel-homestyle-chicken-rice': 'peak-refuel-homestyle-chicken-rice',
  'peak-refuel-biscuits-sausage-gravy': 'peak-refuel-biscuits-sausage-gravy',
  'peak-refuel-entree-essentials-bucket-2': 'peak-refuel-entree-essentials-bucket-2',
  'mountain-house-best-sellers-kit': 'mountain-house-best-sellers-kit',
  'sony-wh-1000xm6': 'sony-wh-1000xm6',
  'apple-airpods-pro-3': 'apple-airpods-pro-3',
  'apple-airpods-5': 'apple-airpods-5',
  'apple-airpods-max-2': 'apple-airpods-max-2',
  '1password-password-manager': '1password-password-manager',
  'apple-airtag': 'apple-airtag',
  'milwaukee-2904-20': 'milwaukee-2904-20',
  'milwaukee-2853-20': 'milwaukee-2853-20',
  'milwaukee-2960-20': 'milwaukee-2960-20',
  'noco-gb70': 'noco-gb70',
  'noco-boost-air': 'noco-boost-air',
  'garmin-dash-cam-mini-3': 'garmin-dash-cam-mini-3',
  'noco-air20': 'noco-air20',
  'catan-base-game': 'catan-base-game',
  'wingspan-board-game': 'wingspan-board-game',
  'nintendo-switch-2': 'nintendo-switch-2',
  'mario-kart-world': 'mario-kart-world',
  'skydio-x10': 'skydio-x10',
  'rivian-r1s': 'rivian-r1s',
  'rivian-r1t': 'rivian-r1t',
  'ring-battery-doorbell-4k-pro': 'ring-battery-doorbell-4k-pro',
  'eufy-solocam-s340': 'eufy-solocam-s340',
  'google-nest-cam-indoor-wired-3rd-gen': 'google-nest-cam-indoor-wired-3rd-gen',
  'reolink-trackmix-wifi': 'reolink-trackmix-wifi',
  'harvest-right-countertop-360': 'harvest-right-countertop-360',
  'milwaukee-2719-20': 'milwaukee-2719-20',
  'toyota-rav4-2027': 'toyota-rav4-2027',
  'toyota-tundra-2027': 'toyota-tundra-2027',
  'bluetti-ac180': 'bluetti-ac180',
  'tidewe-inferno-heated-jacket': 'tidewe-inferno-heated-jacket',
  'tidewe-silentrace-heated-jacket': 'tidewe-silentrace-heated-jacket',
  'tidewe-thermcore-heated-vest': 'tidewe-thermcore-heated-vest',
  'tidewe-thermshift-heated-vest': 'tidewe-thermshift-heated-vest',
  'tidewe-torridseeker-heated-waders': 'tidewe-torridseeker-heated-waders',
  'tidewe-aquawade-pro-waders': 'tidewe-aquawade-pro-waders',
  'epic-pure-xp-pitcher': 'epic-pure-xp-pitcher',
  'epic-nano-xp-pitcher': 'epic-nano-xp-pitcher',
  'epic-smart-shield': 'epic-smart-shield',
  'epic-smart-shield-max': 'epic-smart-shield-max',
  'epic-og-ultimate-travel-bottle': 'epic-og-ultimate-travel-bottle',

  'hoverair-x1': 'hoverair-x1',
  'hoverair-x1-pro-promax': 'hoverair-x1-pro-promax',
  'hoverair-aqua': 'hoverair-aqua',
  'hoverair-x1-smart': 'hoverair-x1-smart',
  'ri-fx-navi-embodied-ai-quadruped-robot': 'ri-fx-navi-embodied-ai-quadruped-robot',
  'ri-fx-aegis-quadruped-robot-dog': 'ri-fx-aegis-quadruped-robot-dog',
  'ri-fx-aegis-ultra': 'ri-fx-aegis-ultra',
  'ri-fx-aegis-ultra-w-wheel-legged-robot-dog': 'ri-fx-aegis-ultra-w-wheel-legged-robot-dog',
  'ri-galileo-c1': 'ri-galileo-c1',
  'ri-galileo-c1-w': 'ri-galileo-c1-w',
  'ri-pudu-d5-quadruped-robot': 'ri-pudu-d5-quadruped-robot',
  'ri-pudu-d5-w-wheeled-quadruped-robot': 'ri-pudu-d5-w-wheeled-quadruped-robot',
  'ri-magiclab-magicdog-quadruped-robot': 'ri-magiclab-magicdog-quadruped-robot',
  'ri-mirrorme-bpx-pro': 'ri-mirrorme-bpx-pro',
  'oupes-exodus-350': 'oupes-exodus-350',
  'oupes-exodus-700': 'oupes-exodus-700',
  'oupes-mega-1': 'oupes-mega-1',
  'oupes-mega-1-lite': 'oupes-mega-1-lite',
  'oupes-mega-2-v2': 'oupes-mega-2-v2',
  'oupes-guardian-6000-v2': 'oupes-guardian-6000-v2',
  'oupes-exodus-700-100w-solar-kit': 'oupes-exodus-700-100w-solar-kit',
  'oupes-mega-1-240w-solar-kit': 'oupes-mega-1-240w-solar-kit',
  'oupes-mega-2-v2-240w-solar-kit': 'oupes-mega-2-v2-240w-solar-kit',
  'oupes-b2-v2-extra-battery': 'oupes-b2-v2-extra-battery',
  'oupes-240w-portable-solar-panel': 'oupes-240w-portable-solar-panel',
  'oupes-100w-portable-solar-panel': 'oupes-100w-portable-solar-panel',
  'oupes-ups-1200': 'oupes-ups-1200',
};



function build(key: string): ProductPhoto {
  const e = ENTRIES[key] ?? CARD_PHOTOS[key];
  const def = e.widths.includes(960) ? 960 : e.widths[e.widths.length - 1];
  return {
    key,
    alt: e.alt,
    src: `/directory/photos/${key}-${def}.webp`,
    srcset: e.widths.map((w) => `/directory/photos/${key}-${w}.webp ${w}w`).join(', '),
    widths: e.widths,
    concept: CARD_PHOTOS[key]?.concept || undefined,
    scene: CARD_PHOTOS[key]?.scene || CARD_PHOTOS[key]?.concept || undefined,
  };
}

const CACHE: Record<string, ProductPhoto> = {};
export function productPhotoByKey(key: string): ProductPhoto | undefined {
  if (!ENTRIES[key] && !CARD_PHOTOS[key]) return undefined;
  return (CACHE[key] ??= build(key));
}

/**
 * Brand-level cards (a maker's whole shop or official site) may show one of that same brand's own
 * product photos. Card id -> product photo key. Anything not listed gets a clean name card.
 */
const BRAND_PHOTO: Record<string, string> = {
  'harvest-right': 'harvest-right-countertop-360',
  'redi-shop': 'redi-the-roadie',
  'eufy-security': 'eufy-solocam-s340',
  'ispring': 'ispring-rcc7',
  'skydio-official': 'skydio-x10',
  'ring-official': 'ring-battery-doorbell-4k-pro',
  'ring': 'ring-battery-doorbell-4k-pro',
  'ecoflow': 'ecoflow-delta-2-max',
  'goal-zero': 'goal-zero-yeti-500',
  'jackery': 'jackery-explorer-2000-v2',
  'milwaukee-tool-official': 'milwaukee-2719-20',
  'yeti': 'yeti-rambler-16-travel',
};

export function productPhotoFor(item: { id?: string }): ProductPhoto | undefined {
  const id = item.id || '';
  const key = BY_ID[id] || BRAND_PHOTO[id] || (CARD_PHOTOS[id] ? id : CARD_BRAND_REUSE[id]);
  return key ? productPhotoByKey(key) : undefined;
}

/** Subtle category tint for official product-photo backdrops. */
export function photoBackdropClass(item: {
  id?: string;
  title?: string;
  name?: string;
  offerLabel?: string;
  category?: string;
  brand?: string;
  tags?: string[];
}): string {
  const hay = [
    item.id, item.title, item.name, item.offerLabel, item.category, item.brand, ...(item.tags ?? []),
  ].filter(Boolean).join(' ').toLowerCase();
  if (/flashlight|headlamp|spotlight|lantern|\blighting\b|wuben/.test(hay)) return 'backdrop-light';
  if (/(?:\bbatter(?:y|ies)\b|litime)/.test(hay) && !/solar|panel|generator kit|power station|energy reserve|inverter|charger|mppt|anker-solix|bluetti/.test(hay)) return 'backdrop-battery';
  if (item.category === 'power' || /power station|energy reserve|solar|anker-solix|bluetti|inverter|charger|mppt/.test(hay)) return 'backdrop-power';
  if (item.category === 'water' || /ispring|aquasana|waterdrop|\bberkey\b|aquatru|clearly filtered|epic|reverse osmosis|water filter|filtration/.test(hay)) return 'backdrop-water';
  return 'backdrop-default';
}
