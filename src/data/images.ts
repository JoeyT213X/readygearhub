// Self-hosted Unsplash photos (Unsplash License). Credits: /IMAGE_CREDITS.md
export interface Photo { key: string; alt: string; author: string; authorUrl: string; sourceUrl: string }
export const photos: Record<string, Photo> = {
  "art-coolfinds": { key: "art-coolfinds", alt: "A workbench at night with an RC truck, a flashlight, a power bank, a multitool, headphones and a lantern", author: "ReadyGearHub (original art)", authorUrl: "https://readygearhub.com/", sourceUrl: "https://readygearhub.com/image-credits/" },
  "art-tools": { key: "art-tools", alt: "A storm-lit workshop bench with cordless tools, a multitool, a headlamp and work gloves", author: "ReadyGearHub (original art)", authorUrl: "https://readygearhub.com/", sourceUrl: "https://readygearhub.com/image-credits/" },
  "art-tech": { key: "art-tech", alt: "A desk glowing with power banks, a power station, a tablet and an emergency radio during an outage", author: "ReadyGearHub (original art)", authorUrl: "https://readygearhub.com/", sourceUrl: "https://readygearhub.com/image-credits/" },
  "art-energy": { key: "art-energy", alt: "An off-grid cabin at dusk with a solar array and a glowing portable power station on the porch", author: "ReadyGearHub (original art)", authorUrl: "https://readygearhub.com/", sourceUrl: "https://readygearhub.com/image-credits/" },
  "art-home": { key: "art-home", alt: "A living room during a winter outage lit by lanterns and a fireplace, with a power station running a lamp", author: "ReadyGearHub (original art)", authorUrl: "https://readygearhub.com/", sourceUrl: "https://readygearhub.com/image-credits/" },
  "art-water": { key: "art-water", alt: "A kitchen counter at dusk with a gravity water filter, water jugs and a clear glass of water", author: "ReadyGearHub (original art)", authorUrl: "https://readygearhub.com/", sourceUrl: "https://readygearhub.com/image-credits/" },
  "art-outdoor": { key: "art-outdoor", alt: "A glowing tent, lanterns and a small solar panel on a mountain ridge at blue hour", author: "ReadyGearHub (original art)", authorUrl: "https://readygearhub.com/", sourceUrl: "https://readygearhub.com/image-credits/" },
  "art-auto": { key: "art-auto", alt: "An SUV on a snowy road at night with the hatch open showing a roadside emergency kit and a glowing flare", author: "ReadyGearHub (original art)", authorUrl: "https://readygearhub.com/", sourceUrl: "https://readygearhub.com/image-credits/" },
  "art-safety": { key: "art-safety", alt: "A readiness table with an open trauma kit, a go-bag, a fire extinguisher, alarms and a radio", author: "ReadyGearHub (original art)", authorUrl: "https://readygearhub.com/", sourceUrl: "https://readygearhub.com/image-credits/" },
  "art-entertainment": { key: "art-entertainment", alt: "A lantern-lit table with board games, cards and a puzzle during a rainy power outage", author: "ReadyGearHub (original art)", authorUrl: "https://readygearhub.com/", sourceUrl: "https://readygearhub.com/image-credits/" },
  "art-footwear": { key: "art-footwear", alt: "Leather work boots, a weatherproof jacket and gloves on a frosty farm fence at dawn", author: "ReadyGearHub (original art)", authorUrl: "https://readygearhub.com/", sourceUrl: "https://readygearhub.com/image-credits/" },
  "art-backup": { key: "art-backup", alt: "A portable generator on a pad outside a farmhouse at dusk, with a propane tank and lit windows", author: "ReadyGearHub (original art)", authorUrl: "https://readygearhub.com/", sourceUrl: "https://readygearhub.com/image-credits/" },
  "art-storm": { key: "art-storm", alt: "A Gulf Coast home with storm shutters, sandbags and water jugs under dark hurricane clouds", author: "ReadyGearHub (original art)", authorUrl: "https://readygearhub.com/", sourceUrl: "https://readygearhub.com/image-credits/" },
  "art-food": { key: "art-food", alt: "A basement pantry with shelves of long-term food buckets, cans, jars and water containers", author: "ReadyGearHub (original art)", authorUrl: "https://readygearhub.com/", sourceUrl: "https://readygearhub.com/image-credits/" },
  "art-winter": { key: "art-winter", alt: "A snowy street at night during a winter storm outage, with lantern-lit windows", author: "ReadyGearHub (original art)", authorUrl: "https://readygearhub.com/", sourceUrl: "https://readygearhub.com/image-credits/" },
  "hero-snowy-home": { key: "hero-snowy-home", alt: "A snow-covered two-story house with blue siding beside heavy, snow-laden evergreen trees", author: "Matthieu Joannon", authorUrl: "https://unsplash.com/@matt_j", sourceUrl: "https://unsplash.com/photos/brown-house-covered-with-snow-near-trees-during-daytime-wMT5I7SRve0" },
  "winter-storm-street": { key: "winter-storm-street", alt: "A truck with headlights on driving down a city street during a heavy snowstorm", author: "Colin Lloyd", authorUrl: "https://unsplash.com/@onthesearchforpineapples", sourceUrl: "https://unsplash.com/photos/black-car-on-snow-covered-road-during-daytime-auKUoQcwQfs" },
  "outage-candle": { key: "outage-candle", alt: "A single candle lighting a dark room during a power outage", author: "Alice Kotlyarenko", authorUrl: "https://unsplash.com/@onegrandtrip", sourceUrl: "https://unsplash.com/photos/a-candle-that-is-sitting-on-a-table-n4sjEVninD4" },
  "lineworker-repair": { key: "lineworker-repair", alt: "A utility lineworker in a bucket truck repairing overhead power lines", author: "\u0410\u043d\u0442\u043e\u043d \u0414\u043c\u0438\u0442\u0440\u0438\u0435\u0432", authorUrl: "https://unsplash.com/@ehmitrich", sourceUrl: "https://unsplash.com/photos/utility-worker-repairing-overhead-power-lines-Q3WVbAfdOoY" },
  "lightning-road": { key: "lightning-road", alt: "Lightning striking over a dark, empty street lined with streetlights", author: "Gleive Marcio Rodrigues de Souza", authorUrl: "https://unsplash.com/@gleive", sourceUrl: "https://unsplash.com/photos/lightning-strikes-across-a-dark-stormy-sky-over-a-street-aEHnZMAEPcY" },
  "car-in-snow": { key: "car-in-snow", alt: "A car covered in fresh snow parked on a slushy street", author: "Oleg Bilyk", authorUrl: "https://unsplash.com/@olegbilykpro", sourceUrl: "https://unsplash.com/photos/a-car-covered-in-snow-on-a-snowy-street-rzzsBN4GPI0" },
  "fireplace-living-room": { key: "fireplace-living-room", alt: "A living room with a stone fireplace burning on a winter day", author: "Clay Banks", authorUrl: "https://unsplash.com/@claybanks", sourceUrl: "https://unsplash.com/photos/a-living-room-filled-with-furniture-and-a-fire-place--_Rvjx9D7QY" },
  "wool-socks-snow": { key: "wool-socks-snow", alt: "Patterned wool socks and yellow boots standing on snow", author: "\u00c5smund Arup Seip", authorUrl: "https://unsplash.com/@aaseip", sourceUrl: "https://unsplash.com/photos/yellow-shoes-ffr3v3cXeoY" },
  "solar-rooftops": { key: "solar-rooftops", alt: "Solar panels on the roof of a house beside fields and trees", author: "Roy Bury", authorUrl: "https://pixabay.com/users/royburi-3128024/", sourceUrl: "https://commons.wikimedia.org/wiki/File:Solar_Energy_Roof_Solar_Power_Generation_2666770_CC0.jpg" },
  "storm-surf-coast": { key: "storm-surf-coast", alt: "Rough storm surf rolling toward high-rise buildings on the Gulf coast", author: "Craig Cameron", authorUrl: "https://unsplash.com/@craigcpcb", sourceUrl: "https://unsplash.com/photos/ocean-waves-near-city-buildings-during-daytime-mqZ9UC6w2kA" },
  "storm-over-sea": { key: "storm-over-sea", alt: "A dark storm cloud moving over open water", author: "Daniel Lerman", authorUrl: "https://unsplash.com/@dlerman6", sourceUrl: "https://unsplash.com/photos/a-large-storm-moving-across-the-sky-over-a-body-of-water-GBkssTODNT0" },
  "multitools": { key: "multitools", alt: "Three multi-tools standing side by side", author: "Andrey Matveev", authorUrl: "https://unsplash.com/@zelebb", sourceUrl: "https://unsplash.com/photos/a-group-of-knives-UcpTs9Sbwec" },
  "portable-generator": { key: "portable-generator", alt: "An open-frame portable generator sitting outdoors on pavement", author: "Dima Solomin", authorUrl: "https://unsplash.com/@solomin_d", sourceUrl: "https://unsplash.com/photos/a-car-is-parked-in-a-parking-lot-8gXzLPWPu7E" },
  "water-bottles": { key: "water-bottles", alt: "Rows of large blue plastic water jugs", author: "Thilina Alagiyawanna", authorUrl: "https://unsplash.com/@thilinaalagiyawanna", sourceUrl: "https://unsplash.com/photos/rows-of-blue-plastic-water-cooler-jugs-s07YyIaOkDU" },
  "first-aid-kit-open": { key: "first-aid-kit-open", alt: "An open first aid bag packed with bandages and medical supplies", author: "Mat Napo", authorUrl: "https://unsplash.com/@matnapo", sourceUrl: "https://unsplash.com/photos/open-red-medical-bag-with-supplies-MaKsx8JNbiI" },
  "gear-flatlay": { key: "gear-flatlay", alt: "Everyday carry gear laid out on a wooden floor: jacket, backpack, rope, boots, and tools", author: "Haupes", authorUrl: "https://unsplash.com/@haupes", sourceUrl: "https://unsplash.com/photos/pair-of-brown-leather-boots-jIaJM8sTs04" },
  "checklist-writing": { key: "checklist-writing", alt: "A hand checking items off a handwritten checklist in a notebook", author: "Jakub \u017berdzicki", authorUrl: "https://unsplash.com/@jakubzerdzicki", sourceUrl: "https://unsplash.com/photos/someone-is-checking-items-off-a-checklist-weJ7qyjHYwk" },
  "storm-barn": { key: "storm-barn", alt: "An old schoolhouse in an open field under dark storm clouds", author: "Steve Gribble", authorUrl: "https://unsplash.com/@steve_g_", sourceUrl: "https://unsplash.com/photos/dilapidated-schoolhouse-under-dark-ominous-storm-clouds-in-a-field-Q2FsOFmBy_M" },
  "lantern-dusk": { key: "lantern-dusk", alt: "A lit lantern glowing on the ground at dusk", author: "Vladimir Fedotov", authorUrl: "https://unsplash.com/@fedotov_vs", sourceUrl: "https://unsplash.com/photos/lighted-kerosene-lantern-aPdUKy65qWE" },
  "power-banks": { key: "power-banks", alt: "Two portable battery packs with a charging cable", author: "Konstantinos Papadopoulos", authorUrl: "https://unsplash.com/@kosti_2", sourceUrl: "https://unsplash.com/photos/a-couple-of-electronic-devices-sitting-on-top-of-a-bed-8q8icoKEJIY" },
  "cast-iron-fire": { key: "cast-iron-fire", alt: "A cast iron skillet heating over a small outdoor fire", author: "Anshu A", authorUrl: "https://unsplash.com/@anshu18", sourceUrl: "https://unsplash.com/photos/a-cast-iron-skillet-sitting-on-top-of-a-fire-pit-xV7y6lQ90FM" },
  "snowy-trees-road": { key: "snowy-trees-road", alt: "An empty road curving through snow-covered trees", author: "Aaron Burden", authorUrl: "https://unsplash.com/@aaronburden", sourceUrl: "https://unsplash.com/photos/empty-roadway-between-trees-covered-by-snow-Oww-awml8ek" },
  "hero-drone": { key: "hero-drone", alt: "A white camera drone hovering against a clear blue sky", author: "Daniel Reche", authorUrl: "https://www.pexels.com/@daniel-reche-718241/", sourceUrl: "https://www.pexels.com/photo/low-angle-shot-of-drone-flying-in-the-sky-3722737/" },
  "hero-utv-dunes": { key: "hero-utv-dunes", alt: "Three side-by-side off-road vehicles driving across red desert dunes", author: "Denys Gromov", authorUrl: "https://www.pexels.com/@jdgromov/", sourceUrl: "https://www.pexels.com/photo/driving-all-terrain-vehicles-in-the-desert-13252297/" },
  "hero-overland-truck": { key: "hero-overland-truck", alt: "A camper pickup truck parked on sand near a small campfire at dusk", author: "ArtHouse Studio", authorUrl: "https://www.pexels.com/@arthousestudio/", sourceUrl: "https://www.pexels.com/photo/camper-pickup-on-brown-sand-7287112/" },
  "hero-overland-cruiser": { key: "hero-overland-cruiser", alt: "A white overland SUV kicking up sand while driving across desert dunes", author: "Denys Gromov", authorUrl: "https://www.pexels.com/@jdgromov/", sourceUrl: "https://www.pexels.com/photo/man-driving-a-land-cruiser-on-the-desert-4781950/" },
  "hero-bunker-hatch": { key: "hero-bunker-hatch", alt: "A round, earth-bermed bunker entrance with a weathered red door among bushes", author: "Erik Mclean", authorUrl: "https://www.pexels.com/@introspectivedsgn/", sourceUrl: "https://www.pexels.com/photo/round-bunker-entrance-and-bushes-8518186/" },
  "hero-radios": { key: "hero-radios", alt: "Handheld two-way radios charging in numbered docks beside an orange jacket", author: "Grégory Costa", authorUrl: "https://www.pexels.com/@gregory-costa/", sourceUrl: "https://www.pexels.com/photo/close-up-shot-of-walkie-talkies-5733665/" },
  "hero-pantry-cans": { key: "hero-pantry-cans", alt: "A top-down view of mixed canned goods packed closely together", author: "Michaela St", authorUrl: "https://www.pexels.com/@michaela-st-3448542/", sourceUrl: "https://www.pexels.com/photo/top-view-of-cans-19723918/" },
  "hero-security-robot": { key: "hero-security-robot", alt: "A Ghost Robotics Vision 60 quadruped robot, also marked Civitas, photographed at BSDA 2024", author: "Pfc. Alexcia Rupert, U.S. Army", authorUrl: "https://commons.wikimedia.org/wiki/File:Ghost_Robotics_-_Civitas_Group_Vision_60_robot_dog_at_BSDA_2024.jpg", sourceUrl: "https://commons.wikimedia.org/wiki/File:Ghost_Robotics_-_Civitas_Group_Vision_60_robot_dog_at_BSDA_2024.jpg" },
  "hero-tent-stars": { key: "hero-tent-stars", alt: "A lit dome tent glowing under a starry night sky beside a lake", author: "Josh Hild", authorUrl: "https://www.pexels.com/@josh-hild-1270765/", sourceUrl: "https://www.pexels.com/photo/photo-of-tent-at-near-trees-2422265/" },
  "hero-campsite": { key: "hero-campsite", alt: "Two camping tents and folding chairs around a fire ring in a wooded campsite", author: "Mac DeStroir", authorUrl: "https://www.pexels.com/@mac-destroir/", sourceUrl: "https://www.pexels.com/photo/2662816/" },
  "hero-binoculars": { key: "hero-binoculars", alt: "Hands holding a pair of black binoculars outdoors near the coast", author: "Maël BALLAND", authorUrl: "https://www.pexels.com/@toulouse/", sourceUrl: "https://www.pexels.com/photo/person-holding-black-binoculars-10808050/" },
  "hero-drone-flight": { key: "hero-drone-flight", alt: "A compact camera drone flying over green mountain slopes under a clear blue sky", author: "Dmitrii Eremin", authorUrl: "https://www.pexels.com/@dmitrii-eremin-67499966/", sourceUrl: "https://www.pexels.com/photo/a-drone-camera-flying-13076149/" },
  "hero-food-shelves": { key: "hero-food-shelves", alt: "Wooden shelves packed with colorful tins of preserved food", author: "Warren Yip", authorUrl: "https://www.pexels.com/@warren-yip-1081272606/", sourceUrl: "https://www.pexels.com/photo/colorful-display-of-canned-goods-in-store-shelf-32063427/" },
  "hero-water-pour": { key: "hero-water-pour", alt: "Clear water pouring into a glass with bright light and droplets on a dark table", author: "Pixabay", authorUrl: "https://www.pexels.com/@pixabay/", sourceUrl: "https://www.pexels.com/photo/clear-drinking-glasses-with-water-416528/" },
  "prep-food-storage": { key: "prep-food-storage", alt: "Stacked cans, bagged dry pasta, bottled water, and clear storage totes packed for emergency food stores", author: "Julia M Cameron", authorUrl: "https://www.pexels.com/@julia-m-cameron/", sourceUrl: "https://www.pexels.com/photo/food-in-cans-and-plastic-bags-6994945/" },
  "hero-food-and-gear": { key: "hero-food-and-gear", alt: "Stored emergency food—bottled water, bagged pasta, and cans—beside a flat-lay of prepper supplies including a first aid kit, flashlight, radio, and water bottles", author: "Julia M Cameron and Roger Brown", authorUrl: "https://www.pexels.com/@julia-m-cameron/", sourceUrl: "https://www.pexels.com/photo/food-in-cans-and-plastic-bags-6994945/" },
  "hero-drones-air": { key: "hero-drones-air", alt: "Three camera drones flying in formation over a grassy hillside under a cloudy sky", author: "ArtHouse Studio", authorUrl: "https://www.pexels.com/@arthousestudio/", sourceUrl: "https://www.pexels.com/photo/drones-flying-over-grass-field-5014708/" },
  "hero-offroad-close": { key: "hero-offroad-close", alt: "A tight collage of close off-road vehicles: a UTV on a dirt track, a row of ATVs, a built 4x4 with a winch, and an overland SUV in sand", author: "Joaquin Delgado, Amar Preciado, Egor Komarov, and Denys Gromov", authorUrl: "https://www.pexels.com/@joaquin-delgado-497073239/", sourceUrl: "https://www.pexels.com/photo/can-am-maverick-on-dirt-road-during-race-23325251/" },
  "hero-first-aid-crisp": { key: "hero-first-aid-crisp", alt: "A red first aid kit with bandages, scissors, tweezers, and medicine packed beside it on a gray surface", author: "Roger Brown", authorUrl: "https://www.pexels.com/photo/first-aid-kit-on-gray-background-5673523/", sourceUrl: "https://www.pexels.com/photo/first-aid-kit-on-gray-background-5673523/" },
  "hero-security-mix": { key: "hero-security-mix", alt: "A collage of a security robot dog beside close-up outdoor surveillance cameras and a multi-camera security pole", author: "Pfc. Alexcia Rupert, U.S. Army; AS Photography; Ollie Craig", authorUrl: "https://commons.wikimedia.org/wiki/File:Ghost_Robotics_-_Civitas_Group_Vision_60_robot_dog_at_BSDA_2024.jpg", sourceUrl: "https://commons.wikimedia.org/wiki/File:Ghost_Robotics_-_Civitas_Group_Vision_60_robot_dog_at_BSDA_2024.jpg" },
  "hero-prepper-collage": { key: "hero-prepper-collage", alt: "A collage of assorted prepper gear: a backpack first-aid kit, a lit lantern, handheld two-way radios, and multi-tools", author: "Dan Galvani Sommavilla, Vladimir Fedotov, Grégory Costa, and Andrey Matveev", authorUrl: "https://www.pexels.com/photo/khaki-backpack-with-survival-kit-on-the-ground-6694800/", sourceUrl: "https://www.pexels.com/photo/khaki-backpack-with-survival-kit-on-the-ground-6694800/" },
};



