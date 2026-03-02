import { Link } from "react-router-dom";
import productsHeroBg from "@/assets/products-hero-bg.jpg";
import { Baby, Droplets, SmilePlus, ShieldCheck, Heart, Utensils, Shield, Sparkles } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";

// Product images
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

/* ── Shared types & components ── */

import CategorySection from "@/components/products/CategorySection";

/* ------------------------------------------------------------------ */
/*  PRODUCT DATA                                                       */
/* ------------------------------------------------------------------ */

const feedingBottles = [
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
];

const breastPumps = [
  {
    name: "Manual Breast Pump – Std Neck",
    features: ["Strong suction design", "125 ml bottle capacity"],
    material: "BPA-free polypropylene with silicone cushion",
    age: "For nursing mothers",
    image: breastPump,
  },
];

const nipples = [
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
];

const teethers = [
  {
    name: "Silicone Baby Teether",
    features: ["Fun animal shapes", "Textured surfaces for gum relief"],
    material: "Food-grade silicone",
    age: "3 months and above",
    image: siliconeTeether,
  },
  {
    name: "Water Filled Teether – Multi Color",
    features: ["Cooling relief when refrigerated", "Easy-grip ring handle"],
    material: "BPA-free plastic with purified water fill",
    age: "3 months and above",
    image: waterTeether,
  },
];

const feedingAccessories = [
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
    name: "Baby Bottle Brush",
    features: ["Dual brush set for bottle & nipple", "Durable twisted-wire handle"],
    material: "Nylon bristles with PP handle",
    age: "All ages",
    image: bottleBrush,
  },
];

const pacifiers = [
  {
    name: "Baby Pacifier – Orthodontic & Rounded",
    features: ["Available in orthodontic & rounded shapes", "BPA-free shield design"],
    material: "Medical-grade silicone with PP shield",
    age: "0–12 months",
    image: pacifier,
  },
];

const oralHygiene = [
  {
    name: "Baby Oral Brush",
    features: ["Soft bristle design for gentle cleaning", "Ergonomic parent-grip handle"],
    material: "Food-grade silicone bristles with PP handle",
    age: "6 months and above",
    image: bottleBrush,
  },
];

const babySafety = [
  {
    name: "Safety Electric Socket Plug Cover Guards",
    features: ["Child-proof design", "Easy insert & remove for adults"],
    material: "Durable ABS plastic",
    age: "All ages",
    image: socketCover,
  },
];

const babyCare = [
  {
    name: "Baby Powder Puff",
    features: ["Ultra-soft puff material", "Compact storage case"],
    material: "Soft cotton puff with PP case",
    age: "0 months and above",
    image: powderPuff,
  },
];

/* ------------------------------------------------------------------ */
/*  PAGE                                                               */
/* ------------------------------------------------------------------ */

const allCategories = [
  "Feeding Bottles", "Breast Pumps", "Nipples", "Teethers",
  "Feeding Accessories", "Pacifiers", "Oral Hygiene", "Baby Safety", "Baby Care",
];

