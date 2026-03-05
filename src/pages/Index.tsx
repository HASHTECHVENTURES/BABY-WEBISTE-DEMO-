import { Link } from "react-router-dom";
import { useEffect, useRef, useState } from "react";
import {
  Award, ShieldCheck, Globe, Factory, Baby,
  ArrowRight, Check, Download,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import HeroSection from "@/components/hero/HeroSection";

import brandImg from "@/assets/brand-mapa.jpg";
import mapImg from "@/assets/global-map.jpg";
import ctaBgImg from "@/assets/cta-handshake.jpg";

/* ------------------------------------------------------------------ */
/*  TRUST BAR DATA                                                     */
/* ------------------------------------------------------------------ */
const trustBadges = [
  { icon: Award, label: "Est. 1966" },
  { icon: ShieldCheck, label: "ISO Certified" },
  { icon: ShieldCheck, label: "BIS Certified" },
  { icon: Factory, label: "OEM / ODM Factory" },
  { icon: Globe, label: "50+ Export Countries" },
];

/* ------------------------------------------------------------------ */
/*  PRODUCT CATEGORIES                                                 */
/* ------------------------------------------------------------------ */
const productCategories = [
  {
    emoji: "🍼",
    title: "Feeding Bottles",
    description: "Designed to mimic natural breastfeeding — safe, comfortable and trusted by mothers since 1966.",
    features: ["BPA Free & Food Grade Material", "Wide Neck & Standard Neck options", "Anti-Colic Design", "Available in Glass & Plastic"],
  },
  {
    emoji: "🥤",
    title: "Sipper & Training Cups",
    description: "From baby's first sip to independent drinking — we have every stage covered.",
    features: ["Leak Proof Design", "Soft & Hard Spout options", "Easy Grip Handles", "BPA Free"],
  },
  {
    emoji: "🤱",
    title: "Breast Pumps & Accessories",
    description: "Supporting every mother's feeding journey with gentle, effective and easy to use products.",
    features: ["Compact Silicone Breast Pumps", "Manual & Easy Squeeze Design", "Soft & Skin Friendly Material", "Includes Nipple Shield & Puller"],
  },
  {
    emoji: "🧸",
    title: "Teethers & Soothers",
    description: "Soothing sore gums safely — made from soft food grade silicone for happy babies.",
    features: ["100% Food Grade Silicone", "Multiple Fun Shapes & Colors", "Water Filled & Standard options", "Easy to Hold & Clean"],
  },
  {
    emoji: "🦷",
    title: "Oral Hygiene",
    description: "Building healthy habits from day one — gentle oral care products made for tiny mouths.",
    features: ["Silicone Finger Toothbrush", "Orthodontic & Rounded Pacifiers", "Tongue Cleaners for Kids", "Standard & Wide Neck Nipples"],
  },
  {
    emoji: "🧴",
    title: "Baby Care & Safety",
    description: "Everything a parent needs to keep their little one safe, clean and comfortable every day.",
    features: ["Baby Nail Clippers", "Silicone Nasal Aspirator", "Medicine Dropper & Spoon", "Safety Socket Plug Guards"],
  },
];

/* ------------------------------------------------------------------ */
/*  STATS DATA                                                         */
/* ------------------------------------------------------------------ */
const stats = [
  { value: 58, suffix: "+", label: "Years of Manufacturing" },
  { value: 3, suffix: "", label: "Production Facilities" },
  { value: 50, suffix: "+", label: "Export Countries" },
  { value: 4, suffix: "", label: "International Certifications" },
];

const certBadges = ["ISO 9001 : 2015", "BIS Certified", "CE Marking", "FDA Compliant"];

const exportCountries = [
  { flag: "🇸🇦", name: "Middle East" },
  { flag: "🇺🇸", name: "USA" },
  { flag: "🇮🇱", name: "Israel" },
  { flag: "🇷🇺", name: "Russia" },
  { flag: "🇿🇦", name: "South Africa" },
];

/* ------------------------------------------------------------------ */
/*  COUNT-UP HOOK                                                      */
/* ------------------------------------------------------------------ */
function useCountUp(target: number, duration = 1200) {
  const [count, setCount] = useState(0);
  const ref = useRef<HTMLDivElement>(null);
  const started = useRef(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting && !started.current) {
          started.current = true;
          const start = performance.now();
          const step = (now: number) => {
            const progress = Math.min((now - start) / duration, 1);
            setCount(Math.floor(progress * target));
            if (progress < 1) requestAnimationFrame(step);
          };
          requestAnimationFrame(step);
        }
      },
      { threshold: 0.3 }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, [target, duration]);

  return { count, ref };
}