// Representative Pexels photos (see IMAGE_CREDITS.md)
Object.assign(photos, {
  "stock-solar-panel": { key: "stock-solar-panel", alt: "Close-up of a solar panel", author: "Los Muertos Crew", authorUrl: "https://www.pexels.com/photo/8853509/", sourceUrl: "https://www.pexels.com/photo/8853509/" },
  "stock-solar-camp": { key: "stock-solar-camp", alt: "Solar panels set up beside a camper at sunset", author: "Eslam Mohammed Abdelmaksoud", authorUrl: "https://www.pexels.com/photo/28705865/", sourceUrl: "https://www.pexels.com/photo/28705865/" },
  "stock-power-station": { key: "stock-power-station", alt: "Person carrying a portable energy reserve outdoors", author: "Amar Preciado", authorUrl: "https://www.pexels.com/photo/37489595/", sourceUrl: "https://www.pexels.com/photo/37489595/" },
  "stock-rv": { key: "stock-rv", alt: "A camper trailer parked in a field with chairs outside", author: "Kampus Production", authorUrl: "https://www.pexels.com/photo/7967392/", sourceUrl: "https://www.pexels.com/photo/7967392/" },
  "stock-road-trip": { key: "stock-road-trip", alt: "A car driving down an open highway toward green mountains and a valley", author: "Ahmet Çiftçi", authorUrl: "https://www.pexels.com/photo/28378494/", sourceUrl: "https://www.pexels.com/photo/28378494/" },
  "stock-grocery-phone": { key: "stock-grocery-phone", alt: "A woman in a grocery store checking her phone while pushing a cart of groceries", author: "Gustavo Fring", authorUrl: "https://www.pexels.com/photo/4971954/", sourceUrl: "https://www.pexels.com/photo/4971954/" },
  "stock-phone-street": { key: "stock-phone-street", alt: "A man in a casual jacket checking his phone on a city street", author: "Mary Taylor", authorUrl: "https://www.pexels.com/photo/6009077/", sourceUrl: "https://www.pexels.com/photo/6009077/" },
  "stock-budget-table": { key: "stock-budget-table", alt: "A couple reviewing household finances at a table with a calculator and documents", author: "Mikhail Nilov", authorUrl: "https://www.pexels.com/photo/6963909/", sourceUrl: "https://www.pexels.com/photo/6963909/" },
  "stock-laptop-home": { key: "stock-laptop-home", alt: "A young woman wearing headphones working on a laptop at a home desk", author: "Vitaly Gariev", authorUrl: "https://www.pexels.com/photo/36764548/", sourceUrl: "https://www.pexels.com/photo/36764548/" },
  "stock-entrepreneur": { key: "stock-entrepreneur", alt: "A woman working on a laptop at her desk in a bright office", author: "Andrea Piacquadio", authorUrl: "https://www.pexels.com/photo/3756681/", sourceUrl: "https://www.pexels.com/photo/3756681/" },
  "stock-workshop-laptop": { key: "stock-workshop-laptop", alt: "A craftsman using a laptop in a woodworking workshop", author: "Ono Kosuki", authorUrl: "https://www.pexels.com/photo/5973925/", sourceUrl: "https://www.pexels.com/photo/5973925/" },
});


