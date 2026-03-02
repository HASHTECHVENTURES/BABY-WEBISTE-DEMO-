import { Link } from "react-router-dom";
import productsHeroBg from "@/assets/products-hero-bg.jpg";
import { Baby, Droplets, SmilePlus, ShieldCheck } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";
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
    name: "Standard Feeding Bottle – 250 ml",
    features: ["Wide-neck opening for easy cleaning", "Graduated volume markings"],
    material: "BPA-free polypropylene",
    age: "6–18 months",
    image: feedingBottleWide1,
  },
  {
    name: "Premium Feeding Bottle – 150 ml",
    features: ["Natural-flow nipple compatibility", "Leak-resistant cap"],
    material: "BPA-free polypropylene with silicone nipple",
    age: "0–12 months",
    image: feedingBottleWide2,
  },
];

const nipples = [
  {
    name: "Silicone Nipple – Slow Flow",
    features: ["Ultra-soft silicone construction", "Anti-collapse design"],
    material: "Medical-grade silicone",
    age: "0–3 months",
    image: siliconeNippleStd,
  },
  {
    name: "Silicone Nipple – Medium Flow",
    features: ["Natural latch-on shape", "Consistent flow rate"],
    material: "Medical-grade silicone",
    age: "3–6 months",
    image: siliconeNippleWide,
  },
  {
    name: "Rubber Nipple – Universal Fit",
    features: ["Durable natural rubber compound", "Compatible with standard bottles"],
    material: "Natural rubber",
    age: "0–12 months",
    image: nippleShield,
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

/* ------------------------------------------------------------------ */
/*  PRODUCT CARD COMPONENT                                             */
/* ------------------------------------------------------------------ */

interface Product {
  name: string;
  features: string[];
  material: string;
  age: string;
  image: string;
}

const ProductCard = ({ product }: { product: Product }) => (
  <Card className="border bg-card shadow-sm transition-shadow hover:shadow-md">
    <CardContent className="space-y-4 p-6">
      <div className="flex h-40 items-center justify-center rounded-md bg-secondary overflow-hidden">
        <img src={product.image} alt={product.name} className="h-full w-full object-cover" loading="lazy" />
      </div>
      <h3 className="text-base font-semibold text-foreground">{product.name}</h3>
      <ul className="space-y-1">
        {product.features.map((f) => (
          <li key={f} className="flex items-start gap-2 text-sm text-muted-foreground">
            <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-primary" />
            {f}
          </li>
        ))}
      </ul>
      <div className="space-y-1 text-sm text-muted-foreground">
        <p><span className="font-medium text-foreground">Material:</span> {product.material}</p>
        <p><span className="font-medium text-foreground">Age:</span> {product.age}</p>
      </div>
      <Button variant="outline" size="sm" className="w-full" asChild>
        <Link to="/contact">View Details</Link>
      </Button>
    </CardContent>
  </Card>
);

/* ------------------------------------------------------------------ */
/*  CATEGORY SECTION COMPONENT                                         */
/* ------------------------------------------------------------------ */

interface CategoryProps {
  icon: React.ElementType;
  title: string;
  description: string;
  products: Product[];
}

const CategorySection = ({ icon: Icon, title, description, products: items, bg }: CategoryProps & { bg?: string }) => (
  <section className={`py-20 md:py-28 ${bg ?? ""}`}>
    <div className="container space-y-10">
      <div className="mx-auto max-w-2xl space-y-4 text-center">
        <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-accent">
          <Icon className="h-7 w-7 text-primary" />
        </div>
        <h2 className="text-2xl font-bold tracking-tight text-foreground md:text-3xl">{title}</h2>
        <p className="leading-relaxed text-muted-foreground">{description}</p>
      </div>
      <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
        {items.map((p) => (
          <ProductCard key={p.name} product={p} />
        ))}
      </div>
    </div>
  </section>
);

/* ------------------------------------------------------------------ */
/*  PAGE                                                               */
/* ------------------------------------------------------------------ */

const Products = () => {
  return (
    <>
      {/* HERO — content in right-side blank space */}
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
          <div className="mt-6 flex flex-wrap justify-end gap-3">
            {["Feeding Bottles", "Nipples", "Oral Hygiene"].map((label) => (
              <Badge key={label} variant="secondary" className="px-4 py-1.5 text-xs shadow-sm">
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

      {/* NIPPLES */}
      <CategorySection
        icon={Droplets}
        title="Nipples"
        description="Manufactured using precision molding techniques, our nipples are crafted for safety, softness, and reliable performance. Designed to ensure consistent flow and durability."
        products={nipples}
        bg="bg-secondary"
      />

      {/* ORAL HYGIENE */}
      <CategorySection
        icon={SmilePlus}
        title="Oral Hygiene"
        description="Our baby oral hygiene products are designed to introduce safe and gentle early dental care. Manufactured with careful material selection and strict quality control."
        products={oralHygiene}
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
