import { CategoryId, ColorFinish, NicotineLevel, Product } from '../types/shop';

export const FINISHES: Record<string, ColorFinish> = {
  // Cigarette + Flip-Top Pack finishes
  cigClassicRed: {
    id: 'cig-classic-red',
    name: 'Full Flavor Red',
    primaryHex: '#B81D24',
    secondaryHex: '#F3EFE6',
    accentHex: '#C89B3C',
    packStyle: 'classic',
  },
  cigMentholIce: {
    id: 'cig-menthol-ice',
    name: 'Crisp Menthol',
    primaryHex: '#157A5E',
    secondaryHex: '#F3F7F5',
    accentHex: '#B8C4CC',
    packStyle: 'menthol',
  },
  cigGoldReserve: {
    id: 'cig-gold-reserve',
    name: 'Smooth Gold 100s',
    primaryHex: '#C59A45',
    secondaryHex: '#F6F1E5',
    accentHex: '#D8B467',
    packStyle: 'gold',
  },

  // Pod System finishes
  podGunmetal: {
    id: 'pod-gunmetal',
    name: 'Slate Gunmetal',
    primaryHex: '#2B303A',
    secondaryHex: '#181B22',
    accentHex: '#C59A45',
    liquidHex: '#D97B29',
    ledHex: '#38D39F',
  },
  podSilver: {
    id: 'pod-silver',
    name: 'Brushed Titanium',
    primaryHex: '#B8C0C8',
    secondaryHex: '#232830',
    accentHex: '#E07A38',
    liquidHex: '#D98E2B',
    ledHex: '#38BDF8',
  },
  podOlive: {
    id: 'pod-olive',
    name: 'Forest Anodized',
    primaryHex: '#2F483B',
    secondaryHex: '#18221D',
    accentHex: '#D1A654',
    liquidHex: '#63C27A',
    ledHex: '#6EE7B7',
  },
  podNavy: {
    id: 'pod-navy',
    name: 'Midnight Cobalt',
    primaryHex: '#1D2D44',
    secondaryHex: '#121A27',
    accentHex: '#D47B3E',
    liquidHex: '#D96B27',
    ledHex: '#60A5FA',
  },

  // Sub-Ohm Box Mod finishes
  modCarbonCopper: {
    id: 'mod-carbon-copper',
    name: 'Carbon & Saddle Tan',
    primaryHex: '#1E2126',
    secondaryHex: '#7A4222',
    accentHex: '#C96A32',
    liquidHex: '#D9862B',
    ledHex: '#F59E0B',
  },
  modSteelBlack: {
    id: 'mod-steel-black',
    name: 'Brushed Steel & Noir',
    primaryHex: '#8E97A1',
    secondaryHex: '#1B1D22',
    accentHex: '#363C44',
    liquidHex: '#C97828',
    ledHex: '#38BDF8',
  },
  modBrassOlive: {
    id: 'mod-brass-olive',
    name: 'Olive & Aged Brass',
    primaryHex: '#333C33',
    secondaryHex: '#4E3724',
    accentHex: '#C59A45',
    liquidHex: '#D98E2B',
    ledHex: '#34D399',
  },

  // Disposable finishes
  dispMiamiMint: {
    id: 'disp-miami-mint',
    name: 'Miami Mint',
    primaryHex: '#17A589',
    secondaryHex: '#0F2E28',
    accentHex: '#6EE7B7',
    ledHex: '#34D399',
  },
  dispBlueRazz: {
    id: 'disp-blue-razz',
    name: 'Blue Razz Ice',
    primaryHex: '#2563EB',
    secondaryHex: '#111D3B',
    accentHex: '#60A5FA',
    ledHex: '#38BDF8',
  },
  dispPeachMango: {
    id: 'disp-peach-mango',
    name: 'Peach Mango',
    primaryHex: '#EA580C',
    secondaryHex: '#38190A',
    accentHex: '#FDBA74',
    ledHex: '#FB923C',
  },

  // E-Liquid finishes
  liqTobacco: {
    id: 'liq-tobacco',
    name: 'Virginia Oak 3mg',
    primaryHex: '#3A2314',
    secondaryHex: '#1B1715',
    accentHex: '#D97B29',
    liquidHex: '#B8641C',
  },
  liqMint: {
    id: 'liq-mint',
    name: 'Arctic Peppermint 6mg',
    primaryHex: '#1B3A35',
    secondaryHex: '#141B19',
    accentHex: '#38D39F',
    liquidHex: '#8AD9C2',
  },
  liqVanilla: {
    id: 'liq-vanilla',
    name: 'Bourbon Custard 3mg',
    primaryHex: '#3F2D18',
    secondaryHex: '#1A1612',
    accentHex: '#E09F3E',
    liquidHex: '#DF9F3A',
  },
};

