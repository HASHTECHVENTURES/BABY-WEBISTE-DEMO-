import { Link } from "react-router-dom";
import { Baby, Factory, ShieldCheck, Globe, Award, Droplets, SmilePlus, ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import HeroSection from "@/components/hero/HeroSection";
import { feedingBottles, nipples } from "@/data/products";

import factoryImg from "@/assets/factory-manufacturing.jpg";
import brandImg from "@/assets/brand-mapa.jpg";
import mapImg from "@/assets/global-map.jpg";
import ctaBgImg from "@/assets/cta-handshake.jpg";

/* ------------------------------------------------------------------ */
/*  DATA                                                               */
/* ------------------------------------------------------------------ */

// Featured products for homepage: 3 products, then link to full Products page
const featuredProducts = [
  feedingBottles[0], // Standard Feeding Bottle – 125 ml
  feedingBottles[1], // Wide Neck Feeding Bottle – 250 ml
  nipples[0],        // Standard Silicone Nipple
];

const strengths = [
  {
    icon: Award,
    title: "Established 1966",
    description:
      "Decades of manufacturing excellence and industry expertise.",
  },
  {
    icon: Factory,
    title: "Advanced Manufacturing",
    description:
      "From dipping to compression and injection molding technologies.",
  },
  {
    icon: ShieldCheck,
    title: "Quality & Compliance",
    description:
      "Products manufactured under strict quality control systems aligned with international standards.",
  },
  {
    icon: Globe,
    title: "Global Reach",
    description:
      "Exporting to multiple international markets with trusted partnerships.",
  },
];

const certBadges = ["ISO 9001 : 2015", "BIS Certified", "CE Marking", "FDA Compliant"];

/* ------------------------------------------------------------------ */
/*  PAGE                                                               */
/* ------------------------------------------------------------------ */

const Index = () => {
  return (
    <>
      {/* ── HERO ─────────────────────────────────────────────────── */}
      <HeroSection />

      {/* ── SECTION 1 – OUR LEGACY ──────────────────────────────── */}
      <section className="py-20 md:py-28">
        <div className="container grid items-center gap-12 md:grid-cols-2">
          <div className="space-y-6">
            <h2 className="text-2xl font-bold tracking-tight text-foreground md:text-3xl">
              A Legacy of Trust Since 1966
            </h2>
            <p className="leading-relaxed text-muted-foreground">
              Established in 1966, Borivli Rubber Works (BRW) has been a trusted
              manufacturer of infant feeding and baby care products for decades.
              Our journey began with specialized rubber dipping processes and has
              evolved into advanced compression and injection molding
              technologies.
            </p>
            <p className="leading-relaxed text-muted-foreground">
              With a deep commitment to quality, safety, and innovation, we
              continue to deliver products that meet the highest international
              standards.
            </p>
          </div>

          <div className="overflow-hidden rounded-lg shadow-lg">
            <img
              src={factoryImg}
              alt="BRW manufacturing facility with modern production equipment"
              className="h-full w-full object-cover"
              loading="lazy"
              decoding="async"
            />
          </div>
        </div>
      </section>

      {/* ── SECTION 2 – FEATURED PRODUCTS ────────────────────────── */}
      <section className="bg-secondary py-20 md:py-28">
        <div className="container space-y-12 text-center">
          <div className="mx-auto max-w-2xl space-y-4">
            <h2 className="text-2xl font-bold tracking-tight text-foreground md:text-3xl">
              Our Product Categories
            </h2>
            <p className="text-muted-foreground">
              A few of our infant feeding and baby care products. Explore the
              full range on our Products page.
            </p>
          </div>

          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {featuredProducts.map((product) => (
              <Card
                key={product.name}
                className="border-none bg-card shadow-md transition-shadow hover:shadow-lg"
              >
                <CardContent className="flex flex-col gap-4 p-6">
                  <div
                    className="relative w-full overflow-hidden rounded-md bg-background"
                    style={{ aspectRatio: "3/4" }}
                  >
                    <img
                      src={product.image}
                      alt={product.name}
                      className="h-full w-full object-contain object-center"
                      loading="lazy"
                      decoding="async"
                    />
                  </div>
                  <h3 className="text-base font-semibold text-foreground line-clamp-2">
                    {product.name}
                  </h3>
                </CardContent>
              </Card>
            ))}
          </div>

          <div className="pt-4">
            <Button asChild size="lg" className="gap-2">
              <Link to="/products">
                View all products
                <ArrowRight className="h-4 w-4" />
              </Link>
            </Button>
          </div>
        </div>
      </section>

      {/* ── SECTION 3 – OUR BRAND: MA & PA ──────────────────────── */}
      <section className="py-20 md:py-28">
        <div className="container grid items-center gap-12 md:grid-cols-2">
          <div className="order-2 overflow-hidden rounded-lg shadow-lg md:order-1">
            <img
              src={brandImg}
              alt="MA & PA baby care product range display"
              className="h-full w-full object-cover"
              loading="lazy"
              decoding="async"
            />
          </div>

          <div className="order-1 space-y-6 md:order-2">
            <h2 className="text-2xl font-bold tracking-tight text-foreground md:text-3xl">
              Our Brand – MA &amp; PA
            </h2>
            <p className="leading-relaxed text-muted-foreground">
              MA &amp; PA is our dedicated baby care brand focused on delivering
              comfort, safety, and reliability for parents and infants alike.
              Designed with care and manufactured with precision, MA &amp; PA
              products combine emotional warmth with technical excellence.
            </p>
            <p className="leading-relaxed text-muted-foreground">
              Every product under MA &amp; PA reflects our legacy of quality and
              our commitment to supporting parents at every stage of early
              childhood.
            </p>
            <Button asChild>
              <Link to="/brand">Discover MA &amp; PA</Link>
            </Button>
          </div>
        </div>
      </section>

      {/* ── SECTION 4 – WHY CHOOSE BRW ──────────────────────────── */}
      <section className="bg-accent py-20 md:py-28">
        <div className="container space-y-12 text-center">
          <h2 className="text-2xl font-bold tracking-tight text-foreground md:text-3xl">
            Why Choose Borivli Rubber Works
          </h2>

          <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
            {strengths.map((s) => (
              <div key={s.title} className="flex flex-col items-center gap-4">
                <div className="flex h-16 w-16 items-center justify-center rounded-full bg-card shadow-sm">
                  <s.icon className="h-8 w-8 text-primary" />
                </div>
                <h3 className="font-semibold text-foreground">{s.title}</h3>
                <p className="text-sm leading-relaxed text-muted-foreground">
                  {s.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── SECTION 5 – CERTIFICATIONS ──────────────────────────── */}
      <section className="py-20 md:py-28">
        <div className="container space-y-10 text-center">
          <div className="mx-auto max-w-2xl space-y-4">
            <h2 className="text-2xl font-bold tracking-tight text-foreground md:text-3xl">
              Certified for Quality and Safety
            </h2>
            <p className="text-muted-foreground">
              Our manufacturing processes adhere to recognized national and
              international quality standards, including ISO and BIS
              certifications. Every product is developed with safety, durability,
              and compliance at its core.
            </p>
          </div>

          <div className="flex flex-wrap items-center justify-center gap-4">
            {certBadges.map((label) => (
              <div
                key={label}
                className="flex h-20 items-center justify-center rounded-lg border bg-card px-8 shadow-sm"
              >
                <span className="text-sm font-semibold tracking-wide text-foreground">
                  {label}
                </span>
              </div>
            ))}
          </div>
          <div className="pt-6">
            <Button asChild variant="outline">
              <Link to="/certifications">Learn more about our certifications</Link>
            </Button>
          </div>
        </div>
      </section>

      {/* ── SECTION 6 – GLOBAL PRESENCE ─────────────────────────── */}
      <section className="bg-secondary py-20 md:py-28">
        <div className="container grid items-center gap-12 md:grid-cols-2">
          <div className="space-y-6">
            <h2 className="text-2xl font-bold tracking-tight text-foreground md:text-3xl">
              Global Export Presence
            </h2>
            <p className="leading-relaxed text-muted-foreground">
              Borivli Rubber Works proudly exports infant feeding and baby care
              products to key international markets including the Middle East,
              USA, Israel, Russia, and South Africa.
            </p>
            <p className="leading-relaxed text-muted-foreground">
              We partner with distributors worldwide to deliver reliable,
              high-quality baby care solutions.
            </p>
            <Button asChild variant="outline" className="mt-4">
              <Link to="/export">Explore export opportunities</Link>
            </Button>
          </div>

          <div className="overflow-hidden rounded-lg">
            <img
              src={mapImg}
              alt="World map highlighting BRW export markets"
              className="h-full w-full object-contain"
              loading="lazy"
              decoding="async"
            />
          </div>
        </div>
      </section>

      {/* ── FINAL CTA ───────────────────────────────────────────── */}
      <section className="relative py-20 md:py-28 overflow-hidden">
        <div className="absolute inset-0">
          <img src={ctaBgImg} alt="" className="h-full w-full object-cover" loading="lazy" decoding="async" />
          <div className="absolute inset-0" style={{ background: 'rgba(26, 31, 54, 0.88)' }} />
        </div>
        <div className="container relative mx-auto max-w-2xl space-y-4 sm:space-y-6 text-center px-4">
          <h2 className="text-xl font-bold tracking-tight text-primary-foreground sm:text-2xl md:text-3xl">
            Partner With a Trusted Manufacturer
          </h2>
          <p className="text-sm sm:text-base text-primary-foreground/80">
            Whether you are a distributor, retailer, or international partner,
            Borivli Rubber Works is ready to collaborate with you.
          </p>
          <div className="flex flex-wrap justify-center gap-3 sm:gap-4 pt-2">
            <Button size="lg" variant="secondary" asChild className="w-full xs:w-auto min-h-[44px] touch-manipulation">
              <Link to="/export">Become a Distributor</Link>
            </Button>
            <Button
              size="lg"
              variant="outline"
              className="border-white/40 bg-transparent text-white hover:bg-white/10 w-full xs:w-auto min-h-[44px] touch-manipulation"
              asChild
            >
              <Link to="/contact">Contact Us</Link>
            </Button>
          </div>
        </div>
      </section>
    </>
  );
};

export default Index;
