// Product images - existing
import feedingBottleWide1 from "@/assets/products/feeding-bottle-wide-1.jpg";
import feedingBottleWide2 from "@/assets/products/feeding-bottle-wide-2.jpg";
import feedingBottleCurvy from "@/assets/products/feeding-bottle-curvy.jpg";
import siliconeNippleStd from "@/assets/products/silicone-nipple-std.jpg";
import siliconeNippleWide from "@/assets/products/silicone-nipple-wide.jpg";
import nippleShield from "@/assets/products/nipple-shield.jpg";
import bottleBrush from "@/assets/products/bottle-brush.jpg";
import breastPump from "@/assets/products/breast-pump.jpg";
import siliconeTeether from "@/assets/products/silicone-teether.jpg";
import waterTeether from "@/assets/products/water-teether.jpg";
import feedingBowl from "@/assets/products/feeding-bowl.jpg";
import feedingPlate from "@/assets/products/feeding-plate.jpg";
import pacifier from "@/assets/products/pacifier.jpg";
import socketCover from "@/assets/products/socket-cover.jpg";
import powderPuff from "@/assets/products/powder-puff.jpg";

// Product images - new from catalogue 2
import feedingBottleCurvy60ml from "@/assets/products/feeding-bottle-curvy-60ml.jpg";
import glassFeedingBottle from "@/assets/products/glass-feeding-bottle.jpg";
import feedingBottleWideColored from "@/assets/products/feeding-bottle-wide-colored.jpg";
import dolphinSipper from "@/assets/products/dolphin-sipper.jpg";
import sipper2in1 from "@/assets/products/sipper-2in1.jpg";
import softSpoutSipper from "@/assets/products/soft-spout-sipper.jpg";
import sipper2in1_300ml from "@/assets/products/sipper-2in1-300ml.jpg";
import hardSpoutSipper from "@/assets/products/hard-spout-sipper.jpg";
import siliconeTeetherAnimal from "@/assets/products/silicone-teether-animal.jpg";
import waterTeetherFruit from "@/assets/products/water-teether-fruit.jpg";
import babyTumbler from "@/assets/products/baby-tumbler.jpg";
import fruitNibbler from "@/assets/products/fruit-nibbler.jpg";
import siliconeSpoutStd from "@/assets/products/silicone-spout-std.jpg";
import siliconeSpoutWide from "@/assets/products/silicone-spout-wide.jpg";
import babyNailClipper from "@/assets/products/baby-nail-clipper.jpg";

import type { Product } from "@/components/products/ProductCard";

export const feedingBottles: Product[] = [
  {
    name: "Standard Feeding Bottle – 125 ml",
    features: ["Anti-colic venting system", "Ergonomic grip design"],
    material: "BPA-free polypropylene",
    age: "0–6 months",
    image: feedingBottleCurvy,
  },
  {
    name: "Wide Neck Feeding Bottle – 250 ml",
    features: ["Wide-neck opening for easy cleaning", "Graduated volume markings"],
    material: "BPA-free polypropylene",
    age: "6–18 months",
    image: feedingBottleWide1,
  },
  {
    name: "Wide Neck Feeding Bottle – 150 ml",
    features: ["Natural-flow nipple compatibility", "Leak-resistant cap"],
    material: "BPA-free polypropylene with silicone nipple",
    age: "0–12 months",
    image: feedingBottleWide2,
  },
  {
    name: "Curvy Feeding Bottle – 60 ml",
    features: ["Compact size for newborns", "Fun animal character prints"],
    material: "BPA-free polypropylene",
    age: "0–3 months",
    image: feedingBottleCurvy60ml,
  },
  {
    name: "Glass Feeding Bottle – 250 ml / 125 ml / 60 ml",
    features: ["Borosilicate glass construction", "Available in 3 sizes"],
    material: "Heat-resistant borosilicate glass",
    age: "0–18 months",
    image: glassFeedingBottle,
  },
  {
    name: "Wide Neck Feeding Bottle – Colored",
    features: ["Vibrant translucent colors", "Ergonomic waist-grip shape"],
    material: "BPA-free PPSU",
    age: "0–12 months",
    image: feedingBottleWideColored,
  },
];

export const breastPumps: Product[] = [
  {
    name: "Manual Breast Pump – Std Neck",
    features: ["Strong suction design", "125 ml bottle capacity"],
    material: "BPA-free polypropylene with silicone cushion",
    age: "For nursing mothers",
    image: breastPump,
  },
];

export const sipperBottles: Product[] = [
  {
    name: "Dolphin Soft Spout Sipper – 250 ml / 150 ml",
    features: ["Soft spout for gentle transition", "Non-spill design with handles"],
    material: "BPA-free polypropylene with silicone spout",
    age: "6 months and above",
    image: dolphinSipper,
  },
  {
    name: "2 In 1 Sipper Bottle – 300 ml / 190 ml",
    features: ["Converts from straw to nipple", "Easy-grip handles"],
    material: "BPA-free polypropylene",
    age: "6 months and above",
    image: sipper2in1,
  },
  {
    name: "Soft Spout Sipper Bottle – 300 ml",
    features: ["Ergonomic twin handles", "Leak-proof soft spout"],
    material: "BPA-free polypropylene",
    age: "6 months and above",
    image: softSpoutSipper,
  },
  {
    name: "2 In 1 Sipper Bottle – 300 ml",
    features: ["Dual-function spout & straw", "Fun colorful design"],
    material: "BPA-free polypropylene",
    age: "9 months and above",
    image: sipper2in1_300ml,
  },
  {
    name: "Hard Spout Sipper Bottle – 200 ml",
    features: ["Durable hard spout", "Compact cup design with handles"],
    material: "BPA-free polypropylene",
    age: "12 months and above",
    image: hardSpoutSipper,
  },
];

