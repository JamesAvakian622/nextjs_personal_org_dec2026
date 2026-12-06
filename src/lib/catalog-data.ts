import type {
  Category,
  PricingTier,
  Product,
  ProductImage,
  Spec,
  VehicleModel,
} from "@/lib/types";

function gallery(
  prefix: string,
  angle: string,
  detail: string,
  schematic: string,
): ProductImage[] {
  return [
    {
      id: `${prefix}-three-quarter`,
      group: "Angles",
      label: "Three-quarter",
      caption: angle,
    },
    {
      id: `${prefix}-profile`,
      group: "Angles",
      label: "Profile",
      caption: angle,
    },
    {
      id: `${prefix}-hardware`,
      group: "Details",
      label: "Hardware",
      caption: detail,
    },
    {
      id: `${prefix}-mounting`,
      group: "Schematics",
      label: "Mounting",
      caption: schematic,
    },
  ];
}

function tiers(price: number, labels: [string, string, string]): PricingTier[] {
  return [
    { label: labels[0], minQty: 1, price },
    { label: labels[1], minQty: 2, price: Math.round(price * 0.96) },
    { label: labels[2], minQty: 4, price: Math.round(price * 0.92) },
  ];
}

function specs(rows: Spec[]): Spec[] {
  return rows;
}

