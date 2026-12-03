import type { Category, CategorySlug, Product } from "@/lib/types";

export const categories: Category[] = [
  {
    slug: "tractors",
    name: "Four-Wheel Tractors",
    shortName: "Tractors",
    range: "25–300 HP",
    description:
      "Four-wheel tractors from 25 to 300 HP, specified for dryland, paddy, orchard and mixed farms.",
    intro:
      "Choose the horsepower, drive, PTO, tires and attachments that fit your market. We quote the configuration, not just a stock model.",
    image: "/images/products/sd254-sd304-sd354.webp",
    applications: ["Dryland", "Paddy", "Orchards", "Mixed farms"],
  },
  {
    slug: "implements",
    name: "Farm Implements",
    shortName: "Implements",
    range: "8 implement types",
    description:
      "Disc harrows, ploughs, seeders, trailers and loaders matched to your tractor, soil and crop.",
    intro:
      "Tell us the job — primary tillage, seedbed preparation, planting, transport or loading — and we will configure the implement and linkage for your tractor.",
    image: "/images/products/disc-harrow.webp",
    applications: ["Tillage", "Planting", "Transport", "Loading"],
  },
  {
    slug: "harvesters",
    name: "Corn Harvesters",
    shortName: "Harvesters",
    range: "13–65 HP",
    description:
      "Single- and double-row corn harvesters from 13 to 65 HP for small and mid-size fields, built for simple maintenance.",
    intro:
      "Mechanical drive, blade or horizontal rotary cutting and a compact footprint. Choose single-row for small or terraced fields, double-row for higher output.",
    image: "/images/products/double-row-corn-harvester.webp",
    applications: ["Small fields", "Terraced land", "Mid-size farms", "Contract work"],
  },
  {
    slug: "walking-tractors",
    name: "Walking Tractors",
    shortName: "Walking tractors",
    range: "8–22 HP",
    description:
      "101 and 151 two-wheel tractors from 8 to 22 HP, with attachments for paddy, terraces, orchards and narrow rows.",
    intro:
      "Compact power with a low operating cost. Match the 101 or 151 chassis with a paddy wheel, rotary tiller, plough, ridger or trailer for the job.",
    image: "/images/products/walking-tractor.webp",
    applications: ["Paddy", "Terraces", "Orchards", "Narrow rows"],
  },
  {
    slug: "micro-tillers",
    name: "Micro Tillers",
    shortName: "Micro tillers",
    range: "4.0 kW",
    description:
      "Light, compact 4.0 kW tillers for orchards, greenhouses, gardens and between rows.",
    intro:
      "Easy to transport, easy to start and simple to maintain. Shaft-drive and belt-drive versions for small plots and inter-row work where a four-wheel tractor cannot go.",
    image: "/images/products/micro-tiller.webp",
    applications: ["Orchards", "Greenhouses", "Gardens", "Inter-row tillage"],
  },
  {
    slug: "diesel-engines",
    name: "Diesel Engines",
    shortName: "Engines",
    range: "8–36 HP",
    description:
      "Single-cylinder diesel engines from 8 to 36 HP for walking tractors, tillers, pumps and other farm equipment.",
    intro:
      "Five series — ZR, ZS, L, R and YM — in air- or water-cooled configurations. Send the application and mounting details for a matched quote.",
    image: "/images/products/single-cylinder-diesel-engine.webp",
    applications: ["Walking tractors", "Tillers", "Pumps", "Farm equipment"],
  },
];