export interface HeroShowcaseItem {
  id: string;
  modelKind: 'cigarette' | 'pod' | 'vape';
  tabLabel: string;
  tag: string;
  title: string;
  subtitle: string;
  price: number;
  specBadge: string;
  finishes: ColorFinish[];
  highlights: { label: string; value: string }[];
  explodeHint: string;
  puffLabel: string;
}

export const HERO_SHOWCASE: HeroShowcaseItem[] = [
  {
    id: 'hero-cigarette',
    modelKind: 'cigarette',
    tabLabel: '01 · King-Size Cigarette',
    tag: 'TOBACCO & FILTER CLONE',
    title: 'Virginia Reserve 84mm + Hard Flip-Top Pack',
    subtitle:
      'True-scale 84mm cork-tipped cigarette with laser-perforated filter band, ribbed laid rolling paper, glowing Virginia blend ash cone, and hinged foil-lined 20s hard pack.',
    price: 12.5,
    specBadge: '84MM KING · CORK FILTER · 20 STICKS',
    finishes: [FINISHES.cigClassicRed, FINISHES.cigMentholIce, FINISHES.cigGoldReserve],
    highlights: [
      { label: 'Diameter / Length', value: '7.8mm × 84mm' },
      { label: 'Filter Spec', value: '27mm Perforated Cork' },
      { label: 'Blend', value: 'Flue-Cured Virginia' },
    ],
    explodeHint: 'Open Flip-Top Pack',
    puffLabel: 'Take a Drag',
  },
  {
    id: 'hero-pod',
    modelKind: 'pod',
    tabLabel: '02 · Refillable Pod Kit',
    tag: 'ANODIZED MTL / RDL POD',
    title: 'XROS-Pro 30W Magnetic Pod System',
    subtitle:
      'CNC-chamfered aluminum unibody with stepless side airflow slider, 0.8Ω visible-mesh PCTG cartridge, gold-plated spring pogo contacts, and live status OLED.',
    price: 39.0,
    specBadge: '0.8Ω MESH · 1200mAh · USB-C',
    finishes: [FINISHES.podGunmetal, FINISHES.podSilver, FINISHES.podOlive, FINISHES.podNavy],
    highlights: [
      { label: 'Output', value: '5–30W Auto-Draw' },
      { label: 'Pod Capacity', value: '3.0mL Clear PCTG' },
      { label: 'Chassis', value: 'Brushed 6061 Alloy' },
    ],
    explodeHint: 'Detach Pod Cartridge',
    puffLabel: 'Test Auto-Draw',
  },
  {
    id: 'hero-vape',
    modelKind: 'vape',
    tabLabel: '03 · Sub-Ohm Box Mod',
    tag: 'DUAL-18650 SUB-OHM KIT',
    title: 'Centaurus 200W Mod & Knurled Mesh Tank',
    subtitle:
      'Zinc-alloy C-frame with saddle-stitched leather grip, 0.96" live telemetry screen, spring-loaded 510 plate, knurled cyclops airflow ring, and 810 resin drip tip.',
    price: 89.0,
    specBadge: '200W MAX · 0.15Ω DUAL MESH · 5.5mL',
    finishes: [FINISHES.modCarbonCopper, FINISHES.modSteelBlack, FINISHES.modBrassOlive],
    highlights: [
      { label: 'Chipset Output', value: '5–200W · 0.01s Fire' },
      { label: 'Tank Glass', value: '5.5mL Bubble Pyrex' },
      { label: 'Connection', value: 'Spring 510 Stainless' },
    ],
    explodeHint: 'Explode Tank & 510',
    puffLabel: 'Fire 85W Puff',
  },
];

