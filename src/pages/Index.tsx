import { Link } from "react-router-dom";
import { Baby, Factory, ShieldCheck, Globe, Award, Droplets, SmilePlus } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";

import heroImg from "@/assets/hero-mother-baby.jpg";
import factoryImg from "@/assets/factory-manufacturing.jpg";
import brandImg from "@/assets/brand-mapa.jpg";
import mapImg from "@/assets/global-map.jpg";

/* ------------------------------------------------------------------ */
/*  DATA                                                               */
/* ------------------------------------------------------------------ */

const categories = [
  {
    icon: Baby,
    title: "Feeding Bottles",
    description:
      "Safe, BPA-free feeding bottles designed for comfort, durability, and anti-colic performance.",
  },
  {
    icon: Droplets,
    title: "Nipples",
    description:
      "High-quality silicone and rubber nipples crafted for natural flow and safety.",
  },
  {
    icon: SmilePlus,
    title: "Oral Hygiene",
    description:
      "Gentle baby oral brushes designed to support early dental care and healthy smiles.",
  },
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
      <section className="relative overflow-hidden" style={{ backgroundColor: 'hsl(326, 24%, 44%)' }}>
        <div className="absolute inset-0">
          <img
            src={heroImg}
            alt="Mother feeding baby with a premium feeding bottle"
            className="h-full w-full object-cover opacity-30"
          />
          <div className="absolute inset-0" style={{ background: 'linear-gradient(to right, hsla(326, 24%, 44%, 0.9), hsla(326, 24%, 44%, 0.6))' }} />
        </div>

        <div className="container relative z-10 flex flex-col items-start justify-center gap-6 py-24 md:py-36">
          <Badge variant="secondary" className="text-xs tracking-wide">
            Trusted Infant Care Manufacturer Since 1966
          </Badge>

          <h1 className="font-serif max-w-2xl text-3xl font-bold leading-tight tracking-tight text-white md:text-5xl">
            Borivli Rubber Works – Trusted Infant Care Manufacturer Since 1966
          </h1>

          <p className="max-w-xl text-base text-white/80 md:text-lg">
            Manufacturers of high-quality infant feeding bottles, nipples, and
            baby oral hygiene products designed with safety, precision, and care.
          </p>

          <div className="flex flex-wrap gap-4 pt-2">
            <Button size="lg" variant="secondary" className="rounded-full" asChild>
              <Link to="/products">Explore Products</Link>
            </Button>
            <Button
              size="lg"
              variant="outline"
              className="rounded-full border-white/30 text-white hover:bg-white/10"
              asChild
            >
              <Link to="/contact">Partner With Us</Link>
            </Button>
          </div>
        </div>
      </section>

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
            />
          </div>
        </div>
      </section>

      {/* ── SECTION 2 – PRODUCT CATEGORIES ──────────────────────── */}
      <section className="bg-secondary py-20 md:py-28">
        <div className="container space-y-12 text-center">
          <div className="mx-auto max-w-2xl space-y-4">
            <h2 className="text-2xl font-bold tracking-tight text-foreground md:text-3xl">
              Our Product Categories
            </h2>
            <p className="text-muted-foreground">
              We manufacture a comprehensive range of infant feeding and baby
              care products under our trusted brand portfolio.
            </p>
          </div>

          <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
            {categories.map((cat) => (
              <Card
                key={cat.title}
                className="border-none bg-card shadow-md transition-shadow hover:shadow-lg"
              >
                <CardContent className="flex flex-col items-center gap-4 p-8 text-center">
                  <div className="flex h-14 w-14 items-center justify-center rounded-full bg-accent">
                    <cat.icon className="h-7 w-7 text-primary" />
                  </div>
                  <h3 className="text-lg font-semibold text-foreground">
                    {cat.title}
                  </h3>
                  <p className="text-sm leading-relaxed text-muted-foreground">
                    {cat.description}
                  </p>
                </CardContent>
              </Card>
            ))}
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
          </div>

          <div className="overflow-hidden rounded-lg">
            <img
              src={mapImg}
              alt="World map highlighting BRW export markets"
              className="h-full w-full object-contain"
            />
          </div>
        </div>
      </section>

      {/* ── FINAL CTA ───────────────────────────────────────────── */}
      <section className="bg-primary py-20 md:py-28">
        <div className="container mx-auto max-w-2xl space-y-6 text-center">
          <h2 className="text-2xl font-bold tracking-tight text-primary-foreground md:text-3xl">
            Partner With a Trusted Manufacturer
          </h2>
          <p className="text-primary-foreground/80">
            Whether you are a distributor, retailer, or international partner,
            Borivli Rubber Works is ready to collaborate with you.
          </p>
          <div className="flex flex-wrap justify-center gap-4 pt-2">
            <Button size="lg" variant="secondary" asChild>
              <Link to="/export">Become a Distributor</Link>
            </Button>
            <Button
              size="lg"
              variant="outline"
              className="border-primary-foreground/30 text-primary-foreground hover:bg-primary-foreground/10"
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