const Products = () => {
  return (
    <>
      {/* HERO */}
      <section className="relative min-h-[420px] md:min-h-[500px] overflow-hidden flex items-center justify-end">
        <div className="absolute inset-0 overflow-hidden">
          <img src={productsHeroBg} alt="" className="page-hero-img" />
        </div>
        <div className="relative z-10 w-full max-w-md px-6 py-20 text-right md:px-10 md:py-28 lg:pr-[80px] lg:pl-0">
          <h1 className="font-display text-3xl font-bold tracking-tight text-primary md:text-5xl drop-shadow-md">
            Our Products
          </h1>
          <p className="mt-4 text-lg text-primary/70 drop-shadow-sm">
            Precision-manufactured infant feeding and baby care solutions.
          </p>
          <div className="mt-6 flex flex-wrap justify-end gap-2">
            {allCategories.map((label) => (
              <Badge key={label} variant="secondary" className="px-3 py-1 text-xs shadow-sm">
                {label}
              </Badge>
            ))}
          </div>
        </div>
      </section>

      {/* FEEDING BOTTLES */}
      <CategorySection
        icon={Baby}
        title="Feeding Bottles"
        description="Our feeding bottles are engineered for safe and comfortable feeding. Designed with durability and ease of use in mind, they support natural feeding flow and long-term reliability."
        products={feedingBottles}
      />

      {/* BREAST PUMPS */}
      <CategorySection
        icon={Heart}
        title="Breast Pumps"
        description="Designed for comfort and efficiency, our manual breast pumps provide strong suction with ergonomic design to support nursing mothers."
        products={breastPumps}
        bg="bg-secondary"
      />

      {/* NIPPLES */}
      <CategorySection
        icon={Droplets}
        title="Nipples & Shields"
        description="Manufactured using precision molding techniques, our nipples and shields are crafted for safety, softness, and reliable performance."
        products={nipples}
      />

      {/* TEETHERS */}
      <CategorySection
        icon={SmilePlus}
        title="Teethers"
        description="Safe and soothing teethers designed to provide relief during teething. Available in fun shapes and cooling water-filled options."
        products={teethers}
        bg="bg-secondary"
      />

      {/* FEEDING ACCESSORIES */}
      <CategorySection
        icon={Utensils}
        title="Feeding Accessories"
        description="Complete your baby feeding setup with our range of bowls, plates, and bottle brushes — all designed for safety and convenience."
        products={feedingAccessories}
      />

      {/* PACIFIERS */}
      <CategorySection
        icon={Baby}
        title="Pacifiers"
        description="Available in orthodontic and rounded styles, our pacifiers are designed to soothe and comfort babies safely."
        products={pacifiers}
        bg="bg-secondary"
      />

      {/* ORAL HYGIENE */}
      <CategorySection
        icon={SmilePlus}
        title="Oral Hygiene"
        description="Our baby oral hygiene products are designed to introduce safe and gentle early dental care."
        products={oralHygiene}
      />

      {/* BABY SAFETY */}
      <CategorySection
        icon={Shield}
        title="Baby Safety"
        description="Keep your little ones safe with our range of child-proofing products designed for everyday home safety."
        products={babySafety}
        bg="bg-secondary"
      />

      {/* BABY CARE */}
      <CategorySection
        icon={Sparkles}
        title="Baby Care"
        description="Gentle everyday care products designed with the softest materials for your baby's delicate skin."
        products={babyCare}
      />

      {/* QUALITY ASSURANCE */}
      <section className="bg-accent py-20 md:py-28">
        <div className="container mx-auto max-w-3xl space-y-6 text-center">
          <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-card shadow-sm">
            <ShieldCheck className="h-8 w-8 text-primary" />
          </div>
          <h2 className="text-2xl font-bold tracking-tight text-foreground md:text-3xl">
            Manufactured with Care and Precision
          </h2>
          <p className="leading-relaxed text-muted-foreground">
            All products are manufactured by Borivli Rubber Works (BRW),
            established in 1966. With advanced dipping, compression molding, and
            injection molding processes, we ensure every product meets strict
            quality and safety standards.
          </p>
        </div>
      </section>

      {/* FINAL CTA */}
      <section className="bg-primary py-20 md:py-28">
        <div className="container mx-auto max-w-2xl space-y-6 text-center">
          <h2 className="text-2xl font-bold tracking-tight text-primary-foreground md:text-3xl">
            Partner With a Trusted Manufacturer
          </h2>
          <p className="text-primary-foreground/80">
            Explore partnership opportunities or request detailed product
            information.
          </p>
          <div className="flex flex-wrap justify-center gap-4 pt-2">
            <Button size="lg" variant="secondary" asChild>
              <Link to="/contact">Contact Us</Link>
            </Button>
            <Button
              size="lg"
              variant="outline"
              className="border-primary-foreground/30 text-primary-foreground hover:bg-primary-foreground/10"
              asChild
            >
              <Link to="/export">Become a Distributor</Link>
            </Button>
          </div>
        </div>
      </section>
    </>
  );
};

export default Products;
