import { useState, useMemo } from "react";
import { Link } from "react-router-dom";
import productsHeroBg from "@/assets/products-hero-bg.jpg";
import { Baby, Droplets, SmilePlus, ShieldCheck, Heart, Utensils, Shield, Sparkles, Search } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import CategorySection from "@/components/products/CategorySection";
import type { Product } from "@/components/products/ProductCard";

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

const categoryConfigs: { id: string; title: string; icon: React.ElementType; description: string; products: Product[] }[] = [
  { id: "feeding-bottles", title: "Feeding Bottles", icon: Baby, description: "Our feeding bottles are engineered for safe and comfortable feeding. Designed with durability and ease of use in mind, they support natural feeding flow and long-term reliability.", products: feedingBottles },
  { id: "breast-pumps", title: "Breast Pumps", icon: Heart, description: "Designed for comfort and efficiency, our manual breast pumps provide strong suction with ergonomic design to support nursing mothers.", products: breastPumps },
  { id: "sipper-bottles", title: "Sipper Bottles", icon: Baby, description: "Transition cups and sipper bottles designed for babies learning to drink independently. Available with soft spouts, hard spouts, and straw options.", products: sipperBottles },
  { id: "nipples", title: "Nipples, Shields & Spouts", icon: Droplets, description: "Manufactured using precision molding techniques, our nipples, shields, and spouts are crafted for safety, softness, and reliable performance.", products: nipples },
  { id: "teethers", title: "Teethers", icon: SmilePlus, description: "Safe and soothing teethers designed to provide relief during teething. Available in fun shapes and cooling water-filled options.", products: teethers },
  { id: "feeding-accessories", title: "Feeding Accessories", icon: Utensils, description: "Complete your baby feeding setup with our range of bowls, plates, tumblers, nibblers, and bottle brushes — all designed for safety and convenience.", products: feedingAccessories },
  { id: "pacifiers", title: "Pacifiers", icon: Baby, description: "Available in orthodontic and rounded styles, our pacifiers are designed to soothe and comfort babies safely.", products: pacifiers },
  { id: "oral-hygiene", title: "Oral Hygiene", icon: SmilePlus, description: "Our baby oral hygiene products are designed to introduce safe and gentle early dental care.", products: oralHygiene },
  { id: "baby-safety", title: "Baby Safety", icon: Shield, description: "Keep your little ones safe with our range of child-proofing products designed for everyday home safety.", products: babySafety },
  { id: "baby-care", title: "Baby Care", icon: Sparkles, description: "Gentle everyday care products designed with the softest materials for your baby's delicate skin.", products: babyCare },
];

const ALL_CATEGORIES = "All";

function matchesSearch(product: Product, query: string): boolean {
  if (!query.trim()) return true;
  const q = query.trim().toLowerCase();
  const name = product.name.toLowerCase();
  const material = product.material.toLowerCase();
  const age = product.age.toLowerCase();
  const features = product.features.join(" ").toLowerCase();
  return name.includes(q) || material.includes(q) || age.includes(q) || features.includes(q);
}

const Products = () => {
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedCategory, setSelectedCategory] = useState(ALL_CATEGORIES);

  const filteredConfigs = useMemo(() => {
    return categoryConfigs
      .filter((config) => selectedCategory === ALL_CATEGORIES || config.title === selectedCategory)
      .map((config) => ({
        ...config,
        products: config.products.filter((p) => matchesSearch(p, searchQuery)),
      }))
      .filter((config) => config.products.length > 0);
  }, [searchQuery, selectedCategory]);

  return (
    <>
      {/* HERO */}
      <section className="relative min-h-[420px] md:min-h-[500px] overflow-hidden flex items-center justify-end">
        <div className="absolute inset-0 overflow-hidden">
          <img src={productsHeroBg} alt="" className="page-hero-img" fetchPriority="high" decoding="async" />
        </div>
        <div className="relative z-10 w-full max-w-md px-6 py-20 text-right md:px-10 md:py-28 lg:pr-[80px] lg:pl-0">
          <h1 className="font-display text-3xl font-bold tracking-tight text-primary md:text-5xl drop-shadow-md">
            Our Products
          </h1>
          <p className="mt-4 text-lg text-primary/70 drop-shadow-sm">
            Precision-manufactured infant feeding and baby care solutions.
          </p>
        </div>
      </section>

      {/* SEARCH + CATEGORY FILTER */}
      <section className="sticky top-0 z-20 border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/80 py-3 sm:py-4 md:py-5">
        <div className="container space-y-3 sm:space-y-4">
          <div className="relative w-full max-w-2xl mx-auto">
            <Search className="absolute left-3 sm:left-4 top-1/2 h-4 w-4 sm:h-5 sm:w-5 -translate-y-1/2 text-muted-foreground pointer-events-none" aria-hidden />
            <Input
              type="search"
              placeholder="Search products…"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="h-11 sm:h-12 pl-10 sm:pl-12 pr-3 sm:pr-4 text-sm sm:text-base rounded-lg border-2 focus-visible:ring-2 focus-visible:ring-primary w-full min-w-0"
              aria-label="Search products"
            />
          </div>
          <div className="flex flex-wrap justify-center gap-1.5 sm:gap-2">
            <Button
              variant={selectedCategory === ALL_CATEGORIES ? "default" : "outline"}
              size="sm"
              onClick={() => setSelectedCategory(ALL_CATEGORIES)}
              className="rounded-full"
            >
              {ALL_CATEGORIES}
            </Button>
            {categoryConfigs.map((config) => (
              <Button
                key={config.id}
                variant={selectedCategory === config.title ? "default" : "outline"}
                size="sm"
                onClick={() => setSelectedCategory(config.title)}
                className="rounded-full text-xs xs:text-sm whitespace-nowrap min-h-[36px] touch-manipulation"
              >
                {config.title}
              </Button>
            ))}
          </div>
        </div>
      </section>

      {filteredConfigs.length === 0 ? (
        <section className="py-20 md:py-28 text-center">
          <p className="text-muted-foreground text-lg">
            No products match your search. Try a different term or category.
          </p>
          <Button variant="outline" className="mt-4" onClick={() => { setSearchQuery(""); setSelectedCategory(ALL_CATEGORIES); }}>
            Clear filters
          </Button>
        </section>
      ) : (
        filteredConfigs.map((config, index) => (
          <CategorySection
            key={config.id}
            icon={config.icon}
            title={config.title}
            description={config.description}
            products={config.products}
            bg={index % 2 === 1 ? "bg-secondary" : undefined}
          />
        ))
      )}

      {/* QUALITY ASSURANCE - only show when viewing all, no search */}
      {selectedCategory === ALL_CATEGORIES && !searchQuery && (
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
      )}

      {/* FINAL CTA — distinct from footer */}
      <section className="py-20 md:py-28 text-white" style={{ backgroundColor: "#1e3a5f" }}>
        <div className="container mx-auto max-w-2xl space-y-6 text-center">
          <h2 className="text-2xl font-bold tracking-tight text-white md:text-3xl">
            Partner With a Trusted Manufacturer
          </h2>
          <p className="text-white/80">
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
              className="border-white/40 bg-transparent text-white hover:bg-white/10"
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
