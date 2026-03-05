import { useEffect, useRef, useState } from "react";
import { Link } from "react-router-dom";
import {
  Baby,
  ArrowRight,
  Check,
  Heart,
  SmilePlus,
  Shield,
  UtensilsCrossed,
} from "lucide-react";
import { Button } from "@/components/ui/button";

const GOLD = "#c9a84c";
const NAVY = "#1A1F36";
const PLUM = "#2D1B1E";
const BLUSH = "#FEF3EF";
const CREAM = "#FDF8F4";
const APPLE_EASE = "cubic-bezier(0.22, 1, 0.36, 1)";

type Category = {
  title: string;
  description: string;
  features: string[];
};

const STAGGER_DELAYS = ["0s", "0.1s", "0.2s", "0.25s", "0.3s", "0.35s"];

const BENTO_IMAGES = {
  feeding: "https://images.unsplash.com/photo-1584464491033-06628f3a6b7b?w=600",
  sipper: "https://images.unsplash.com/photo-1515488042361-ee00e0ddd4e4?w=400",
  breastPump: "https://images.unsplash.com/photo-1555252333-9f8e92e65df9?w=400",
  teether: "https://images.unsplash.com/photo-1567538096630-e0c55bd6374c?w=300",
  oral: "https://images.unsplash.com/photo-1607613009820-a29f7bb81c04?w=400",
  babyCare: "https://images.unsplash.com/photo-1519689680058-324335c77eba?w=800",
};

