import { Link } from "react-router-dom";
import { SmilePlus, ShieldCheck, Heart, BookOpen } from "lucide-react";
import oralHygieneHeroBg from "@/assets/oral-hygiene-hero-bg.jpg";
import bottleBrush from "@/assets/products/bottle-brush.jpg";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";

const features = [
  "Soft, infant-safe bristles",
  "BPA-free material construction",
  "Easy-grip ergonomic handle",
  "Designed for early-stage dental care",
];

const OralHygiene = () => {
  return (
    <>
      {/* HERO — content on left side */}
      <section className="relative min-h-[420px] md:min-h-[500px] overflow-hidden flex items-center">
        <div className="absolute inset-0 overflow-hidden">
          <img src={oralHygieneHeroBg} alt="" className="page-hero-img" fetchPriority="high" decoding="async" />
        </div>
        <div className="relative z-10 w-full max-w-md px-6 py-20 text-left md:px-10 md:py-28 lg:pl-[80px] lg:pr-0">
          <h1 className="font-display text-3xl font-bold tracking-tight text-primary md:text-5xl drop-shadow-md">
            Infant Oral Hygiene Solutions
          </h1>
          <p className="mt-4 text-lg text-primary/70 drop-shadow-sm">
            Safe, gentle, and thoughtfully designed products to support early dental care.
          </p>
        </div>
      </section>

      {/* BABY ORAL BRUSH */}
      <section className="py-20 md:py-28">
        <div className="container grid items-center gap-12 md:grid-cols-2">
          <div className="space-y-6">
            <div className="flex h-14 w-14 items-center justify-center rounded-full bg-accent">
              <SmilePlus className="h-7 w-7 text-primary" />
            </div>
            <h2 className="text-2xl font-bold tracking-tight text-foreground md:text-3xl">
              Baby Oral Brush
            </h2>
            <p className="leading-relaxed text-muted-foreground">
              The MA &amp; PA Baby Oral Brush is designed to gently clean and massage
              infants' gums and emerging teeth. Its soft bristles and ergonomic design
              make it easy for parents to introduce oral hygiene routines in a safe and
              comfortable way.
            </p>
            <ul className="space-y-2">
              {features.map((f) => (
                <li key={f} className="flex items-start gap-2 text-sm text-muted-foreground">
                  <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-primary" />
                  {f}
                </li>
              ))}
            </ul>
            <div className="rounded-md border border-border bg-secondary px-4 py-3">
              <p className="text-sm text-muted-foreground">
                <span className="font-medium text-foreground">Manufacturing Note:</span>{" "}
                Produced using precision molding techniques at Borivli Rubber Works,
                ensuring consistent quality and safety compliance.
              </p>
            </div>
          </div>

          <Card className="border bg-card shadow-sm">
            <CardContent className="p-6">
              <div className="flex h-64 items-center justify-center rounded-md bg-secondary overflow-hidden">
                <img src={bottleBrush} alt="Baby Oral Brush" className="h-full w-full object-cover" loading="lazy" decoding="async" />
              </div>
              <div className="mt-4 space-y-1 text-sm text-muted-foreground">
                <p><span className="font-medium text-foreground">Material:</span> Food-grade silicone bristles with PP handle</p>
                <p><span className="font-medium text-foreground">Age:</span> 6 months and above</p>
              </div>
            </CardContent>
          </Card>
        </div>
      </section>

      {/* WHY EARLY ORAL CARE MATTERS */}
      <section className="bg-secondary py-20 md:py-28">
        <div className="container grid items-center gap-12 md:grid-cols-2">
          <div className="flex items-center justify-center">
            <div className="flex h-40 w-40 items-center justify-center rounded-full bg-accent">
              <Heart className="h-20 w-20 text-primary" />
            </div>
          </div>
          <div className="space-y-6">
            <h2 className="text-2xl font-bold tracking-tight text-foreground md:text-3xl">
              Why Early Oral Care Matters
            </h2>
            <p className="leading-relaxed text-muted-foreground">
              Establishing oral hygiene habits early helps reduce the risk of dental
              issues and promotes long-term oral health. Gentle cleaning of gums and
              early teeth supports hygiene while familiarizing infants with daily care
              routines.
            </p>
          </div>
        </div>
      </section>

      {/* FINAL CTA — distinct from footer */}
      <section className="py-20 md:py-28 text-white" style={{ backgroundColor: "#1e3a5f" }}>
        <div className="container mx-auto max-w-2xl space-y-6 text-center">
          <h2 className="text-2xl font-bold tracking-tight text-white md:text-3xl">
            Learn More About Our Oral Hygiene Products
          </h2>
          <div className="flex flex-wrap justify-center gap-4 pt-2">
            <Button size="lg" variant="secondary" asChild>
              <Link to="/products">Explore Products</Link>
            </Button>
            <Button
              size="lg"
              variant="outline"
              className="border-white/40 bg-transparent text-white hover:bg-white/10"
              asChild
            >
              <Link to="/contact">Contact for Distribution</Link>
            </Button>
          </div>
        </div>
      </section>
    </>
  );
};

export default OralHygiene;
