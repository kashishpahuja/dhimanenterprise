export const img = (id, w = 1200) =>
  `https://images.unsplash.com/photo-${id}?auto=format&fit=crop&w=${w}&q=75`;
const A = "1600585154340-be6161a56a0c",
  B = "1504307651254-35680f356dfd",
  C = "1497366216548-37526070297c";
const WOOD = "Wood & Furniture",
  METAL = "Metal & CNC Precision",
  SURF = "Surfaces & Ceilings",
  FIT = "Turnkey Fit-Outs";
export const categories = [WOOD, METAL, SURF, FIT];
export const services = [
  [
    "architectural-woodwork",
    "Architectural woodwork",
    WOOD,
    A,
    "Veneer, solid timber, MDF, plywood",
    "Panel sizing, edge banding, polishing",
  ],
  [
    "customised-furniture",
    "Customised furniture",
    WOOD,
    "1555041469-a586c61ea9bc",
    "Hardwood, veneer, upholstery",
    "Made-to-drawing joinery",
  ],
  [
    "interior-fit-outs",
    "Interior fit-outs",
    FIT,
    C,
    "Partitions, panelling, flooring",
    "Site measurement and installation",
  ],
  [
    "decorative-ceilings",
    "Decorative ceilings",
    SURF,
    "1618221195710-dd6b41faaea6",
    "Gypsum, metal, timber baffles",
    "Cove lighting integration",
  ],
  [
    "cnc-routing",
    "Precision CNC Routing & Machining",
    METAL,
    B,
    "Wood, acrylic, composite panels",
    "CNC routers, repeatable profiles",
  ],
  [
    "metal-fabrication",
    "Metal fabrication",
    METAL,
    "1504328345606-18bbc8c9d7d1",
    "Mild steel, stainless steel, aluminium",
    "Cutting, bending, welding",
  ],
  [
    "powder-coating",
    "In-house Powder Coating",
    METAL,
    B,
    "Steel and aluminium parts",
    "Pre-treatment, spray, oven curing",
  ],
  [
    "acrylic-stone-fabrication",
    "Acrylic & Engineered Stone Fabrication",
    SURF,
    "1556911220-bff31c812dba",
    "Acrylic solid surface, quartz",
    "Cutting, thermoforming, seamless joints",
  ],
  [
    "engineered-stone",
    "Engineered stone",
    SURF,
    "1600607687939-ce8a6c25118c",
    "Quartz-based slabs",
    "Counters, cladding, vanities",
  ],
].map(([slug, name, cat, id, materials, finishing]) => ({
  slug,
  name,
  cat,
  image: img(id, 900),
  materials,
  finishing,
}));
export const sectors = [
  "Aviation",
  "Institutional",
  "Commercial",
  "Hospitality",
  "Residential",
];
export const clients = [
  "Katia Builders",
  "Girdhari Lal Constructions Pvt. Ltd. (GLCPL)",
  "KV Group Global",
  "Architect Suri and Associates",
  "Makkar Group, Chandigarh",
  "Mubarakpur Farming Company",
  "ChicMic Studios",
  "GR Square",
  "AKM Resorts",
];
export const work = [
  ["Architectural interiors", A],
  ["Manufacturing & execution", B],
  ["Commercial fit-outs", C],
  ["CNC machining", "1504328345606-18bbc8c9d7d1"],
  ["Custom furniture", "1555041469-a586c61ea9bc"],
  ["Airport-scale interiors", "1436491865332-7a61a109cc05"],
];
export const phones = [
  ["+91 98144 09546", "+919814409546"],
  ["+91 90417 09546", "+919041709546"],
];
export const email = "dhimanjahanvi2@gmail.com";
export const tagline =
  "Designed with vision. Manufactured with precision. Executed with excellence.";
export const links = [
  ["Home", "/"],
  ["About Us", "/about"],
  ["Services & Capabilities", "/services"],
  ["Projects & Clients", "/about#clients"],
  ["Contact", "/contact"],
];