export const products: Product[] = [
  // ————— Tractors —————
  {
    slug: "sd254-sd304-sd354",
    category: "tractors",
    name: "SD254 / SD304 / SD354",
    model: "SD254 · SD304 · SD354",
    tagline: "Compact 4WD tractors for orchards, gardens and small farms.",
    description:
      "A three-model range from 25 to 35 HP with four-wheel drive, a mechanical transmission and a compact footprint. Built for narrow rows, orchards and small mixed farms where a larger tractor cannot work efficiently.",
    image: "/images/products/sd254-sd304-sd354.webp",
    hp: 25,
    hpLabel: "25–35 HP",
    specs: [
      { label: "Horsepower", value: "25 / 30 / 35 HP" },
      { label: "Rated engine power", value: "18.4 / 23 / 27.6 kW" },
      { label: "Drive", value: "4WD" },
      { label: "PTO", value: "540 / 720 rpm" },
      { label: "Shifts", value: "8 + 2" },
      { label: "Tires", value: "6.00-16 / 9.50-24" },
      { label: "Dimensions (L × W × H)", value: "3,350–3,400 × 960–1,560 × 960 mm" },
      { label: "Wheelbase", value: "1,200 mm" },
      { label: "Operating weight", value: "1,645–1,745 kg" },
      { label: "Max traction", value: "7.2 / 7.6 / 8 kN" },
      { label: "Speed range", value: "2.06–31.30 km/h forward · 2.71–12.52 reverse" },
      { label: "PTO spline", value: "6" },
    ],
    features: [
      "Compact footprint for orchards, greenhouses and narrow rows",
      "4WD traction for wet, sandy and uneven ground",
      "Mechanical transmission with 8 forward and 2 reverse gears",
      "PTO and rear linkage for matched implements",
    ],
    applications: ["Orchards", "Vegetable farms", "Greenhouses", "Small mixed farms"],
  },
  {
    slug: "sd604",
    category: "tractors",
    name: "SD604",
    model: "SD604",
    tagline: "A practical 60 HP workhorse for mixed farms.",
    description:
      "A 60 HP four-wheel-drive tractor for daily field work, transport and implement duty. A straightforward mechanical platform that is easy to service and a good fit for dealers serving mixed farms.",
    image: "/images/products/sd604.webp",
    hp: 60,
    hpLabel: "60 HP",
    specs: [
      { label: "Horsepower", value: "60 HP" },
      { label: "Rated engine power", value: "44.2 kW" },
      { label: "Drive", value: "4WD" },
      { label: "PTO", value: "540 / 720 rpm" },
      { label: "Shifts", value: "8 + 2" },
      { label: "Tires", value: "6.50-16 / 11.2-24" },
      { label: "Dimensions (L × W × H)", value: "3,670 × 1,620 × 2,450 mm" },
      { label: "Wheelbase", value: "1,985 mm" },
      { label: "Operating weight", value: "1,738 kg" },
      { label: "Max traction", value: "≥12 kN" },
      { label: "Speed range", value: "2.26–34.21 km/h forward · 2.10–31.86 reverse" },
      { label: "PTO spline", value: "6" },
    ],
    features: [
      "60 HP engine with a mechanical transmission",
      "4WD for traction in wet and loose soil",
      "Standard PTO and 3-point linkage",
      "Simple service access for dealer workshops",
    ],
    applications: ["Mixed farms", "Tillage", "Transport", "Implement duty"],
  },
  {
    slug: "sd704-sd804",
    category: "tractors",
    name: "SD704 / SD804",
    model: "SD704 · SD804",
    tagline: "70–80 HP tractors for tillage and heavy implement work.",
    description:
      "A two-model range for buyers who need more power than a compact tractor but want to keep the machine simple and serviceable. Suitable for disc harrows, ploughs, trailers and other implements.",
    image: "/images/products/sd704-sd804.webp",
    hp: 70,
    hpLabel: "70–80 HP",
    specs: [
      { label: "Horsepower", value: "70 / 80 HP" },
      { label: "Rated engine power", value: "51.8 / 58.8 kW" },
      { label: "Drive", value: "4WD" },
      { label: "PTO", value: "540 / 720 rpm" },
      { label: "Shifts", value: "8 + 2" },
      { label: "Tires", value: "8.3-24 / 14.9-30" },
      { label: "Dimensions (L × W × H)", value: "4,050 × 1,795 × 2,630 mm" },
      { label: "Wheelbase", value: "2,010 mm" },
      { label: "Operating weight", value: "3,139 kg" },
      { label: "Max traction", value: "≥12 kN" },
      { label: "Speed range", value: "2.26–34.21 km/h forward · 2.10–31.86 reverse" },
      { label: "PTO spline", value: "6" },
    ],
    features: [
      "70–80 HP for larger implements and trailers",
      "4WD with a mechanical transmission",
      "Matched PTO speed for standard implements",
      "A practical step up from compact tractors",
    ],
    applications: ["Tillage", "Planting", "Transport", "Mixed farms"],
  },
  {
    slug: "sd1204-sd1404",
    category: "tractors",
    name: "SD1204 / SD1404",
    model: "SD1204 · SD1404",
    tagline: "120–140 HP tractors for commercial farms and contractors.",
    description:
      "A higher-HP range for commercial farms, contractors and large-field work. A 16 + 8 transmission, 4WD and heavy-duty tires make it a fit for ploughs, harrows and trailers at scale.",
    image: "/images/products/sd1204-sd1404.webp",
    hp: 120,
    hpLabel: "120–140 HP",
    featured: true,
    specs: [
      { label: "Horsepower", value: "120 / 140 HP" },
      { label: "Rated engine power", value: "88.2 / 105 kW" },
      { label: "Drive", value: "4WD" },
      { label: "PTO", value: "760 / 850 rpm" },
      { label: "Shifts", value: "16 + 8" },
      { label: "Tires", value: "13.6-24 / 16.9-34" },
      { label: "Dimensions (L × W × H)", value: "4,450/5,130 × 2,220/2,250 × 2,860 mm" },
      { label: "Wheelbase", value: "2,210 / 2,620 mm" },
      { label: "Operating weight", value: "4,627–5,451 kg" },
      { label: "Max traction", value: "≥32 kN" },
      { label: "Speed range", value: "1.6–33.7 km/h forward · 2.4–34.7 reverse" },
      { label: "PTO spline", value: "6" },
    ],
    features: [
      "120–140 HP for commercial field work",
      "16 + 8 transmission for a wide speed range",
      "4WD and heavy-duty tires",
      "Stable platform for large implements and trailers",
    ],
    applications: ["Commercial farms", "Contract work", "Primary tillage", "Transport"],
  },
  {
    slug: "sd2204",
    category: "tractors",
    name: "SD2204",
    model: "SD2204",
    tagline: "220 HP four-wheel drive for large-scale tillage.",
    description:
      "A 220 HP tractor for large fields and heavy tillage. The 16 + 16 transmission and 4WD drivetrain are built for sustained implement work, with a PTO speed range for heavy-duty equipment.",
    image: "/images/products/sd2204.webp",
    hp: 220,
    hpLabel: "220 HP",
    specs: [
      { label: "Horsepower", value: "220 HP" },
      { label: "Rated engine power", value: "162 kW" },
      { label: "Drive", value: "4WD" },
      { label: "PTO", value: "540 / 1000 rpm" },
      { label: "Shifts", value: "16 + 16" },
      { label: "Dimensions (L × W × H)", value: "5,500 × 2,780/3,650 × 3,200 mm" },
      { label: "Wheelbase", value: "2,830 mm" },
      { label: "Front / rear tread", value: "1,720/1,820 or 1,980/2,100 · 1,700–2,500 mm" },
      { label: "Max traction", value: "≥39.4 kN" },
      { label: "Speed range", value: "3.14–30.53 km/h forward · 2.74–25.66 reverse" },
    ],
    features: [
      "220 HP for large-field tillage",
      "16 + 16 transmission",
      "4WD with heavy-duty tires",
      "Dual PTO speeds for different implements",
    ],
    applications: ["Large fields", "Heavy tillage", "Commercial farms", "Contract work"],
  },
  {
    slug: "sd3004",
    category: "tractors",
    name: "SD3004",
    model: "SD3004",
    tagline: "The top of the range: 300 HP for the heaviest jobs.",
    description:
      "Our largest four-wheel tractor at 300 HP. Built for broad-acre tillage and the heaviest implements, with an 18 + 6 transmission and 4WD for traction in demanding conditions.",
    image: "/images/products/sd3004.webp",
    hp: 300,
    hpLabel: "300 HP",
    featured: true,
    badge: "Flagship",
    specs: [
      { label: "Horsepower", value: "300 HP" },
      { label: "Rated engine power", value: "221 kW" },
      { label: "Drive", value: "4WD" },
      { label: "PTO", value: "540 / 1000 rpm" },
      { label: "Shifts", value: "18 + 6" },
      { label: "Dimensions (L × W × H)", value: "5,755 × 2,980/3,700 × 3,200 mm" },
      { label: "Wheelbase", value: "3,010 mm" },
      { label: "Front / rear tread", value: "1,900/2,000 or 2,100/2,200 · 1,850–3,350 mm" },
      { label: "Max traction", value: "≥67 kN" },
      { label: "Speed range", value: "3.14–30.53 km/h forward · 2.74–25.66 reverse" },
    ],
    features: [
      "300 HP for broad-acre tillage",
      "18 + 6 transmission",
      "4WD with a heavy-duty drivetrain",
      "Dual PTO speeds for large implements",
    ],
    applications: ["Broad-acre farms", "Heavy tillage", "Contract work", "Large implements"],
  },

  // ————— Implements —————
  {
    slug: "offset-disc-harrow",
    category: "implements",
    name: "Offset Disc Harrow",
    model: "Offset disc harrow",
    tagline: "Primary tillage for large fields and heavy residue.",
    description:
      "An offset disc harrow for primary and secondary tillage. The offset gang arrangement cuts and mixes crop residue, making it a practical first pass before seedbed preparation.",
    image: "/images/products/offset-disc-harrow.webp",
    featured: true,
    specs: [
      { label: "Type", value: "Offset disc harrow" },
      { label: "Mounting", value: "Tractor 3-point hitch" },
      { label: "Discs", value: "Replaceable" },
      { label: "Configuration", value: "Width and spacing made to order" },
    ],
    features: [
      "Offset gangs cut and mix crop residue",
      "Adjustable working depth",
      "Heavy-duty frame for primary tillage",
      "Matched to your tractor's HP and linkage",
    ],
    applications: ["Primary tillage", "Seedbed preparation", "Residue mixing", "Large fields"],
  },
  {
    slug: "disc-harrow",
    category: "implements",
    name: "Disc Harrow",
    model: "Disc harrow",
    tagline: "Secondary tillage and seedbed preparation.",
    description:
      "A disc harrow for breaking clods and preparing a level seedbed after primary tillage. Choose the working width and disc spacing for your soil and tractor.",
    image: "/images/products/disc-harrow.webp",
    specs: [
      { label: "Type", value: "Disc harrow" },
      { label: "Mounting", value: "Tractor 3-point hitch" },
      { label: "Discs", value: "Replaceable" },
      { label: "Configuration", value: "Width and spacing made to order" },
    ],
    features: [
      "Breaks clods and levels the seedbed",
      "Adjustable depth for different soils",
      "Replaceable discs and bearings",
      "Matched to your tractor's HP and linkage",
    ],
    applications: ["Seedbed preparation", "Secondary tillage", "Weed control", "Mixed farms"],
  },
  {
    slug: "disc-plough",
    category: "implements",
    name: "Disc Plough",
    model: "Disc plough",
    tagline: "Deep tillage for hard, dry or stony soil.",
    description:
      "A disc plough for tough conditions where a mouldboard plough may struggle. The rolling discs work through hard, dry or stony soil with less draft and fewer blockages.",
    image: "/images/products/disc-plough.webp",
    specs: [
      { label: "Type", value: "Disc plough" },
      { label: "Mounting", value: "Tractor 3-point hitch" },
      { label: "Discs", value: "Replaceable" },
      { label: "Configuration", value: "Bodies and spacing made to order" },
    ],
    features: [
      "Rolling discs for hard and stony ground",
      "Less blockage than a fixed plough in tough soil",
      "Adjustable depth and angle",
      "Matched to your tractor's HP and linkage",
    ],
    applications: ["Deep tillage", "Dryland", "Stony soil", "Primary tillage"],
  },
  {
    slug: "hydraulic-reversible-plough",
    category: "implements",
    name: "Hydraulic Reversible Plough",
    model: "Hydraulic reversible plough",
    tagline: "One-pass ploughing with hydraulic turnover.",
    description:
      "A reversible plough that turns the furrow in both directions, keeping the field level and reducing passes. Hydraulic turnover is controlled from the tractor seat.",
    image: "/images/products/hydraulic-reversible-plough.webp",
    specs: [
      { label: "Type", value: "Reversible plough" },
      { label: "Turnover", value: "Hydraulic" },
      { label: "Bodies", value: "Configured to your tractor" },
      { label: "Mounting", value: "3-point hitch" },
    ],
    features: [
      "Hydraulic turnover from the tractor seat",
      "Level ploughing in both directions",
      "Adjustable working width and depth",
      "Matched to your tractor's HP and linkage",
    ],
    applications: ["Primary tillage", "Level fields", "Mixed farms", "Contract work"],
  },
  {
    slug: "bottom-plough",
    category: "implements",
    name: "Bottom Plough",
    model: "Mouldboard plough",
    tagline: "Reliable furrow turning for conventional tillage.",
    description:
      "A mouldboard plough for conventional tillage and turning crop residue into the soil. A simple, proven implement for farms that prepare a clean seedbed.",
    image: "/images/products/bottom-plough.webp",
    specs: [
      { label: "Type", value: "Mouldboard plough" },
      { label: "Bodies", value: "Configured to your tractor" },
      { label: "Mounting", value: "3-point hitch" },
      { label: "Configuration", value: "Made to order" },
    ],
    features: [
      "Turns residue and weeds into the soil",
      "Simple, proven mouldboard design",
      "Adjustable depth",
      "Matched to your tractor's HP and linkage",
    ],
    applications: ["Conventional tillage", "Residue burial", "Seedbed preparation", "Mixed farms"],
  },
  {
    slug: "potato-seeder",
    category: "implements",
    name: "Potato Seeder",
    model: "Potato seeder",
    tagline: "Consistent spacing and depth for potato planting.",
    description:
      "A tractor-mounted potato seeder for planting at a consistent depth and spacing. Configure the row count and hopper for your field and tractor.",
    image: "/images/products/potato-seeder.webp",
    specs: [
      { label: "Type", value: "Potato seeder" },
      { label: "Rows", value: "Configured to your tractor" },
      { label: "Hopper", value: "Made to order" },
      { label: "Mounting", value: "3-point hitch" },
    ],
    features: [
      "Consistent seed spacing and depth",
      "Adjustable planting rate",
      "Tractor-mounted for small and mid-size fields",
      "Configured to your row spacing",
    ],
    applications: ["Potato farms", "Vegetable farms", "Contract planting", "Small farms"],
  },
  {
    slug: "farm-trailer",
    category: "implements",
    name: "Farm Trailer",
    model: "Tractor-drawn trailer",
    tagline: "Move harvest, inputs and equipment around the farm.",
    description:
      "A tractor-drawn trailer for harvest, fertilizer, implements and general farm transport. Choose the capacity, sides and tires for your roads and fields.",
    image: "/images/products/farm-trailer.webp",
    specs: [
      { label: "Type", value: "Tractor-drawn trailer" },
      { label: "Capacity", value: "Made to order" },
      { label: "Tires", value: "Pneumatic" },
      { label: "Brakes", value: "Configured" },
    ],
    features: [
      "Tractor-drawn for farm roads and fields",
      "Capacity and sides configured to your load",
      "Pneumatic tires for rough ground",
      "Simple maintenance and spare parts",
    ],
    applications: ["Harvest transport", "Fertilizer", "Equipment", "General farm use"],
  },
  {
    slug: "front-loader-backhoe",
    category: "implements",
    name: "Front Loader & Backhoe",
    model: "Loader + backhoe",
    tagline: "One tractor, two jobs: loading and digging.",
    description:
      "A front loader and backhoe combination for loading, digging, trenching and site work. Mounting and hydraulics are matched to your tractor.",
    image: "/images/products/front-loader-backhoe.webp",
    specs: [
      { label: "Type", value: "Front loader + backhoe" },
      { label: "Mounting", value: "Tractor-specific" },
      { label: "Hydraulics", value: "Tractor system" },
      { label: "Bucket / backhoe", value: "Configured" },
    ],
    features: [
      "Front loader for loading and handling",
      "Backhoe for digging and trenching",
      "Tractor-specific mounting",
      "Configured bucket and backhoe sizes",
    ],
    applications: ["Loading", "Digging", "Trenching", "Farm construction"],
  },

  // ————— Harvesters —————
  {
    slug: "single-row-corn-harvester",
    category: "harvesters",
    name: "Single-Row Corn Harvester",
    model: "GJL-1",
    tagline: "Compact single-row harvesting in 13 HP and 25 HP versions.",
    description:
      "A single-row corn harvester for small farms and terraced land. Two power options — 13 HP and 25 HP — with a compact body, blade-rotation cutting and a simple mechanical drive.",
    image: "/images/products/single-row-corn-harvester.webp",
    hp: 13,
    hpLabel: "13–25 HP",
    specs: [
      { label: "Rows", value: "1" },
      { label: "Rated power", value: "9.92 kW (13 HP) / 19 kW (25 HP)" },
      { label: "Dimensions (L × W × H)", value: "3,000 × 850 × 1,100 mm / 3,650 × 1,000 × 1,270 mm" },
      { label: "Working range", value: "400–500 mm / 650 mm" },
      { label: "Cutting mechanism", value: "Blade rotation" },
      { label: "Tire", value: "6.0-16 / 6.0-12" },
      { label: "Weight (typical)", value: "1,450 kg / 980 kg" },
      { label: "Productivity", value: "0.067 / 0.05–0.12 hm²/h" },
      { label: "Rated speed", value: "2,300 / 2,200 rpm" },
      { label: "Configuration", value: "Made to order" },
    ],
    features: [
      "Single-row design for small and terraced fields",
      "13 HP and 25 HP power options",
      "Blade-rotation cutting",
      "Compact body for narrow field access",
    ],
    applications: ["Small corn fields", "Terraced land", "Mixed farms", "Contract harvesting"],
  },
  {
    slug: "double-row-corn-harvester",
    category: "harvesters",
    name: "Double-Row Corn Harvester",
    model: "GJL-2",
    tagline: "Double-row harvesting in 45 HP and 65 HP versions.",
    description:
      "A double-row corn harvester for mid-size fields and contract work. Two power options — 45 HP and 65 HP — with horizontal rotary cutting, a wider working range and hydraulic steering.",
    image: "/images/products/double-row-corn-harvester.webp",
    hp: 45,
    hpLabel: "45–65 HP",
    featured: true,
    specs: [
      { label: "Rows", value: "2" },
      { label: "Rated power", value: "33.09 kW (45 HP) / 48 kW (65 HP)" },
      { label: "Dimensions (L × W × H)", value: "4,903 × 1,585 × 2,640 mm / 5,000 × 1,500 × 2,700 mm" },
      { label: "Working range", value: "1,130 / 1,155 mm" },
      { label: "Cutting mechanism", value: "Horizontal rotary cutting" },
      { label: "Tire", value: "6.0-16 / 6.00-16" },
      { label: "Weight (typical)", value: "2,900 / 2,950 kg" },
      { label: "Productivity", value: "0.15–0.25 / 0.05–0.25 hm²/h" },
      { label: "Rated speed", value: "2,300 / 2,400 rpm" },
      { label: "Configuration", value: "Made to order" },
    ],
    features: [
      "Double-row cutting for higher output",
      "45 HP and 65 HP power options",
      "Horizontal rotary cutting",
      "Export packing and spare-parts kit",
    ],
    applications: ["Mid-size fields", "Contract harvesting", "Corn farms", "Dealer stock"],
  },

  // ————— Walking tractors —————
  {
    slug: "walking-tractor",
    category: "walking-tractors",
    name: "Walking Tractor",
    model: "GJL-WT",
    tagline: "101 and 151 chassis, matched to 8–22 HP.",
    description:
      "A two-wheel walking tractor in 101 and 151 chassis versions, matched to 8–13 HP and 15–22 HP engines. Pair it with a rotary tiller, plough, ridger, trailer or paddy wheel for the job.",
    image: "/images/products/walking-tractor.webp",
    hp: 8,
    hpLabel: "8–22 HP",
    specs: [
      { label: "Chassis", value: "101 / 151" },
      { label: "Match horsepower", value: "8–13 HP / 15–22 HP" },
      { label: "Rated traction", value: "1,700 N / 2,400 N" },
      { label: "Dimensions (L × W × H)", value: "2,170 × 890 × 1,150 mm / 2,680 × 960 × 1,250 mm" },
      { label: "Weight", value: "150 kg / 160 kg" },
      { label: "Tire", value: "6.00-12" },
      { label: "Wheel tread", value: "640–680 mm / 580–800 mm" },
      { label: "Clutch", value: "Friction disc / double friction disc" },
      { label: "Configuration", value: "Made to order" },
    ],
    features: [
      "101 and 151 chassis options",
      "8–22 HP engine range",
      "Low operating cost and simple maintenance",
      "Attachments for paddy, tillage and transport",
    ],
    applications: ["Paddy", "Terraces", "Orchards", "Narrow rows"],
  },
  {
    slug: "walking-tractor-attachments",
    category: "walking-tractors",
    name: "Walking Tractor Attachments",
    model: "GJL-WT attachments",
    tagline: "Rotary tillers, ploughs, paddy wheels and trailers.",
    description:
      "A range of attachments for 101 and 151 walking tractors, including rotary tillers, single and double ploughs, a double disc plough, a ditching tool, a trailer and paddy wheels. Tell us your chassis and we will confirm compatibility.",
    image: "/images/products/walking-tractor-attachments.webp",
    hpLabel: "101 / 151",
    specs: [
      { label: "101 rotary tiller", value: "Seedbed preparation" },
      { label: "151 rotary tiller", value: "Seedbed preparation" },
      { label: "Ditching tool", value: "Drainage and trenches" },
      { label: "Single / double plough", value: "Primary tillage" },
      { label: "Double disc plough", value: "Tillage on harder ground" },
      { label: "Trailer", value: "Farm transport" },
      { label: "Paddy wheel", value: "Wet-field traction" },
      { label: "Configuration", value: "Made to order" },
    ],
    features: [
      "Attachments for 101 and 151 chassis",
      "Rotary tillage, ploughing, ridging and transport",
      "Paddy wheels for wet fields",
      "Simple pin-and-bolt mounting",
    ],
    applications: ["Paddy", "Tillage", "Ridging", "Transport"],
  },

  // ————— Micro tillers —————
  {
    slug: "micro-tiller",
    category: "micro-tillers",
    name: "Micro Tiller",
    model: "GJL-MT",
    tagline: "Two 4.0 kW micro tillers for orchards, paddy edges and greenhouses.",
    description:
      "A walk-behind micro tiller for orchards, greenhouses, gardens and inter-row work. Two 4.0 kW models: a 170 shaft-coupling unit and a belt-drive unit, both with adjustable handles and attachments for tilling, ridging and trenching.",
    image: "/images/products/micro-tiller.webp",
    gallery: [
      "/images/products/micro-tiller.webp",
      "/images/products/micro-tiller-2.webp",
    ],
    featured: true,
    hpLabel: "4.0 kW",
    specs: [
      { label: "Type", value: "Walk-behind micro tiller" },
      { label: "Engine", value: "4.0 kW single-cylinder · 3,600 rpm" },
      { label: "Models", value: "170 shaft-drive / belt-drive" },
      { label: "Dimensions (L × W × H)", value: "1,520 × 650 × 960 mm / 1,400 × 750 × 950 mm" },
      { label: "Transmission", value: "Through-drive / belt drive" },
      { label: "Clutch", value: "Friction plate / tension type, normally open" },
      { label: "Tilling width", value: "250 mm (170 model)" },
      { label: "Trenching width", value: "140 mm (170 model)" },
      { label: "Handle adjustment", value: "270° horizontal / 45° vertical (belt model)" },
      { label: "Configuration", value: "Made to order" },
    ],
    features: [
      "4.0 kW single-cylinder engine",
      "Shaft-drive and belt-drive versions",
      "Adjustable handle for orchard and terrace work",
      "Tilling, ridging, weeding and trenching attachments",
    ],
    applications: ["Orchards", "Greenhouses", "Paddy edges", "Inter-row tillage"],
  },

  // ————— Engines —————
  {
    slug: "single-cylinder-diesel-engine",
    category: "diesel-engines",
    name: "Single-Cylinder Diesel Engine",
    model: "GJL-DE",
    tagline: "8–36 HP across ZR, ZS, L, R and YM series.",
    description:
      "Single-cylinder diesel engines for walking tractors, tillers, pumps, generators and processing equipment. Five series — ZR, ZS, L, R and YM — cover 8–36 HP in air- and water-cooled configurations.",
    image: "/images/products/single-cylinder-diesel-engine.webp",
    hp: 8,
    hpLabel: "8–36 HP",
    specs: [
      { label: "Type", value: "Single-cylinder, horizontal, 4-stroke" },
      { label: "Series", value: "ZR / ZS / L / R / YM" },
      { label: "Power range", value: "8–36 HP" },
      { label: "Combustion", value: "Direct injection / swirl chamber" },
      { label: "Cooling", value: "Air- or water-cooled, model dependent" },
      { label: "Applications", value: "Walking tractors, pumps, generators, mills" },
      { label: "Configuration", value: "Made to order" },
    ],
    features: [
      "8–36 HP across five engine series",
      "Direct injection or swirl-chamber combustion",
      "Air- and water-cooled options",
      "Replacement and new-build applications",
    ],
    applications: ["Walking tractors", "Water pumps", "Generators", "Mills & threshers"],
  },
];

export const categoryBySlug = new Map(categories.map((c) => [c.slug, c]));
export const productBySlug = new Map(products.map((p) => [p.slug, p]));

export function getCategory(slug: string): Category | undefined {
  return categoryBySlug.get(slug as CategorySlug);
}

export function getProduct(slug: string): Product | undefined {
  return productBySlug.get(slug);
}

export function getProductsByCategory(slug: string): Product[] {
  return products.filter((p) => p.category === slug);
}

export const featuredProducts = products.filter((p) => p.featured);

export function productHref(product: Product): string {
  return `/products/${product.category}/${product.slug}/`;
}

export function categoryHref(category: Category): string {
  return `/products/${category.slug}/`;
}