export default function BentoProductSection({ categories }: { categories: Category[] }) {
  const gridRef = useRef<HTMLDivElement>(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const el = gridRef.current;
    if (!el) return;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) setVisible(true);
      },
      { threshold: 0.08 }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  const [card1, card2, card3, card4, card5, card6] = categories;

  return (
    <section className="py-20 md:py-28" style={{ backgroundColor: CREAM }}>
      <div className="container space-y-10">
        <div className="mx-auto max-w-2xl space-y-4 text-center">
          <h2
            className="font-display text-4xl font-bold tracking-tight md:text-5xl"
            style={{ fontFamily: "'Cormorant Garamond', serif", fontSize: "52px", color: NAVY }}
          >
            Everything a Baby Needs. Crafted by Experts.
          </h2>
          <div className="mx-auto h-1 w-16 rounded-full" style={{ backgroundColor: GOLD }} />
          <p
            className="text-base text-muted-foreground"
            style={{ fontFamily: "'DM Sans', sans-serif", fontSize: "16px" }}
          >
            Available for wholesale, retail &amp; OEM/ODM. Inquire for catalogue.
          </p>
        </div>

        <div ref={gridRef} className="bento-product-grid">
          {/* CARD 1 — Feeding Bottles: col 1-7, row 1-2 */}
          <div
            className={`bento-cell group relative overflow-hidden rounded-[28px] p-10 transition-all duration-300 hover:-translate-y-2 hover:shadow-xl md:hover:shadow-2xl ${visible ? "bento-visible" : ""}`}
            style={{
              gridColumn: "1 / 8",
              gridRow: "1 / 3",
              backgroundColor: NAVY,
              transitionDelay: visible ? STAGGER_DELAYS[0] : undefined,
              border: "2px solid transparent",
            }}
            onMouseEnter={(e) => {
              e.currentTarget.style.borderColor = GOLD;
              e.currentTarget.style.boxShadow = "0 24px 48px rgba(0,0,0,0.25)";
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.borderColor = "transparent";
              e.currentTarget.style.boxShadow = "";
            }}
          >
            <>
                <div className="relative z-10 max-w-[55%]">
                  <Baby className="mb-4 h-10 w-10" style={{ color: GOLD }} />
                  <h3
                    className="mb-3 font-display text-3xl font-bold text-white"
                    style={{ fontFamily: "'Cormorant Garamond', serif", fontSize: "38px" }}
                  >
                    {card1.title}
                  </h3>
                  <p className="mb-4 text-[15px] leading-relaxed" style={{ fontFamily: "'DM Sans', sans-serif", color: "rgba(255,255,255,0.6)" }}>
                    {card1.description}
                  </p>
                  <ul className="space-y-2">
                    {card1.features.slice(0, 4).map((f) => (
                      <li key={f} className="flex items-center gap-2 text-[15px]" style={{ color: "rgba(255,255,255,0.85)" }}>
                        <Check className="h-4 w-4 shrink-0" style={{ color: GOLD }} />
                        {f}
                      </li>
                    ))}
                  </ul>
                </div>
                <div className="absolute right-0 top-0 bottom-0 w-[42%] overflow-hidden rounded-r-[28px]">
                  <img src={BENTO_IMAGES.feeding} alt="Feeding bottles" className="h-full w-full object-cover" loading="lazy" />
                </div>
                <div className="absolute bottom-8 right-8 z-10 flex items-center gap-2">
                  <span className="rounded-full px-4 py-1.5 text-xs font-semibold" style={{ backgroundColor: GOLD, color: NAVY }}>
                    Most Popular
                  </span>
                  <ArrowRight className="h-5 w-5 text-white" />
                </div>
            </>
          </div>

          {/* CARD 2 — Sipper & Training Cups: col 8-12, row 1 */}
          <div
            className={`bento-cell group relative overflow-hidden rounded-[28px] p-10 transition-all duration-300 hover:-translate-y-1.5 ${visible ? "bento-visible" : ""}`}
            style={{
              gridColumn: "8 / 13",
              gridRow: "1 / 2",
              backgroundColor: BLUSH,
              transitionDelay: visible ? STAGGER_DELAYS[1] : undefined,
              border: "2px solid transparent",
            }}
            onMouseEnter={(e) => {
              e.currentTarget.style.borderColor = GOLD;
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.borderColor = "transparent";
            }}
          >
            <>
                <UtensilsCrossed className="mb-3 h-8 w-8" style={{ color: GOLD }} />
                <h3 className="mb-2 font-serif text-2xl font-bold" style={{ fontFamily: "'Playfair Display', serif", fontSize: "28px", color: PLUM }}>
                  {card2.title}
                </h3>
                <p className="mb-4 text-[14px] leading-relaxed text-muted-foreground" style={{ fontFamily: "'DM Sans', sans-serif" }}>
                  {card2.description}
                </p>
                <ul className="space-y-1.5">
                  {card2.features.slice(0, 4).map((f) => (
                    <li key={f} className="flex items-center gap-2 text-sm text-muted-foreground">
                      <Check className="h-3.5 w-3.5 shrink-0" style={{ color: GOLD }} />
                      {f}
                    </li>
                  ))}
                </ul>
                <div className="absolute bottom-4 right-4 h-24 w-32 overflow-hidden rounded-xl">
                  <img src={BENTO_IMAGES.sipper} alt="Sipper cup" className="h-full w-full object-cover" loading="lazy" />
                </div>
            </>
          </div>

          {/* CARD 3 — Breast Pumps: col 1-5, row 3 */}
          <div
            className={`bento-cell group relative overflow-hidden rounded-[28px] p-10 transition-all duration-300 hover:-translate-y-1.5 ${visible ? "bento-visible" : ""}`}
            style={{
              gridColumn: "1 / 6",
              gridRow: "3 / 4",
              backgroundColor: PLUM,
              transitionDelay: visible ? STAGGER_DELAYS[2] : undefined,
              border: "2px solid transparent",
            }}
            onMouseEnter={(e) => {
              e.currentTarget.style.borderColor = GOLD;
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.borderColor = "transparent";
            }}
          >
            <>
                <div className="absolute inset-0 opacity-15">
                  <img src={BENTO_IMAGES.breastPump} alt="" className="h-full w-full object-cover" loading="lazy" />
                </div>
                <div className="relative z-10">
                  <Heart className="mb-3 h-8 w-8" style={{ color: GOLD }} />
                  <h3 className="mb-2 font-display text-2xl font-bold text-white" style={{ fontFamily: "'Cormorant Garamond', serif", fontSize: "28px" }}>
                    {card3.title}
                  </h3>
                  <ul className="space-y-1.5">
                    {card3.features.slice(0, 4).map((f) => (
                      <li key={f} className="flex items-center gap-2 text-sm text-white/90">
                        <Check className="h-3.5 w-3.5 shrink-0" style={{ color: GOLD }} />
                        {f}
                      </li>
                    ))}
                  </ul>
                </div>
            </>
          </div>

          {/* CARD 4 — Teethers & Soothers: col 6-8, row 3 */}
          <div
            className={`bento-cell relative flex flex-col items-center justify-center overflow-hidden rounded-[28px] p-10 text-center ${visible ? "bento-visible" : ""}`}
            style={{
              gridColumn: "6 / 9",
              gridRow: "3 / 4",
              backgroundColor: GOLD,
              transitionDelay: visible ? STAGGER_DELAYS[3] : undefined,
            }}
          >
            <>
                <span className="font-display text-6xl font-bold text-white md:text-[72px]" style={{ fontFamily: "'Cormorant Garamond', serif", lineHeight: 1 }}>
                  4th
                </span>
                <span className="mt-2 text-sm font-semibold uppercase tracking-wider text-white/90">Most Loved Category</span>
                <div className="mt-4 h-28 w-28 overflow-hidden rounded-2xl">
                  <img src={BENTO_IMAGES.teether} alt="Teether" className="h-full w-full object-cover" loading="lazy" />
                </div>
            </>
          </div>

          {/* CARD 5 — Oral Hygiene: col 9-12, row 3 */}
          <div
            className={`bento-cell group relative overflow-hidden rounded-[28px] p-10 transition-all duration-300 ${visible ? "bento-visible" : ""}`}
            style={{
              gridColumn: "9 / 13",
              gridRow: "3 / 4",
              background: `radial-gradient(ellipse 80% 80% at 30% 50%, rgba(201,168,76,0.18), ${NAVY} 65%)`,
              transitionDelay: visible ? STAGGER_DELAYS[4] : undefined,
            }}
          >
            <>
                <div className="absolute right-0 top-0 bottom-0 w-[45%] opacity-20">
                  <img src={BENTO_IMAGES.oral} alt="" className="h-full w-full object-cover" loading="lazy" />
                </div>
                <div className="relative z-10 max-w-[55%]">
                  <SmilePlus className="mb-3 h-8 w-8" style={{ color: GOLD }} />
                  <h3 className="mb-2 font-display text-2xl font-bold text-white" style={{ fontFamily: "'Cormorant Garamond', serif", fontSize: "28px" }}>
                    {card5.title}
                  </h3>
                  <p className="text-[14px] leading-relaxed" style={{ fontFamily: "'DM Sans', sans-serif", color: "rgba(255,255,255,0.6)" }}>
                    {card5.description}
                  </p>
                </div>
            </>
          </div>

          {/* CARD 6 — Baby Care & Safety: col 1-12, row 4 */}
          <div
            className={`bento-cell group relative overflow-hidden rounded-[28px] bg-white p-10 transition-all duration-300 hover:shadow-lg ${visible ? "bento-visible" : ""}`}
            style={{
              gridColumn: "1 / 13",
              gridRow: "4 / 5",
              border: "2px solid transparent",
              transitionDelay: visible ? STAGGER_DELAYS[5] : undefined,
            }}
            onMouseEnter={(e) => {
              e.currentTarget.style.borderColor = GOLD;
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.borderColor = "transparent";
            }}
          >
            <>
                <div className="relative z-10 grid items-center gap-8 md:grid-cols-3">
                  <div>
                    <Shield className="mb-3 h-10 w-10" style={{ color: GOLD }} />
                    <h3 className="font-display text-2xl font-bold text-foreground" style={{ fontFamily: "'Cormorant Garamond', serif", fontSize: "28px" }}>
                      {card6.title}
                    </h3>
                  </div>
                  <p className="text-muted-foreground" style={{ fontFamily: "'DM Sans', sans-serif" }}>
                    {card6.description}
                  </p>
                  <div className="hidden md:block" />
                </div>
                <span
                  className="absolute bottom-4 right-12 font-display text-[120px] leading-none opacity-[0.06]"
                  style={{ fontFamily: "'Cormorant Garamond', serif", color: GOLD }}
                >
                  06
                </span>
                <div className="absolute right-0 top-0 bottom-0 w-[40%] overflow-hidden rounded-r-[28px]">
                  <img src={BENTO_IMAGES.babyCare} alt="Baby care" className="h-full w-full object-cover" loading="lazy" />
                </div>
            </>
          </div>
        </div>

        <div className="flex justify-center pt-6">
          <Button
            asChild
            size="lg"
            className="rounded-full px-8 font-medium"
            style={{ backgroundColor: NAVY }}
          >
            <Link to="/products" className="gap-2">
              Download Full Catalogue <ArrowRight className="h-4 w-4" />
            </Link>
          </Button>
        </div>
      </div>
    </section>
  );
}
