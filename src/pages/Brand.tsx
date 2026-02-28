import { Link } from "react-router-dom";
import { Baby, Droplets, SmilePlus, ShieldCheck, Heart, Sparkles } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";

import logoImg from "@/assets/brw-mapa-logo.jpg";
import heroImg from "@/assets/hero-mother-baby.jpg";

const products = [
  {
    icon: Baby,
    title: "Feeding Bottles",
    description:
      "Engineered for safe and comfortable feeding, our bottles are designed to support natural flow while ensuring durability and ease of use.",
  },
  {
    icon: Droplets,
    title: "Nipples",
    description:
      "Crafted with soft, high-quality materials to provide a natural feeding experience and reliable performance.",
  },
  {
    icon: SmilePlus,
    title: "Oral Hygiene",
    description:
      "Gentle baby oral brushes designed to introduce early dental care in a safe and effective way.",
  },
];

const Brand = () => {
  return (
    <>
      {/* HERO */}
      <section className="relative overflow-hidden bg-brw-blush/30 py-20 md:py-28">
        <div className="container grid items-center gap-12 md:grid-cols-2">
          <div className="space-y-6">
            <div className="w-28 overflow-hidden rounded-2xl shadow-md">
              <img
                src={logoImg}
                alt="MA & PA brand logo"
                className="h-full w-full object-cover"
              />
            </div>
            <h1 className="text-3xl font-bold tracking-tight text-foreground md:text-5xl">
              MA &amp; PA – Designed with Care, Made with Precision
            </h1>
            <p className="text-lg text-muted-foreground">
              A dedicated baby care brand by Borivli Rubber Works, focused on
              comfort, safety, and trust for growing families.
            </p>
            <p className="leading-relaxed text-muted-foreground">
              MA &amp; PA represents our commitment to combining emotional warmth
              with manufacturing excellence. Every product is thoughtfully
              designed for infants and carefully crafted using the technical
              expertise of Borivli Rubber Works.
            </p>
          </div>
          <div className="overflow-hidden rounded-lg shadow-lg">
            <img
              src={heroImg}
              alt="Mother feeding baby with MA & PA products"
              className="h-full w-full object-cover"
            />
          </div>
        </div>
      </section>

      {/* SECTION 1 – OUR PHILOSOPHY */}
      <section className="py-20 md:py-28">
        <div className="container grid items-center gap-12 md:grid-cols-2">
          <div className="flex items-center justify-center">
            <div className="flex h-40 w-40 items-center justify-center rounded-full bg-accent">
              <Heart className="h-20 w-20 text-primary" />
            </div>
          </div>
          <div className="space-y-6">
            <h2 className="text-2xl font-bold tracking-tight text-foreground md:text-3xl">
              Care You Can Trust
            </h2>
            <p className="leading-relaxed text-muted-foreground">
              MA &amp; PA was created to support parents during the most
              important stages of early childhood. We understand that infant care
              requires products that are not only functional but also safe,
              gentle, and reliable.
            </p>
            <p className="leading-relaxed text-muted-foreground">
              Our brand philosophy is simple — deliver thoughtfully designed baby
              care solutions that parents can trust every day. From feeding time
              to early oral care, MA &amp; PA products are developed with both
              comfort and durability in mind.
            </p>
          </div>
        </div>
      </section>

      {/* SECTION 2 – PRODUCT RANGE */}
      <section className="bg-secondary py-20 md:py-28">
        <div className="container space-y-12 text-center">
          <div className="mx-auto max-w-2xl space-y-4">
            <h2 className="text-2xl font-bold tracking-tight text-foreground md:text-3xl">
              Thoughtfully Designed Product Range
            </h2>
            <p className="text-muted-foreground">
              MA &amp; PA offers a focused range of infant feeding and baby care
              products manufactured with precision and care.
            </p>
          </div>

          <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
            {products.map((product) => (
              <Card
                key={product.title}
                className="border-none bg-card shadow-md transition-shadow hover:shadow-lg"
              >
                <CardContent className="flex flex-col items-center gap-4 p-8 text-center">
                  <div className="flex h-14 w-14 items-center justify-center rounded-full bg-accent">
                    <product.icon className="h-7 w-7 text-primary" />
                  </div>
                  <h3 className="text-lg font-semibold text-foreground">
                    {product.title}
                  </h3>
                  <p className="text-sm leading-relaxed text-muted-foreground">
                    {product.description}
                  </p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* SECTION 3 – QUALITY & SAFETY */}
      <section className="py-20 md:py-28">
        <div className="container grid items-center gap-12 md:grid-cols-2">
          <div className="space-y-6">
            <h2 className="text-2xl font-bold tracking-tight text-foreground md:text-3xl">
              Manufactured with Precision
            </h2>
            <p className="leading-relaxed text-muted-foreground">
              All MA &amp; PA products are manufactured by Borivli Rubber Works
              (BRW), established in 1966. With decades of experience in rubber
              and molding technologies, BRW ensures that every MA &amp; PA
              product meets strict quality control and safety standards.
            </p>
            <p className="leading-relaxed text-muted-foreground">
              Our facilities utilize advanced dipping, compression molding, and
              injection molding processes to deliver consistent, reliable
              products trusted by distributors and families alike.
            </p>
          </div>
          <div className="flex items-center justify-center">
            <div className="flex h-40 w-40 items-center justify-center rounded-full bg-accent">
              <ShieldCheck className="h-20 w-20 text-primary" />
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 4 – DESIGNED FOR MODERN PARENTS */}
      <section className="bg-accent py-20 md:py-28">
        <div className="container mx-auto max-w-3xl space-y-6 text-center">
          <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-card shadow-sm">
            <Sparkles className="h-8 w-8 text-primary" />
          </div>
          <h2 className="text-2xl font-bold tracking-tight text-foreground md:text-3xl">
            Supporting Parents at Every Step
          </h2>
          <p className="leading-relaxed text-muted-foreground">
            Parenting is a journey filled with important milestones. MA &amp; PA
            aims to simplify daily routines with products that combine safety,
            practicality, and thoughtful design.
          </p>
          <p className="leading-relaxed text-muted-foreground">
            By blending manufacturing expertise with a deep understanding of
            infant care needs, we continue to create dependable solutions for
            families.
          </p>
        </div>
      </section>

      {/* FINAL CTA */}
      <section className="bg-primary py-20 md:py-28">
        <div className="container mx-auto max-w-2xl space-y-6 text-center">
          <h2 className="text-2xl font-bold tracking-tight text-primary-foreground md:text-3xl">
            Discover the MA &amp; PA Collection
          </h2>
          <p className="text-primary-foreground/80">
            Explore our range of infant feeding and baby care products designed
            with care and manufactured with precision.
          </p>
          <Button size="lg" variant="secondary" asChild>
            <Link to="/products">Explore Products</Link>
          </Button>
        </div>
      </section>
    </>
  );
};

export default Brand;