/* ------------------------------------------------------------------ */
/*  STAT CARD                                                          */
/* ------------------------------------------------------------------ */
const StatCard = ({ value, suffix, label }: { value: number; suffix: string; label: string }) => {
  const { count, ref } = useCountUp(value);
  return (
    <div ref={ref} className="text-center space-y-2">
      <p className="text-4xl font-bold text-primary-foreground md:text-5xl">
        {count}{suffix}
      </p>
      <p className="text-sm text-primary-foreground/70">{label}</p>
    </div>
  );
};

/* ------------------------------------------------------------------ */
/*  PAGE                                                               */
/* ------------------------------------------------------------------ */
const Index = () => {
  return (
    <>
      {/* ── 1. HERO ──────────────────────────────────────────────── */}
      <HeroSection />

      {/* ── 2. TRUST BAR ─────────────────────────────────────────── */}
      <section className="border-y border-border bg-secondary">
        <div className="container py-5">
          <div className="flex flex-wrap items-center justify-center gap-6 sm:gap-10">
            {trustBadges.map((b) => (
              <div key={b.label} className="flex items-center gap-2 text-muted-foreground">
                <b.icon className="h-4 w-4 text-primary" />
                <span className="text-xs font-semibold uppercase tracking-wider">{b.label}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── 3. PRODUCTS ──────────────────────────────────────────── */}
      <section className="py-20 md:py-28">
        <div className="container space-y-12">
          <div className="mx-auto max-w-2xl space-y-4 text-center">
            <h2 className="text-2xl font-bold tracking-tight text-foreground md:text-3xl">
              Everything a Baby Needs. Crafted by Experts.
            </h2>
            <p className="text-muted-foreground">
              Available for wholesale, retail &amp; OEM/ODM. Inquire for catalogue.
            </p>
          </div>

          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {productCategories.map((cat) => (
              <Card key={cat.title} className="border bg-card shadow-sm transition-shadow hover:shadow-md">
                <CardContent className="flex flex-col gap-4 p-6">
                  <div className="flex items-center gap-3">
                    <span className="text-2xl">{cat.emoji}</span>
                    <h3 className="text-lg font-semibold text-foreground">{cat.title}</h3>
                  </div>
                  <p className="text-sm text-muted-foreground leading-relaxed">{cat.description}</p>
                  <ul className="space-y-1.5">
                    {cat.features.map((f) => (
                      <li key={f} className="flex items-start gap-2 text-sm text-muted-foreground">
                        <Check className="mt-0.5 h-3.5 w-3.5 shrink-0 text-primary" />
                        {f}
                      </li>
                    ))}
                  </ul>
                  <Button asChild variant="outline" size="sm" className="mt-auto w-fit gap-1.5">
                    <Link to="/products">
                      View Products <ArrowRight className="h-3.5 w-3.5" />
                    </Link>
                  </Button>
                </CardContent>
              </Card>
            ))}
          </div>

          <div className="text-center pt-4">
            <Button asChild size="lg" className="gap-2">
              <Link to="/products">
                <Download className="h-4 w-4" />
                Download Full Catalogue
              </Link>
            </Button>
          </div>
        </div>
      </section>

      {/* ── 4. OEM / ODM ─────────────────────────────────────────── */}
      <section className="bg-secondary py-20 md:py-28">
        <div className="container mx-auto max-w-3xl space-y-6 text-center">
          <h2 className="text-2xl font-bold tracking-tight text-foreground md:text-3xl">
            Your Brand. Our Expertise.
          </h2>
          <p className="text-muted-foreground leading-relaxed">
            Borivli Rubber Works is a trusted OEM/ODM factory for all babycare products.
            We manufacture under your brand name with full customization — packaging, colors, and design.
          </p>
          <ul className="mx-auto flex flex-col items-center gap-3 pt-2">
            {["Custom Branding & Private Label", "Bulk Orders Welcome", "International Export Ready"].map((item) => (
              <li key={item} className="flex items-center gap-2 text-sm text-muted-foreground">
                <Check className="h-4 w-4 text-primary" />
                {item}
              </li>
            ))}
          </ul>
          <div className="pt-4">
            <Button asChild size="lg">
              <Link to="/contact">Enquire for OEM/ODM</Link>
            </Button>
          </div>
        </div>
      </section>

      {/* ── 5. STATS ─────────────────────────────────────────────── */}
      <section className="py-20 md:py-28 overflow-hidden" style={{ background: 'hsl(var(--brw-navy, 228 40% 13%))' }}>
        <div className="container space-y-10 text-center">
          <h2 className="text-2xl font-bold tracking-tight text-primary-foreground md:text-3xl">
            Decades of Trust in Every Number.
          </h2>
          <div className="grid gap-10 sm:grid-cols-2 lg:grid-cols-4">
            {stats.map((s) => (
              <StatCard key={s.label} {...s} />
            ))}
          </div>
        </div>
      </section>

      {/* ── 6. MA & PA BRAND ─────────────────────────────────────── */}
      <section className="py-20 md:py-28">
        <div className="container grid items-center gap-12 md:grid-cols-2">
          <div className="overflow-hidden rounded-lg shadow-lg">
            <img
              src={brandImg}
              alt="MA & PA baby care product range display"
              className="h-full w-full object-cover"
              loading="lazy"
              decoding="async"
            />
          </div>
          <div className="space-y-6">
            <h2 className="text-2xl font-bold tracking-tight text-foreground md:text-3xl">
              Meet MA &amp; PA — Where Every First Feels Special.
            </h2>
            <p className="leading-relaxed text-muted-foreground">
              Our dedicated baby care brand — combining the warmth of parenthood with
              decades of manufacturing precision. Every product is crafted with love,
              certified for safety, and trusted by mothers.
            </p>
            <Button asChild>
              <Link to="/brand">Explore MA &amp; PA</Link>
            </Button>
          </div>
        </div>
      </section>

      {/* ── 7. CERTIFICATIONS ────────────────────────────────────── */}
      <section className="bg-secondary py-20 md:py-28">
        <div className="container space-y-10 text-center">
          <div className="mx-auto max-w-2xl space-y-4">
            <h2 className="text-2xl font-bold tracking-tight text-foreground md:text-3xl">
              Every Product. Every Standard. Every Time.
            </h2>
            <p className="text-muted-foreground">
              We are proud to hold certifications from renowned national and
              international bodies — ensuring safety, quality and excellence in every product.
            </p>
          </div>
          <div className="flex flex-wrap items-center justify-center gap-4">
            {certBadges.map((label) => (
              <div
                key={label}
                className="flex h-20 items-center justify-center rounded-lg border bg-card px-8 shadow-sm"
              >
                <span className="text-sm font-semibold tracking-wide text-foreground">{label}</span>
              </div>
            ))}
          </div>
          <div className="pt-4">
            <Button asChild variant="outline">
              <Link to="/certifications">Learn more about our certifications</Link>
            </Button>
          </div>
        </div>
      </section>

      {/* ── 8. GLOBAL EXPORT ─────────────────────────────────────── */}
      <section className="py-20 md:py-28">
        <div className="container grid items-center gap-12 md:grid-cols-2">
          <div className="space-y-6">
            <h2 className="text-2xl font-bold tracking-tight text-foreground md:text-3xl">
              Trusted Across 50+ Countries. Loved by Millions of Babies.
            </h2>
            <p className="leading-relaxed text-muted-foreground">
              Borivli Rubber Works proudly exports infant feeding and baby care
              products to key international markets. We partner with distributors
              worldwide to deliver reliable, high-quality baby care solutions.
            </p>
            <div className="flex flex-wrap gap-4 pt-2">
              {exportCountries.map((c) => (
                <span key={c.name} className="flex items-center gap-1.5 text-sm text-muted-foreground">
                  <span className="text-lg">{c.flag}</span> {c.name}
                </span>
              ))}
            </div>
            <Button asChild variant="outline" className="mt-4">
              <Link to="/export">Explore Export Opportunities</Link>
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

      {/* ── 9. CTA ───────────────────────────────────────────────── */}
      <section className="relative py-20 md:py-28 overflow-hidden">
        <div className="absolute inset-0">
          <img src={ctaBgImg} alt="" className="h-full w-full object-cover" loading="lazy" decoding="async" />
          <div className="absolute inset-0" style={{ background: 'rgba(26, 31, 54, 0.88)' }} />
        </div>
        <div className="container relative mx-auto max-w-2xl space-y-4 sm:space-y-6 text-center px-4">
          <h2 className="text-xl font-bold tracking-tight text-primary-foreground sm:text-2xl md:text-3xl">
            Let's Build Something Great Together.
          </h2>
          <p className="text-sm sm:text-base text-primary-foreground/80">
            Whether you are a distributor, retailer, or international partner —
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
              <Link to="/contact">Request OEM/ODM Quote</Link>
            </Button>
          </div>
        </div>
      </section>
    </>
  );
};

export default Index;