Object.assign(photos, {
  "hero-anker-solix": { key: "hero-anker-solix", alt: "Official Anker SOLIX products: the F3800 Plus energy reserve, a PS400 solar panel, and a C2000 Gen 2 solar-generator kit", author: "Anker SOLIX", authorUrl: "https://www.ankersolix.com/", sourceUrl: "https://www.ankersolix.com/" },
  "hero-litime": { key: "hero-litime", alt: "Official LiTime products: LiHeat lithium batteries and a DIY solar generator kit", author: "LiTime", authorUrl: "https://www.litime.com/", sourceUrl: "https://www.litime.com/" },
  "hero-bluetti-official": { key: "hero-bluetti-official", alt: "Official BLUETTI products: Elite 200 V2 and AC180 energy reserves and an SP200L solar panel", author: "BLUETTI", authorUrl: "https://www.bluettipower.com/", sourceUrl: "https://www.bluettipower.com/" },
  "stock-security-fence": { key: "stock-security-fence", alt: "A tall gray metal palisade security fence against an overcast sky", author: "Scott Webb", authorUrl: "https://www.pexels.com/@scottwebb/", sourceUrl: "https://www.pexels.com/photo/gray-metal-fence-430204/" },
  "stock-gas-masks": { key: "stock-gas-masks", alt: "Three civil-defense gas masks and a filter canister resting on a stone wall", author: "Alexander Zvir", authorUrl: "https://www.pexels.com/photo/black-and-white-photo-of-gas-masks-lying-on-a-wall-19376807/", sourceUrl: "https://www.pexels.com/photo/black-and-white-photo-of-gas-masks-lying-on-a-wall-19376807/" },
  "stock-pipe": { key: "stock-pipe", alt: "A close view of a metal water pipe and fittings", author: "aamir dukanwala", authorUrl: "https://www.pexels.com/photo/18274115/", sourceUrl: "https://www.pexels.com/photo/18274115/" },
  "stock-vault-doors": { key: "stock-vault-doors", alt: "Two heavy steel vault doors set into a brick wall", author: "wutthichai charoenburi", authorUrl: "https://www.pexels.com/photo/steel-heavy-doors-of-vault-19882101/", sourceUrl: "https://www.pexels.com/photo/steel-heavy-doors-of-vault-19882101/" },
});