export const categories: Category[] = [
  {
    slug: "braking",
    name: "My Organizer",
    blurb: "Personal information and data.",
    order: 1,
    subcategories: [
      {
        slug: "expenses-and-incomes",
        name: "Expenses and Incomes",
        description: "Expenses and incomes for the month.",
      },
      {
        slug: "to-do-list",
        name: "To-Do List",
        description: "Things I need to do.",
      },
      {
        slug: "notes",
        name: "Notes",
        description: "Notes and reminders.",
      },
      {
        slug: "shopping-list",
        name: "Shopping List",
        description: "Items I need to buy.",
      },
      {
        slug: "contacts",
        name: "Contacts",
        description: "Contacts and addresses.",
      },
      {
        slug: "recipes",
        name: "Recipes",
        description: "Recipes and cooking instructions.",
      },
      {
        slug: "movies",
        name: "Movies",
        description: "Movies and TV shows I like to watch.",
      },
      {
        slug: "cars-and-motorcycles",
        name: "Cars and Motorcycles",
        description: "Cars and motorcycles I like to drive and ride.",
      },
      {
        slug: "plans",
        name: "Plans",
        description: "Plans and instructions for building and repairing vehicles.",
      },
    ],
    featured: {
      kicker: "Sable and Track",
      title: "Halcyon monoblock",
      productSlug: "halcyon-monoblock",
    },
  },
  {
    slug: "wheels",
    name: "My Inventory",
    blurb: "Items in my inventory.",
    order: 2,
    subcategories: [
      {
        slug: "youtube-videos",
        name: "YouTube Videos",
        description: "Videos I like to watch on YouTube.",
      },
      {
        slug: "instagram-posts",
        name: "Instagram Posts",
        description: "Posts I like to see on Instagram.",
      },
      {
        slug: "tiktok-videos",
        name: "TikTok Videos",
        description: "Videos I like to watch on TikTok.",
      },
      {
        slug: "facebook-posts",
        name: "Facebook Posts",
        description: "Posts I like to see on Facebook.",
      },
      {
        slug: "twitter-posts",
        name: "Twitter Posts",
        description: "Posts I like to see on Twitter.",
      },
      {
        slug: "linkedin-posts",
        name: "LinkedIn Posts",
        description: "Posts I like to see on LinkedIn.",
      },
      {
        slug: "pinterest-posts",
        name: "Pinterest Posts",
        description: "Posts I like to see on Pinterest.",
      },
      {
        slug: "reddit-posts",
        name: "Reddit Posts",
        description: "Posts I like to see on Reddit.",
      },
      {
        slug: "snapchat-posts",
        name: "Snapchat Posts",
        description: "Posts I like to see on Snapchat.",
      },
    ],
    featured: {
      kicker: "Coupe fitment",
      title: "Sable monoblock wheel",
      productSlug: "sable-forged-wheel",
    },
  },
  {
    slug: "professional",
    name: "Professionals",
    blurb: "Professionals and their projects.",
    order: 3,
    subcategories: [
      {
        slug: "lawyers",
        name: "Lawyers",
        description: "Lawyers and their clients.",
      },
      {
        slug: "doctors",
        name: "Doctors",
        description: "Doctors and their clients.",
      },
      {
        slug: "accountants",
        name: "Accountants",
        description: "Accountants and their clients.",
      },
      {
        slug: "dentists",
        name: "Dentists",
        description: "Dentists and their clients.",
      },
      {
        slug: "home-health-care-providers",
        name: "Home Health Care Providers",
        description: "Home health care providers and their clients.",
      },
      {
        slug: "nurses",
        name: "Nurses",
        description: "Nurses and their patients.",
      },
      {
        slug: "home-repairs",
        name: "Home Repairs",
        description: "Home repairers and their projects.",
      },
      {
        slug: "plumbers",
        name: "Plumbers",
        description: "Plumbers and their projects.",
      },
    ],
    featured: {
      kicker: "Ridge travel",
      title: "Field coil damper",
      productSlug: "field-coil-damper",
    },
  },
  {
    slug: "lighting",
    name: "My Home",
    blurb: "Items in my home.",
    order: 4,
    subcategories: [
      {
        slug: "vacation-plans",
        name: "Vacation Plans",
        description: "Plans and instructions for vacations.",
      },
      {
        slug: "home-improvement-plans",
        name: "Home Improvement Plans",
        description: "Plans and instructions for home improvement projects.",
      },
      {
        slug: "gardening-plans",
        name: "Gardening Plans",
        description: "Plans and instructions for gardening projects.",
      },
      {
        slug: "real-estate-plans",
        name: "Real Estate Plans",
        description: "Plans and instructions for real estate projects.",
      },
      {
        slug: "clothes",
        name: "Clothes",
        description: "Clothes and accessories I like to wear.",
      },
      {
        slug: "children",
        name: "Children",
        description: "Children and their activities.",
      },
      {
        slug: "pets",
        name: "Pets",
        description: "Pets and their owners.",
      },
      {
        slug: "markets",
        name: "Markets",
        description: "Markets and their products.",
      },
    ],
    featured: {
      kicker: "All lines",
      title: "Beacon projector",
      productSlug: "beacon-projector",
    },
  },
  {
    slug: "cabin",
    name: "Music and Images",
    blurb: "Music and images that I like to listen to and look at.",
    order: 5,
    subcategories: [
      {
        slug: "music",
        name: "Music",
        description: "Music I like to listen to.",
      },
      {
        slug: "images",
        name: "Images",
        description: "Images I like to look at.",
      },
    ],
    featured: {
      kicker: "Track cabin",
      title: "Saddle bolster",
      productSlug: "saddle-bolster",
    },
  },
  {
    slug: "exhaust",
    name: "Seasonal",
    blurb: "Items I like to do in different seasons of the year.",
    order: 6,
    subcategories: [
      {
        slug: "anniversaries",
        name: "Anniversaries",
        description: "Anniversaries and other holidays.",
      },
      {
        slug: "christmas-parties",
        name: "Christmas Parties",
        description: "Christmas parties and other holidays.",
      },
      {
        slug: "halloween-parties",
        name: "Halloween Parties",
        description: "Halloween parties and other holidays.",
      },
      {
        slug: "new-years-parties",
        name: "New Year's Parties",
        description: "New Year's parties and other holidays.",
      },
      {
        slug: "valentines-day-parties",
        name: "Valentine's Day Parties",
        description: "Valentine's Day parties and other holidays.",
      },
      {
        slug: "thanksgiving-parties",
        name: "Thanksgiving Parties",
        description: "Thanksgiving parties and other holidays.",
      },
    ],
    featured: {
      kicker: "Coupe heat",
      title: "Twin-scroll header",
      productSlug: "twin-scroll-header",
    },
  },
];

export const models: VehicleModel[] = [
  {
    slug: "ridge",
    name: "Ridge",
    kind: "Overland",
    blurb: "Long-travel wagon",
    order: 1,
  },
  {
    slug: "sable",
    name: "Sable",
    kind: "Coupe",
    blurb: "Grand tourer",
    order: 2,
  },
  {
    slug: "metro",
    name: "Metro",
    kind: "EV",
    blurb: "City electric",
    order: 3,
  },
  {
    slug: "track",
    name: "Track",
    kind: "Spec",
    blurb: "Closed course",
    order: 4,
  },
];