export const nipples: Product[] = [
  {
    name: "Standard Silicone Nipple",
    features: ["Available in Small, Medium & Large", "Anti-collapse design"],
    material: "Medical-grade silicone",
    age: "0–12 months",
    image: siliconeNippleStd,
  },
  {
    name: "Wide Neck Silicone Nipple",
    features: ["Natural latch-on shape", "Consistent flow rate"],
    material: "Medical-grade silicone",
    age: "0–12 months",
    image: siliconeNippleWide,
  },
  {
    name: "Silicone Protective Nipple Shield",
    features: ["Comes with protective case", "Ultra-thin silicone construction"],
    material: "Medical-grade silicone",
    age: "For nursing mothers",
    image: nippleShield,
  },
  {
    name: "Standard Silicone Spout",
    features: ["Fits standard neck bottles", "Smooth transition from nipple"],
    material: "Medical-grade silicone",
    age: "6 months and above",
    image: siliconeSpoutStd,
  },
  {
    name: "Silicone Spout – Wide Neck",
    features: ["Fits wide neck bottles", "Soft-flow design"],
    material: "Medical-grade silicone",
    age: "6 months and above",
    image: siliconeSpoutWide,
  },
];

export const teethers: Product[] = [
  {
    name: "Silicone Baby Teether",
    features: ["Fun animal shapes", "Textured surfaces for gum relief"],
    material: "Food-grade silicone",
    age: "3 months and above",
    image: siliconeTeether,
  },
  {
    name: "Silicone Teether – Animal Shapes",
    features: ["4 unique animal designs", "Easy-grip handles with textured edges"],
    material: "Food-grade silicone",
    age: "3 months and above",
    image: siliconeTeetherAnimal,
  },
  {
    name: "Water Filled Teether – Multi Color",
    features: ["Cooling relief when refrigerated", "Easy-grip ring handle"],
    material: "BPA-free plastic with purified water fill",
    age: "3 months and above",
    image: waterTeether,
  },
  {
    name: "Water Filled Teether – Fruit Shapes",
    features: ["Fun fruit & animal designs", "Soothing cooling effect"],
    material: "BPA-free plastic with purified water fill",
    age: "3 months and above",
    image: waterTeetherFruit,
  },
];

export const feedingAccessories: Product[] = [
  {
    name: "Baby Feeding Bowl – 2 Pcs",
    features: ["Stackable design", "Microwave & dishwasher safe"],
    material: "BPA-free polypropylene",
    age: "6 months and above",
    image: feedingBowl,
  },
  {
    name: "Baby Feeding Plate – 2 Pcs",
    features: ["Divided sections for portion control", "Non-slip base"],
    material: "BPA-free polypropylene",
    age: "6 months and above",
    image: feedingPlate,
  },
  {
    name: "Baby Tumbler – 3 Pcs",
    features: ["Stackable colorful cups", "Perfect for learning to drink"],
    material: "BPA-free polypropylene",
    age: "6 months and above",
    image: babyTumbler,
  },
  {
    name: "Baby Bottle Brush",
    features: ["Dual brush set for bottle & nipple", "Durable twisted-wire handle"],
    material: "Nylon bristles with PP handle",
    age: "All ages",
    image: bottleBrush,
  },
  {
    name: "Fruit & Food Nibbler",
    features: ["Safe silicone mesh pouch", "Fun animal-shaped handles"],
    material: "BPA-free PP with food-grade silicone mesh",
    age: "6 months and above",
    image: fruitNibbler,
  },
];

export const pacifiers: Product[] = [
  {
    name: "Baby Pacifier – Orthodontic & Rounded",
    features: ["Available in orthodontic & rounded shapes", "BPA-free shield design"],
    material: "Medical-grade silicone with PP shield",
    age: "0–12 months",
    image: pacifier,
  },
];

export const oralHygiene: Product[] = [
  {
    name: "Baby Oral Brush",
    features: ["Soft bristle design for gentle cleaning", "Ergonomic parent-grip handle"],
    material: "Food-grade silicone bristles with PP handle",
    age: "6 months and above",
    image: bottleBrush,
  },
];

export const babySafety: Product[] = [
  {
    name: "Safety Electric Socket Plug Cover Guards",
    features: ["Child-proof design", "Easy insert & remove for adults"],
    material: "Durable ABS plastic",
    age: "All ages",
    image: socketCover,
  },
];

export const babyCare: Product[] = [
  {
    name: "Baby Powder Puff",
    features: ["Ultra-soft puff material", "Compact storage case"],
    material: "Soft cotton puff with PP case",
    age: "0 months and above",
    image: powderPuff,
  },
  {
    name: "Baby Nail Clipper",
    features: ["Safe rounded tip design", "Fun printed patterns"],
    material: "Stainless steel with PP handle",
    age: "0 months and above",
    image: babyNailClipper,
  },
];