export const CATEGORIES: { id: CategoryId; label: string }[] = [
  { id: 'all', label: 'All Stock' },
  { id: 'cigarettes', label: 'Cigarettes & Packs' },
  { id: 'pods', label: 'Pod Systems' },
  { id: 'vapes', label: 'Vape Mods' },
  { id: 'disposables', label: 'Disposables' },
  { id: 'eliquids', label: 'E-Liquids' },
];

export const NICOTINE_FILTERS: { id: NicotineLevel; label: string }[] = [
  { id: 'all', label: 'All Strengths' },
  { id: 'tobacco', label: 'Whole Leaf Tobacco' },
  { id: '50mg', label: '50mg Nic Salt' },
  { id: '20mg', label: '20mg Nic Salt' },
  { id: '6mg', label: '6mg Freebase' },
  { id: '3mg', label: '3mg Freebase' },
];

export const PRODUCTS: Product[] = [
  {
    id: 'prod-red-king',
    sku: 'CIG-VR84-RED',
    brand: 'ASH & COIL TOBACCO',
    name: 'Virginia Reserve Red · 84mm King Box',
    subtitle: 'Full-bodied flue-cured Virginia & Burley blend · 20s hard pack',
    category: 'cigarettes',
    modelKind: 'cigarette',
    price: 12.5,
    rating: 4.9,
    reviewCount: 214,
    badge: 'Best Seller',
    inStock: true,
    nicotineLevel: 'tobacco',
    flavorProfile: 'tobacco',
    specs: [
      { label: 'Stick Size', value: '84mm × 7.8mm' },
      { label: 'Filter', value: '27mm Perforated Cork' },
      { label: 'Pack Count', value: '20 Cigarettes' },
      { label: 'Draw', value: 'Full Flavor · Medium-Firm' },
    ],
    description:
      'Authentic king-size filter cigarettes rolled in fine ribbed linen paper with a classic speckled cork tip, dual ventilation laser rings, and foil-sealed flip-top pack.',
    finishes: [FINISHES.cigClassicRed, FINISHES.cigGoldReserve, FINISHES.cigMentholIce],
    callouts: [
      { part: 'Cork Filter Tip', spec: '27mm acetate', note: 'Micro-perforated ventilation band with gold seal ring' },
      { part: 'Laid Rolling Paper', spec: 'Circumferential ribs', note: 'Controlled burn-rate watermark rings & seam line' },
      { part: 'Flip-Top Foil Pack', spec: '20s Beveled Box', note: 'Hinged top lid, metallic inner foil liner & tax seal' },
    ],
  },
  {
    id: 'prod-menthol-pack',
    sku: 'CIG-CR84-MNT',
    brand: 'CRESTWOOD TOBACCO',
    name: 'Crestwood Ice Menthol · 84mm Box',
    subtitle: 'Natural menthol crystal infusion with smooth silver filter band',
    category: 'cigarettes',
    modelKind: 'cigarette',
    price: 13.0,
    rating: 4.8,
    reviewCount: 142,
    badge: 'Menthol',
    inStock: true,
    nicotineLevel: 'tobacco',
    flavorProfile: 'menthol',
    specs: [
      { label: 'Stick Size', value: '84mm × 7.8mm' },
      { label: 'Filter', value: 'Cooling Menthol Tip' },
      { label: 'Pack Count', value: '20 Cigarettes' },
      { label: 'Body', value: 'Crisp Cooling Finish' },
    ],
    description:
      'Balanced Virginia tobacco infused with natural peppermint menthol crystals, finished in an emerald-and-silver flip-top hard pack.',
    finishes: [FINISHES.cigMentholIce, FINISHES.cigClassicRed],
    callouts: [
      { part: 'Menthol Acetate Core', spec: 'Crisp draw', note: 'Clean silver band divider & dual-ring aeration' },
      { part: 'Ember & Ash Cone', spec: 'Slow even burn', note: 'Tightly packed golden Virginia leaf strands' },
      { part: 'Sealed Hard Box', spec: 'Humidity lock', note: 'Foil-lined inner sleeve preserves menthol aroma' },
    ],
  },
  {
    id: 'prod-xros-pod',
    sku: 'POD-XRS-030',
    brand: 'VAPORESSO / X-SERIES',
    name: 'XROS-Pro 30W Anodized Pod Kit',
    subtitle: 'Precision MTL/RDL pod hardware with clear 3mL mesh cartridge',
    category: 'pods',
    modelKind: 'pod',
    price: 39.0,
    compareAtPrice: 46.0,
    rating: 4.9,
    reviewCount: 389,
    badge: 'Top Rated',
    inStock: true,
    nicotineLevel: '20mg',
    flavorProfile: 'hardware',
    specs: [
      { label: 'Battery', value: '1200mAh · 2A USB-C' },
      { label: 'Wattage', value: '5W – 30W Adjustable' },
      { label: 'Cartridge', value: '3.0mL · 0.6Ω / 0.8Ω' },
      { label: 'Airflow', value: 'Stepless Side Slider' },
    ],
    description:
      'Machined 6061 aluminum pod stick engineered for both nic salts and 50/50 freebase. Detachable transparent PCTG pod snaps onto twin neodymium magnets and gold pogo pins.',
    finishes: [FINISHES.podGunmetal, FINISHES.podSilver, FINISHES.podOlive, FINISHES.podNavy],
    callouts: [
      { part: 'PCTG Magnetic Pod', spec: '3.0mL Clear', note: 'Visible e-liquid window, stainless chimney & mesh core' },
      { part: 'Airflow Control', spec: 'Milled Slider', note: 'Tight cigarette-like MTL to loose RDL draw' },
      { part: 'Chassis & OLED', spec: '1200mAh Alloy', note: 'Hidden-until-lit screen, fire lock & USB-C fast charge' },
    ],
  },
  {
    id: 'prod-caliburn-pod',
    sku: 'POD-CLB-G3',
    brand: 'UWELL / G-SERIES',
    name: 'Caliburn G3 Slim Pocket Pod',
    subtitle: 'Featherweight 47g daily salt-nicotine pod with dual airflow',
    category: 'pods',
    modelKind: 'pod',
    price: 31.5,
    rating: 4.7,
    reviewCount: 196,
    inStock: true,
    nicotineLevel: '50mg',
    flavorProfile: 'hardware',
    specs: [
      { label: 'Battery', value: '900mAh USB-C' },
      { label: 'Output', value: '25W Max Smart' },
      { label: 'Cartridge', value: '2.5mL Integrated Mesh' },
      { label: 'Weight', value: '47g Anodized' },
    ],
    description:
      'Ultra-thin pocket pod optimized for 20mg–50mg nicotine salts. Leak-resistant ultrasonic welded pod cartridge with crisp flavor ramp-up.',
    finishes: [FINISHES.podSilver, FINISHES.podNavy, FINISHES.podGunmetal],
    callouts: [
      { part: 'Duckbill Mouthpiece', spec: 'Ergonomic lip fit', note: 'Anti-condensation airway channel' },
      { part: '0.9Ω FeCrAl Coil', spec: '15–18W sweet spot', note: 'Clean throat hit built for 50/50 nic salts' },
      { part: 'Gold Pogo Bay', spec: 'Dual magnet lock', note: 'Recessed drip catch & responsive auto-draw sensor' },
    ],
  },
  {
    id: 'prod-centaurus-mod',
    sku: 'MOD-CNT-200',
    brand: 'LOST VAPE / Q-LAB',
    name: 'Centaurus 200W Dual-Cell Box Mod Kit',
    subtitle: 'Stitched leather grip mod + 5.5mL knurled sub-ohm mesh tank',
    category: 'vapes',
    modelKind: 'vape',
    price: 89.0,
    compareAtPrice: 105.0,
    rating: 4.9,
    reviewCount: 164,
    badge: 'Flagship Kit',
    inStock: true,
    nicotineLevel: '3mg',
    flavorProfile: 'hardware',
    specs: [
      { label: 'Output Range', value: '5W – 200W Regulated' },
      { label: 'Cells', value: 'Dual 18650 (External)' },
      { label: 'Tank / Coil', value: '5.5mL · 0.15Ω Dual Mesh' },
      { label: 'Drip Tip', value: '810 Marbled Resin' },
    ],
    description:
      'Heavy-duty zinc-alloy C-frame box mod wrapped in saddle-stitched pebbled leather. Paired with a leak-proof top-airflow sub-ohm tank and wide-bore 810 resin mouthpiece.',
    finishes: [FINISHES.modCarbonCopper, FINISHES.modSteelBlack, FINISHES.modBrassOlive],
    callouts: [
      { part: '810 Resin Drip Tip', spec: 'Wide-bore heat guard', note: 'Swirled acrylic mouthpiece with twin silicone O-rings' },
      { part: 'Knurled Mesh Tank', spec: '5.5mL Bubble Pyrex', note: 'Quarter-turn fill cap, cyclops airflow & 0.15Ω mesh' },
      { part: '510 & Leather Mod', spec: '200W TFT Screen', note: 'Spring-loaded 510 plate, pebble leather & tactile fire key' },
    ],
  },
  {
    id: 'prod-aegis-mod',
    sku: 'MOD-AGS-100',
    brand: 'GEEKVAPE / ARMOR',
    name: 'Aegis Legend Solo 100W Rugged Kit',
    subtitle: 'IP68 shock-sealed chassis with Zeus-style top-airflow tank',
    category: 'vapes',
    modelKind: 'vape',
    price: 74.0,
    rating: 4.8,
    reviewCount: 231,
    inStock: true,
    nicotineLevel: '6mg',
    flavorProfile: 'hardware',
    specs: [
      { label: 'Output Range', value: '5W – 100W' },
      { label: 'Protection', value: 'IP68 Shock & Dust' },
      { label: 'Tank / Coil', value: '5.0mL · 0.2Ω Mesh' },
      { label: 'Charge', value: 'Waterproof USB-C' },
    ],
    description:
      'Built for daily work and travel with a die-cast frame, padded leather palm rest, mechanical lock switch, and crisp color telemetry display.',
    finishes: [FINISHES.modSteelBlack, FINISHES.modBrassOlive, FINISHES.modCarbonCopper],
    callouts: [
      { part: 'Stainless 510 Deck', spec: '26mm flush fit', note: 'Tri-screw reinforced stainless atomizer plate' },
      { part: 'Sub-Ohm Pyrex Glass', spec: '5.0mL capacity', note: 'Visible etched mesh coil barrel & cotton ports' },
      { part: '0.96" TFT Display', spec: 'Real-time Ohms/Volts', note: 'High-brightness outdoor-readable telemetry' },
    ],
  },
  {
    id: 'prod-pulse-mint',
    sku: 'DSP-PLS-15K',
    brand: 'GEEK BAR / PULSE',
    name: 'Pulse 15000 Dual-Mesh Disposable · Miami Mint',
    subtitle: 'Curved acrylic shell with side LED juice & battery meter',
    category: 'disposables',
    modelKind: 'disposable',
    price: 19.5,
    rating: 4.8,
    reviewCount: 412,
    badge: '15,000 Puffs',
    inStock: true,
    nicotineLevel: '50mg',
    flavorProfile: 'menthol',
    specs: [
      { label: 'Puff Rating', value: '15,000 Regular / 7,500 Pulse' },
      { label: 'Nicotine', value: '5% (50mg) Salt' },
      { label: 'E-Liquid', value: '16mL Pre-Filled' },
      { label: 'Coil', value: 'Dual Mesh Alternating' },
    ],
    description:
      'Transparent outer crystal shell over a brushed metallic inner core with a full-side smart display tracking remaining battery and e-liquid level.',
    finishes: [FINISHES.dispMiamiMint, FINISHES.dispBlueRazz, FINISHES.dispPeachMango],
    callouts: [
      { part: 'Crystal Outer Shell', spec: 'Dual-layer acrylic', note: 'Gloss translucent jacket over anodized color core' },
      { part: 'Side Smart Screen', spec: 'Battery & Juice %', note: 'Real-time digital indicator on curved chassis side' },
      { part: 'Comfort Bite Tip', spec: 'Soft TPU finish', note: 'Tapered duckbill spout + bottom Pulse mode switch' },
    ],
  },
  {
    id: 'prod-pulse-razz',
    sku: 'DSP-PLS-BRZ',
    brand: 'GEEK BAR / PULSE',
    name: 'Pulse 15000 Dual-Mesh · Blue Razz Ice',
    subtitle: 'Tart blue raspberry with crisp menthol exhale & USB-C recharge',
    category: 'disposables',
    modelKind: 'disposable',
    price: 19.5,
    rating: 4.7,
    reviewCount: 288,
    inStock: true,
    nicotineLevel: '50mg',
    flavorProfile: 'fruit',
    specs: [
      { label: 'Puff Rating', value: '15,000 Puffs' },
      { label: 'Nicotine', value: '5% (50mg) Salt' },
      { label: 'Battery', value: '650mAh Rechargeable' },
      { label: 'Flavor', value: 'Berry · Cool Menthol' },
    ],
    description:
      'Dual-core heating alternates mesh strips every puff so flavor stays bright from the first draw down to the last milliliter.',
    finishes: [FINISHES.dispBlueRazz, FINISHES.dispPeachMango, FINISHES.dispMiamiMint],
    callouts: [
      { part: 'Airflow Toggle', spec: 'Close / MTL / Pulse', note: 'Bottom mechanical switch boosts wattage to 20W' },
      { part: 'Dual Mesh Core', spec: 'Consistent output', note: 'Prevents dry hits near the end of 16mL reservoir' },
    ],
  },
  {
    id: 'prod-oak-juice',
    sku: 'ELQ-VOAK-60',
    brand: 'BLACKWOOD RESERVE',
    name: 'Virginia Oak Blend · 60mL Freebase',
    subtitle: 'Sun-cured golden tobacco leaf with toasted oak & subtle caramel',
    category: 'eliquids',
    modelKind: 'eliquid',
    price: 22.0,
    rating: 4.9,
    reviewCount: 158,
    badge: 'Small Batch',
    inStock: true,
    nicotineLevel: '3mg',
    flavorProfile: 'tobacco',
    specs: [
      { label: 'Bottle', value: '60mL Chubby Unicorn' },
      { label: 'Ratio', value: '70VG / 30PG' },
      { label: 'Nicotine', value: '3mg · 6mg Available' },
      { label: 'Steep', value: '21-Day Oak Cured' },
    ],
    description:
      'Crafted for vapers who miss true cured leaf without artificial candy sweetness. Clean 70/30 blend built for sub-ohm mesh coils and RDL pods.',
    finishes: [FINISHES.liqTobacco, FINISHES.liqVanilla, FINISHES.liqMint],
    callouts: [
      { part: 'Chubby Gorilla Bottle', spec: '60mL Smoke PET', note: 'UV-tinted cylinder with tamper-evident knurled cap' },
      { part: 'Precision Nozzle', spec: 'Narrow dropper tip', note: 'Clean top-fill into tight pod & tank fill ports' },
    ],
  },
  {
    id: 'prod-custard-juice',
    sku: 'ELQ-BCST-60',
    brand: 'BLACKWOOD RESERVE',
    name: 'Bourbon Vanilla Custard · 60mL',
    subtitle: 'Rich Madagascar vanilla bean folded into warm cream & brown sugar',
    category: 'eliquids',
    modelKind: 'eliquid',
    price: 22.0,
    rating: 4.8,
    reviewCount: 194,
    inStock: true,
    nicotineLevel: '6mg',
    flavorProfile: 'dessert',
    specs: [
      { label: 'Bottle', value: '60mL Chubby Unicorn' },
      { label: 'Ratio', value: '70VG / 30PG' },
      { label: 'Nicotine', value: '3mg / 6mg Freebase' },
      { label: 'Notes', value: 'Vanilla · Cream · Oak' },
    ],
    description:
      'Velvety dessert profile formulated to run clean on 0.15Ω–0.4Ω mesh coils without premature caramelization.',
    finishes: [FINISHES.liqVanilla, FINISHES.liqTobacco, FINISHES.liqMint],
    callouts: [
      { part: 'Child-Safe Cap', spec: 'Push & Turn Collar', note: 'Ribbed grip cap with break-away tamper ring' },
      { part: 'Batch Label', spec: 'Lot-coded retail spec', note: 'Clear VG/PG, nicotine strength & California/FDA warning' },
    ],
  },
];