export const products: Product[] = [
  {
    slug: "halcyon-monoblock",
    title: "Halcyon monoblock caliper",
    summary:
      "Six opposed pistons in a single forging. The bridge stays narrow so a 19-inch Sable or Track wheel clears the bleeder.",
    price: 186000,
    categorySlug: "braking",
    subcategorySlug: "calipers",
    modelSlugs: ["sable", "track"],
    stock: 8,
    featured: true,
    pricingTiers: tiers(186000, ["Each", "Axle pair", "Car set"]),
    specs: specs([
      { label: "Pistons", value: "6, staggered" },
      { label: "Material", value: "Forged aluminum" },
      { label: "Rotor", value: "380 mm" },
      { label: "Finish", value: "Hard anodize" },
    ]),
    images: gallery(
      "halcyon",
      "Leading edge faces the rotor hat. The bleed nipple sits at twelve o'clock on Sable uprights.",
      "Bridge bolts are captive. Pad pins pull from the outboard side without dropping the caliper.",
      "Mounting ears are 180 mm center to center. Torque the radial bolts to 85 Nm.",
    ),
  },
  {
    slug: "ridge-stopper-kit",
    title: "Ridge stopper pad set",
    summary:
      "A ceramic compound for the Ridge and Metro. It holds a cold bite on the school run and does not dust the overland paint.",
    price: 42000,
    categorySlug: "braking",
    subcategorySlug: "pads",
    modelSlugs: ["ridge", "metro"],
    stock: 24,
    featured: false,
    pricingTiers: [
      { label: "Axle set", minQty: 1, price: 42000 },
      { label: "Both axles", minQty: 2, price: 39800 },
    ],
    specs: specs([
      { label: "Compound", value: "Ceramic, low dust" },
      { label: "Axle", value: "Front or rear" },
      { label: "Wear sensor", value: "Included" },
      { label: "Bedding", value: "Eight stops from 60" },
    ]),
    images: gallery(
      "stopper",
      "Chamfered leading edge. The shim is bonded, not clipped, so it stays quiet on Metro regen.",
      "Wear sensor pigtail exits the inboard ear. Route it behind the dust shield.",
      "Pad thickness new is 16 mm. Replace at 3 mm above the backing plate.",
    ),
  },
  {
    slug: "sable-forged-wheel",
    title: "Sable forged wheel",
    summary:
      "A 19-inch monoblock with a deep center. It clears the Halcyon caliper and keeps the Sable and Track offsets honest.",
    price: 98000,
    categorySlug: "wheels",
    subcategorySlug: "forged",
    modelSlugs: ["sable", "track"],
    stock: 12,
    featured: true,
    pricingTiers: tiers(98000, ["Each", "Pair", "Set of four"]),
    specs: specs([
      { label: "Size", value: "19 × 9.5" },
      { label: "Offset", value: "ET 32" },
      { label: "Bore", value: "66.6 mm" },
      { label: "Load", value: "690 kg" },
    ]),
    images: gallery(
      "sable-wheel",
      "Face is machined, barrel is forged. The valve sits between spokes two and three.",
      "Center cap snaps over five lug seats. Hub bore is left bare for the ring.",
      "Backpad is 28 mm. Confirm Halcyon clearance before a spacer.",
    ),
  },
  {
    slug: "overland-beadlock",
    title: "Overland beadlock",
    summary:
      "A ring-locked 17-inch for the Ridge. It holds a 22 psi trail pressure without peeling the bead off the outer shoulder.",
    price: 64000,
    categorySlug: "wheels",
    subcategorySlug: "beadlock",
    modelSlugs: ["ridge"],
    stock: 6,
    featured: false,
    pricingTiers: tiers(64000, ["Each", "Pair", "Set of four"]),
    specs: specs([
      { label: "Size", value: "17 × 8.5" },
      { label: "Ring bolts", value: "24" },
      { label: "Pressure", value: "22–38 psi" },
      { label: "Offset", value: "ET 10" },
    ]),
    images: gallery(
      "beadlock",
      "The ring sits proud of the rim flange. Start opposite bolts, then walk the star pattern.",
      "Bolt heads are captured in the ring. Replace any that round off.",
      "Torque the ring to 18 Nm in two passes. Recheck after the first heat cycle.",
    ),
  },
  {
    slug: "field-coil-damper",
    title: "Field coil damper",
    summary:
      "A remote-reservoir damper for Ridge travel and Sable fast-road. Sixteen clicks, published, from full soft.",
    price: 124000,
    categorySlug: "suspension",
    subcategorySlug: "dampers",
    modelSlugs: ["ridge", "sable"],
    stock: 10,
    featured: true,
    pricingTiers: tiers(124000, ["Each", "Axle pair", "Car set"]),
    specs: specs([
      { label: "Travel", value: "180 mm" },
      { label: "Clicks", value: "16" },
      { label: "Reservoir", value: "Remote, piggy hose" },
      { label: "Shaft", value: "14 mm steel" },
    ]),
    images: gallery(
      "field-coil",
      "Reservoir points rearward on the Ridge. On the Sable it tucks ahead of the subframe.",
      "The adjuster is the blue anodized knob at the shaft end. Click one is full soft.",
      "Eye-to-eye at ride height is 420 mm. Do not let the bump stop become the spring.",
    ),
  },
  {
    slug: "metro-air-spring",
    title: "Metro air spring",
    summary:
      "A sleeve spring that holds the Metro's battery mass level at the curb and drops 30 mm for the ferry ramp.",
    price: 89000,
    categorySlug: "suspension",
    subcategorySlug: "springs",
    modelSlugs: ["metro"],
    stock: 4,
    featured: false,
    pricingTiers: [
      { label: "Corner", minQty: 1, price: 89000 },
      { label: "Axle", minQty: 2, price: 86000 },
    ],
    specs: specs([
      { label: "Drop", value: "30 mm" },
      { label: "Pressure", value: "6–9 bar" },
      { label: "Sleeve", value: "Double convolute" },
      { label: "Sensor", value: "Height link included" },
    ]),
    images: gallery(
      "air-spring",
      "The sleeve collapses evenly. Keep it clear of the Metro's undertray by 12 mm.",
      "Airline fitting is a 4 mm push-to-connect on the top plate.",
      "Ride height is measured from the subframe bolt to the pinch weld, 210 mm.",
    ),
  },
  {
    slug: "beacon-projector",
    title: "Beacon projector pair",
    summary:
      "A low-beam cutoff that works on every My Personal Organizer line. The shield is filed, not a sticker, so the step stays sharp.",
    price: 56000,
    categorySlug: "lighting",
    subcategorySlug: "projectors",
    modelSlugs: ["ridge", "sable", "metro", "track"],
    stock: 18,
    featured: true,
    pricingTiers: [
      { label: "Pair", minQty: 1, price: 56000 },
      { label: "Pair plus spare", minQty: 2, price: 54000 },
    ],
    specs: specs([
      { label: "Beam", value: "ECE low, stepped" },
      { label: "Bulb", value: "LED module" },
      { label: "Lens", value: "Clear, 70 mm" },
      { label: "Draw", value: "28 W" },
    ]),
    images: gallery(
      "beacon",
      "Lens down, shield up. The cutoff should land flat on a wall at 7.6 m.",
      "The aiming screw is the brass wheel under the bowl. Clockwise raises the step.",
      "Mounting is a three-point ring, 90 mm bolt circle. Aim after the suspension settles.",
    ),
  },
  {
    slug: "track-light-bar",
    title: "Distance light bar",
    summary:
      "A narrow bar for the Ridge roof and the Track service road. Flood is the inner pods. Distance is the outer pair.",
    price: 74000,
    categorySlug: "lighting",
    subcategorySlug: "bars",
    modelSlugs: ["ridge", "track"],
    stock: 7,
    featured: false,
    pricingTiers: [{ label: "Bar", minQty: 1, price: 74000 }],
    specs: specs([
      { label: "Length", value: "820 mm" },
      { label: "Pods", value: "6" },
      { label: "Draw", value: "90 W" },
      { label: "Harness", value: "Relay, fused" },
    ]),
    images: gallery(
      "light-bar",
      "Outer pods are tightened two degrees in so the beams overlap at 40 m.",
      "Breather is the small port on the end cap. Leave it unpainted.",
      "Bracket slots accept a 30 mm roof rib. Torque the feet to 22 Nm.",
    ),
  },
  {
    slug: "saddle-bolster",
    title: "Saddle bolster",
    summary:
      "A leather seat with a high thigh wing for the Sable and Track. Rails are the stock pattern, so the belt stalk stays put.",
    price: 210000,
    categorySlug: "cabin",
    subcategorySlug: "seating",
    modelSlugs: ["sable", "track"],
    stock: 3,
    featured: false,
    pricingTiers: [
      { label: "Each", minQty: 1, price: 210000 },
      { label: "Pair", minQty: 2, price: 198000 },
    ],
    specs: specs([
      { label: "Cover", value: "Vegetable leather" },
      { label: "Foam", value: "Two density" },
      { label: "Rails", value: "Stock pattern" },
      { label: "Weight", value: "11.4 kg" },
    ]),
    images: gallery(
      "saddle",
      "The wing starts above the hip point. It does not block the Sable's belt path.",
      "Side release is a steel lever under the cushion. Pull straight, not up.",
      "Mounting holes match the stock riser, 320 mm by 380 mm.",
    ),
  },
  {
    slug: "metro-wheel-wrap",
    title: "Metro wheel wrap",
    summary:
      "A leather cap for the Metro rim. It slips the stock hub and leaves the horn contacts and the driver airbag clockspring alone.",
    price: 32000,
    categorySlug: "cabin",
    subcategorySlug: "trim",
    modelSlugs: ["metro"],
    stock: 15,
    featured: false,
    pricingTiers: [{ label: "Each", minQty: 1, price: 32000 }],
    specs: specs([
      { label: "Diameter", value: "365 mm" },
      { label: "Hide", value: "1.2 mm" },
      { label: "Stitch", value: "Saddle, navy" },
      { label: "Airbag", value: "Unchanged" },
    ]),
    images: gallery(
      "wrap",
      "Seam sits at six o'clock. The thumb pads land where the Metro spokes are widest.",
      "Lace runs inside the rim. Tuck the tail under the last crossing.",
      "Do not cover the horn contacts at three and nine. They sit 40 mm inboard of the rim.",
    ),
  },
  {
    slug: "twin-scroll-header",
    title: "Twin-scroll header",
    summary:
      "Equal primaries for the Sable and Track four-cylinder. The merge is clocked so the wastegate sees both pulses.",
    price: 168000,
    categorySlug: "exhaust",
    subcategorySlug: "headers",
    modelSlugs: ["sable", "track"],
    stock: 5,
    featured: false,
    pricingTiers: [{ label: "Each", minQty: 1, price: 168000 }],
    specs: specs([
      { label: "Primary", value: "41 mm" },
      { label: "Material", value: "321 stainless" },
      { label: "Flange", value: "12 mm" },
      { label: "Gasket", value: "Multi-layer, included" },
    ]),
    images: gallery(
      "header",
      "Runners one and four share a scroll. Two and three share the other.",
      "The wastegate port is the small tube on the collector. Clock it toward the firewall.",
      "Flange studs are M8. Tighten from the center outward to 28 Nm.",
    ),
  },
  {
    slug: "quiet-touring-muffler",
    title: "Quiet touring muffler",
    summary:
      "A straight-through case for the Ridge and Metro. It takes the drone out of the cabin at 110 without a valve.",
    price: 78000,
    categorySlug: "exhaust",
    subcategorySlug: "mufflers",
    modelSlugs: ["ridge", "metro"],
    stock: 9,
    featured: false,
    pricingTiers: [{ label: "Each", minQty: 1, price: 78000 }],
    specs: specs([
      { label: "Case", value: "Oval, 180 mm" },
      { label: "Inlet", value: "63 mm" },
      { label: "Packing", value: "Basalt" },
      { label: "Tip", value: "Brushed, single" },
    ]),
    images: gallery(
      "muffler",
      "Inlet is the longer neck. Hang it so the case clears the Ridge spare by 20 mm.",
      "The seam faces down. Packing inspection is the small rivet on the case end.",
      "Hanger span is 360 mm. Reuse the stock rubber if it is uncracked.",
    ),
  },
];

export function categoryBySlug(slug: string | undefined) {
  return categories.find((category) => category.slug === slug);
}

export function subcategoryBySlug(
  categorySlug: string | undefined,
  subcategorySlug: string | undefined,
) {
  const category = categoryBySlug(categorySlug);
  return category?.subcategories.find((item) => item.slug === subcategorySlug);
}

export function modelBySlug(slug: string | undefined) {
  return models.find((model) => model.slug === slug);
}

export function productBySlug(slug: string) {
  return products.find((product) => product.slug === slug);
}
