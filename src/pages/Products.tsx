import { Link } from "react-router-dom";
import productsHeroBg from "@/assets/products-hero-bg.jpg";
import { Baby, Droplets, SmilePlus, ShieldCheck, Heart, Utensils, Shield, Sparkles } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import CategorySection from "@/components/products/CategorySection";

import {
  feedingBottles,
  breastPumps,
  sipperBottles,
  nipples,
  teethers,
  feedingAccessories,
  pacifiers,
  oralHygiene,
  babySafety,
  babyCare,
} from "@/data/products";

const allCategories = [
  "Feeding Bottles", "Breast Pumps", "Sipper Bottles", "Nipples",
  "Teethers", "Feeding Accessories", "Pacifiers", "Oral Hygiene",
  "Baby Safety", "Baby Care",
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

      <CategorySection
        icon={Baby}
        title="Feeding Bottles"
        description="Our feeding bottles are engineered for safe and comfortable feeding. Designed with durability and ease of use in mind, they support natural feeding flow and long-term reliability."
        products={feedingBottles}
      />

      <CategorySection
        icon={Heart}
        title="Breast Pumps"
        description="Designed for comfort and efficiency, our manual breast pumps provide strong suction with ergonomic design to support nursing mothers."
        products={breastPumps}
        bg="bg-secondary"
      />

      <CategorySection
        icon={Baby}
        title="Sipper Bottles"
        description="Transition cups and sipper bottles designed for babies learning to drink independently. Available with soft spouts, hard spouts, and straw options."
        products={sipperBottles}
      />

      <CategorySection
        icon={Droplets}
        title="Nipples, Shields & Spouts"
        description="Manufactured using precision molding techniques, our nipples, shields, and spouts are crafted for safety, softness, and reliable performance."
        products={nipples}
        bg="bg-secondary"
      />

      <CategorySection
        icon={SmilePlus}
        title="Teethers"
        description="Safe and soothing teethers designed to provide relief during teething. Available in fun shapes and cooling water-filled options."
        products={teethers}
      />

      <CategorySection
        icon={Utensils}
        title="Feeding Accessories"
        description="Complete your baby feeding setup with our range of bowls, plates, tumblers, nibblers, and bottle brushes — all designed for safety and convenience."
        products={feedingAccessories}
        bg="bg-secondary"
      />

      <CategorySection
        icon={Baby}
        title="Pacifiers"
        description="Available in orthodontic and rounded styles, our pacifiers are designed to soothe and comfort babies safely."
        products={pacifiers}
      />

      <CategorySection
        icon={SmilePlus}
        title="Oral Hygiene"
        description="Our baby oral hygiene products are designed to introduce safe and gentle early dental care."
        products={oralHygiene}
        bg="bg-secondary"
      />

      <CategorySection
        icon={Shield}
        title="Baby Safety"
        description="Keep your little ones safe with our range of child-proofing products designed for everyday home safety."
        products={babySafety}
      />

      <CategorySection
        icon={Sparkles}
        title="Baby Care"
        description="Gentle everyday care products designed with the softest materials for your baby's delicate skin."
        products={babyCare}
        bg="bg-secondary"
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