export interface PairingGuidePreset {
  id: 'switcher' | 'saltpod' | 'subohm' | 'classic';
  title: string;
  subtitle: string;
  recommendedResistance: string;
  recommendedWattage: string;
  recommendedNicotine: string;
  rationale: string;
  productIds: string[];
}

export const PAIRING_GUIDES: PairingGuidePreset[] = [
  {
    id: 'classic',
    title: 'Classic Cigarette Smoker',
    subtitle: 'Traditional tobacco leaf, crisp draw & hard-pack convenience',
    recommendedResistance: 'Natural Draw',
    recommendedWattage: 'Combustion',
    recommendedNicotine: 'Whole Leaf Blend',
    rationale:
      'If you want authentic flue-cured Virginia leaf or crisp menthol crystals with a firm 27mm cork filter, start with our 84mm king-size hard packs.',
    productIds: ['prod-red-king', 'prod-menthol-pack'],
  },
  {
    id: 'switcher',
    title: 'Switching From Cigarettes',
    subtitle: 'Tight mouth-to-lung draw that mirrors a real cigarette puff',
    recommendedResistance: '0.8Ω – 1.2Ω Mesh',
    recommendedWattage: '12W – 18W',
    recommendedNicotine: '20mg – 50mg Nic Salt',
    rationale:
      'Pair a tight-airflow anodized pod kit with a 20mg–50mg nicotine salt or tobacco-cured e-liquid for fast satisfaction and zero bulky cloud.',
    productIds: ['prod-caliburn-pod', 'prod-xros-pod', 'prod-oak-juice'],
  },
  {
    id: 'saltpod',
    title: 'Zero-Maintenance Daily Carry',
    subtitle: 'Compact pocket hardware or high-puff smart disposables',
    recommendedResistance: '0.6Ω – 0.9Ω',
    recommendedWattage: '15W – 25W',
    recommendedNicotine: '20mg – 50mg Salt',
    rationale:
      'Choose a refillable XROS-Pro pod for long-term savings or a 15,000-puff dual-mesh Pulse disposable with real-time juice & battery telemetry.',
    productIds: ['prod-xros-pod', 'prod-pulse-mint', 'prod-pulse-razz'],
  },
  {
    id: 'subohm',
    title: 'Sub-Ohm Direct-Lung Hardware',
    subtitle: 'High-wattage box mods, dense vapor & warm 70VG flavor',
    recommendedResistance: '0.15Ω – 0.2Ω Dual Mesh',
    recommendedWattage: '65W – 90W',
    recommendedNicotine: '3mg – 6mg Freebase',
    rationale:
      'Regulated 200W dual-18650 mods paired with 5.5mL cyclops-airflow tanks deliver massive surface area and rich warm notes from 3mg–6mg 70VG liquids.',
    productIds: ['prod-centaurus-mod', 'prod-aegis-mod', 'prod-custard-juice'],
  },
];