export const photoSrc = (key: string, w: 480 | 960 | 1600 = 960) => `/images/photos/${key}-${w}.webp`;
export const photoSrcset = (key: string) => [480, 960, 1600].map((w) => `/images/photos/${key}-${w}.webp ${w}w`).join(', ');

// Lane slug -> photo key
export const lanePhoto: Record<string, string> = {
  'winter-storm-prep': 'art-winter',
  'power-outage-kits': 'art-home',
  'vehicle-emergency-kits': 'art-auto',
  'home-heating-backup': 'art-home',
  'cold-weather-gear': 'art-footwear',
  'off-grid-power': 'art-energy',
  'storm-hurricane-prep': 'art-storm',
  'homestead-multi-purpose': 'art-tools',
  'home-backup-power-solar': 'art-backup',
  'emergency-water': 'art-water',
  'first-aid-medical-prep': 'art-safety',
};

// Guide id -> photo key (falls back to the guide's lane photo)
export const guidePhoto: Record<string, string> = {
  'emergency-water-storage': 'water-bottles',
  'emergency-food-storage': 'cast-iron-fire',
  'generator-vs-energy-reserve': 'portable-generator',
  'heat-one-room-safely-in-an-outage': 'fireplace-living-room',
  'how-to-keep-pipes-from-freezing': 'snowy-trees-road',
  'how-to-pick-an-energy-reserve': 'power-banks',
  'how-to-stay-warm-without-power': 'wool-socks-snow',
  'hurricane-prep-guide-gulf-south': 'storm-over-sea',
  'ice-storm-prep-checklist-south': 'checklist-writing',
  'power-outage-ice-storm-mississippi': 'lineworker-repair',
  'storm-first-aid-kit': 'first-aid-kit-open',
  'winter-car-emergency-kit': 'car-in-snow',
  'winter-emergency-kit-for-elderly-parents': 'hero-snowy-home',
  'winter-power-outage-checklist': 'outage-candle',
  'winter-storm-power-outage-prep-guide-south': 'winter-storm-street',
  'winter-storm-watch-vs-warning': 'storm-barn',
  'tornado-watch-vs-warning-mississippi': 'lightning-road',
  'carbon-monoxide-safety-during-an-outage': 'portable-generator',
  'generator-to-house-on-propane': 'portable-generator',
  'home-water-filters-buyer-guide': 'hero-water-pour',
  'lifepo4-batteries-diy-solar-backup': 'stock-solar-camp',
  'outage-flashlights-and-headlamps': 'lantern-dusk',
  'winter-boots-heated-wear-south': 'wool-socks-snow',
  'long-term-food-buckets': 'prep-food-storage',
};
export const photoForGuide = (id: string, lane?: string) => guidePhoto[id] ?? (lane && lanePhoto[lane]) ?? 'gear-flatlay';
export const photoForLane = (slug: string) => lanePhoto[slug] ?? 'gear-flatlay';
