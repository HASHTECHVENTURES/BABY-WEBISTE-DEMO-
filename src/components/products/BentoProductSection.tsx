import { useEffect, useRef, useState } from "react";
import { Link } from "react-router-dom";
import { ArrowRight, Check } from "lucide-react";
import { Button } from "@/components/ui/button";

import bentoFeedingBottle from "@/assets/bento-feeding-bottle-hero.png";
import bentoSipperCup from "@/assets/bento-sipper-cup.png";
import bentoBreastPump from "@/assets/bento-breast-pump.png";
import bentoTeether from "@/assets/bento-teether.png";
import bentoOralHygiene from "@/assets/bento-oral-hygiene.png";

const GOLD = "#c9a84c";
const NAVY = "#1A1F36";
const CREAM = "#FDF8F4";

type Category = {
  title: string;
  description: string;
  features: string[];
};

const STAGGER_DELAYS = ["0s", "0.1s", "0.15s", "0.2s", "0.25s", "0.3s"];

const BENTO_IMAGES = {
  feeding: bentoFeedingBottle,
  sipper: bentoSipperCup,
  breastPump: bentoBreastPump,
  teether: bentoTeether,
  oral: bentoOralHygiene,
  babyCare: "https://images.unsplash.com/photo-1519689680058-324335c77eba?w=500",
};

// Map card index to products page category filter
const CARD_LINKS = [
  "/products",
  "/products",
  "/products",
  "/products",
  "/products",
  "/products",
];

export default function BentoProductSection({ categories }: { categories: Category[] }) {
  const gridRef = useRef<HTMLDivElement>(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const el = gridRef.current;
    if (!el) return;
    const observer = new IntersectionObserver(
      ([entry]) => { if (entry.isIntersecting) setVisible(true); },
      { threshold: 0.08 }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  const [card1, card2, card3, card4, card5, card6] = categories;

  return (
    <section style={{ backgroundColor: CREAM, padding: "120px 0" }}>
      <div className="container space-y-10">
        <div className="mx-auto max-w-2xl space-y-4 text-center">
          <span className="inline-block uppercase tracking-[0.3em]" style={{ fontFamily: "'DM Sans', sans-serif", fontSize: "11px", color: GOLD }}>
            OUR PRODUCTS
          </span>
          <h2 className="font-display text-4xl font-bold tracking-tight md:text-5xl" style={{ fontFamily: "'Cormorant Garamond', serif", fontSize: "56px", color: NAVY }}>
            Everything a Baby Needs.{" "}Crafted by Experts.
          </h2>
          <div className="mx-auto h-1 rounded-full" style={{ width: 80, backgroundColor: GOLD }} />
          <p style={{ fontFamily: "'DM Sans', sans-serif", fontSize: "16px", color: "#4A5568" }}>
            Available for wholesale, retail &amp; OEM/ODM. Inquire for catalogue.
          </p>
        </div>

        <div ref={gridRef} className="bento-product-grid">
          {/* CARD 1 — Feeding Bottles: col 1-7, row 1-2 */}
          <Link
            to={CARD_LINKS[0]}
            className={`bento-cell group relative overflow-hidden rounded-[24px] p-9 transition-all duration-300 hover:-translate-y-2 no-underline ${visible ? "bento-visible" : ""}`}
            style={{ gridColumn: "1 / 8", gridRow: "1 / 3", backgroundColor: NAVY, transitionDelay: visible ? STAGGER_DELAYS[0] : undefined, border: "1px solid transparent", display: "block" }}
            onMouseEnter={(e) => { e.currentTarget.style.borderColor = GOLD; e.currentTarget.style.boxShadow = "0 24px 48px rgba(0,0,0,0.2)"; }}
            onMouseLeave={(e) => { e.currentTarget.style.borderColor = "transparent"; e.currentTarget.style.boxShadow = ""; }}
          >
            <div className="relative z-10 max-w-[55%]">
              <h3 className="mb-3 text-3xl font-bold text-white" style={{ fontFamily: "'Cormorant Garamond', serif", fontSize: "36px" }}>{card1.title}</h3>
              <p className="mb-4 text-sm leading-relaxed" style={{ fontFamily: "'DM Sans', sans-serif", color: "rgba(255,255,255,0.70)" }}>{card1.description}</p>
              <ul className="space-y-2">
                {card1.features.slice(0, 4).map((f) => (
                  <li key={f} className="flex items-center gap-2 text-sm" style={{ color: "rgba(255,255,255,0.85)" }}>
                    <Check className="h-4 w-4 shrink-0" style={{ color: GOLD }} />{f}
                  </li>
                ))}
              </ul>
              <div className="mt-4">
                <span className="rounded-full px-4 py-1.5 text-xs font-semibold" style={{ backgroundColor: GOLD, color: NAVY }}>Most Popular</span>
              </div>
            </div>
            <div className="absolute right-0 top-0 bottom-0 w-[45%] overflow-hidden rounded-r-[24px]">
              <img src={BENTO_IMAGES.feeding} alt="Feeding bottles" className="h-full w-full object-contain object-center" loading="lazy" />
            </div>
            <div className="absolute bottom-8 right-8 z-10">
              <ArrowRight className="h-5 w-5 text-white" />
            </div>
          </Link>

          {/* CARD 2 — Sipper & Training Cups: col 8-12, row 1 */}
          <Link
            to={CARD_LINKS[1]}
            className={`bento-cell group relative overflow-hidden rounded-[24px] p-9 transition-all duration-300 hover:-translate-y-1.5 no-underline ${visible ? "bento-visible" : ""}`}
            style={{ gridColumn: "8 / 13", gridRow: "1 / 2", backgroundColor: CREAM, transitionDelay: visible ? STAGGER_DELAYS[1] : undefined, border: "2px solid rgba(201,168,76,0.3)", display: "block" }}
            onMouseEnter={(e) => { e.currentTarget.style.borderColor = GOLD; }}
            onMouseLeave={(e) => { e.currentTarget.style.borderColor = "rgba(201,168,76,0.3)"; }}
          >
            <h3 className="mb-2 text-2xl font-bold" style={{ fontFamily: "'Cormorant Garamond', serif", fontSize: "28px", color: NAVY }}>{card2.title}</h3>
            <p className="mb-4 text-sm leading-relaxed" style={{ fontFamily: "'DM Sans', sans-serif", color: "#4A5568" }}>{card2.description}</p>
            <ul className="space-y-1.5">
              {card2.features.slice(0, 4).map((f) => (
                <li key={f} className="flex items-center gap-2 text-sm" style={{ color: "#4A5568" }}>
                  <Check className="h-3.5 w-3.5 shrink-0" style={{ color: GOLD }} />{f}
                </li>
              ))}
            </ul>
            <span className="mt-4 inline-block text-sm font-medium group-hover:underline" style={{ color: GOLD }}>View Products →</span>
            <div className="absolute bottom-4 right-4 h-[100px] w-[100px] overflow-hidden rounded-xl">
              <img src={BENTO_IMAGES.sipper} alt="Sipper cup" className="h-full w-full object-contain" loading="lazy" />
            </div>
          </Link>

          {/* CARD 3 — Breast Pumps: col 1-5, row 3 */}
          <Link
            to={CARD_LINKS[2]}
            className={`bento-cell group relative overflow-hidden rounded-[24px] p-9 transition-all duration-300 hover:-translate-y-1.5 no-underline ${visible ? "bento-visible" : ""}`}
            style={{ gridColumn: "1 / 6", gridRow: "3 / 4", backgroundColor: "#2D1B2E", transitionDelay: visible ? STAGGER_DELAYS[2] : undefined, border: "1px solid transparent", display: "block" }}
            onMouseEnter={(e) => { e.currentTarget.style.borderColor = GOLD; }}
            onMouseLeave={(e) => { e.currentTarget.style.borderColor = "transparent"; }}
          >
            <div className="absolute inset-0 opacity-[0.08]">
              <img src={BENTO_IMAGES.breastPump} alt="" className="h-full w-full object-cover" loading="lazy" />
            </div>
            <div className="relative z-10">
              <h3 className="mb-2 text-2xl font-bold text-white" style={{ fontFamily: "'Cormorant Garamond', serif", fontSize: "28px" }}>{card3.title}</h3>
              <p className="mb-3 text-sm leading-relaxed" style={{ fontFamily: "'DM Sans', sans-serif", color: "rgba(255,255,255,0.70)" }}>{card3.description}</p>
              <ul className="space-y-1.5">
                {card3.features.slice(0, 4).map((f) => (
                  <li key={f} className="flex items-center gap-2 text-sm text-white/90">
                    <Check className="h-3.5 w-3.5 shrink-0" style={{ color: GOLD }} />{f}
                  </li>
                ))}
              </ul>
              <span className="mt-4 inline-block text-sm font-medium group-hover:underline" style={{ color: GOLD }}>View Products →</span>
            </div>
          </Link>

          {/* CARD 4 — Teethers & Soothers: col 6-8, row 3 */}
          <Link
            to={CARD_LINKS[3]}
            className={`bento-cell group relative overflow-hidden rounded-[24px] p-9 transition-all duration-300 hover:-translate-y-1.5 no-underline ${visible ? "bento-visible" : ""}`}
            style={{ gridColumn: "6 / 9", gridRow: "3 / 4", backgroundColor: "#1A3A2A", transitionDelay: visible ? STAGGER_DELAYS[3] : undefined, border: "1px solid transparent", display: "block" }}
            onMouseEnter={(e) => { e.currentTarget.style.borderColor = GOLD; }}
            onMouseLeave={(e) => { e.currentTarget.style.borderColor = "transparent"; }}
          >
            <h3 className="mb-2 text-2xl font-bold text-white" style={{ fontFamily: "'Cormorant Garamond', serif", fontSize: "26px" }}>{card4.title}</h3>
            <p className="mb-3 text-[13px] leading-relaxed" style={{ fontFamily: "'DM Sans', sans-serif", color: "rgba(255,255,255,0.70)" }}>{card4.description}</p>
            <ul className="space-y-1.5">
              {card4.features.slice(0, 4).map((f) => (
                <li key={f} className="flex items-center gap-2 text-[13px] text-white/90">
                  <Check className="h-3.5 w-3.5 shrink-0" style={{ color: GOLD }} />{f}
                </li>
              ))}
            </ul>
            <span className="mt-3 inline-block text-sm font-medium group-hover:underline" style={{ color: GOLD }}>View Products →</span>
            <div className="absolute bottom-4 right-4 h-[90px] w-[90px] overflow-hidden rounded-full">
              <img src={BENTO_IMAGES.teether} alt="Teether" className="h-full w-full object-contain" loading="lazy" />
            </div>
          </Link>

          {/* CARD 5 — Oral Hygiene: col 9-12, row 3 */}
          <Link
            to={CARD_LINKS[4]}
            className={`bento-cell group relative overflow-hidden rounded-[24px] p-9 transition-all duration-300 hover:-translate-y-1.5 no-underline ${visible ? "bento-visible" : ""}`}
            style={{
              gridColumn: "9 / 13", gridRow: "3 / 4", backgroundColor: NAVY,
              background: `radial-gradient(circle at 70% 50%, rgba(201,168,76,0.12) 0%, transparent 70%), ${NAVY}`,
              transitionDelay: visible ? STAGGER_DELAYS[4] : undefined, border: "1px solid transparent",
              display: "block",
            }}
            onMouseEnter={(e) => { e.currentTarget.style.borderColor = GOLD; }}
            onMouseLeave={(e) => { e.currentTarget.style.borderColor = "transparent"; }}
          >
            <div className="absolute right-0 top-0 bottom-0 w-[50%] flex items-end justify-center overflow-hidden opacity-20">
              <img src={BENTO_IMAGES.oral} alt="" className="h-[85%] w-auto object-contain object-bottom" loading="lazy" />
            </div>
            <div className="relative z-10">
              <h3 className="mb-2 text-2xl font-bold text-white" style={{ fontFamily: "'Cormorant Garamond', serif", fontSize: "26px" }}>{card5.title}</h3>
              <p className="mb-3 text-[13px] leading-relaxed" style={{ fontFamily: "'DM Sans', sans-serif", color: "rgba(255,255,255,0.70)" }}>{card5.description}</p>
              <ul className="space-y-1.5">
                {card5.features.slice(0, 4).map((f) => (
                  <li key={f} className="flex items-center gap-2 text-[13px] text-white/90">
                    <Check className="h-3.5 w-3.5 shrink-0" style={{ color: GOLD }} />{f}
                  </li>
                ))}
              </ul>
              <span className="mt-3 inline-block text-sm font-medium group-hover:underline" style={{ color: GOLD }}>View Products →</span>
            </div>
          </Link>

          {/* CARD 6 — Baby Care & Safety: col 1-12, row 4 */}
          <Link
            to={CARD_LINKS[5]}
            className={`bento-cell group relative overflow-hidden rounded-[24px] bg-white p-9 transition-all duration-300 hover:-translate-y-1 hover:shadow-lg no-underline ${visible ? "bento-visible" : ""}`}
            style={{ gridColumn: "1 / 13", gridRow: "4 / 5", border: "2px solid rgba(201,168,76,0.25)", transitionDelay: visible ? STAGGER_DELAYS[5] : undefined, display: "block" }}
            onMouseEnter={(e) => { e.currentTarget.style.borderColor = GOLD; }}
            onMouseLeave={(e) => { e.currentTarget.style.borderColor = "rgba(201,168,76,0.25)"; }}
          >
            <div className="relative z-10 grid items-center gap-8 md:grid-cols-[30%_35%_35%]">
              <div>
                <h3 className="text-2xl font-bold" style={{ fontFamily: "'Cormorant Garamond', serif", fontSize: "32px", color: NAVY }}>{card6.title}</h3>
              </div>
              <div>
                <p className="mb-3 text-[15px]" style={{ fontFamily: "'DM Sans', sans-serif", color: "#4A5568" }}>{card6.description}</p>
                <ul className="space-y-1.5">
                  {card6.features.slice(0, 4).map((f) => (
                    <li key={f} className="flex items-center gap-2 text-sm" style={{ color: NAVY }}>
                      <Check className="h-3.5 w-3.5 shrink-0" style={{ color: GOLD }} />{f}
                    </li>
                  ))}
                </ul>
              </div>
              <div className="hidden overflow-hidden rounded-2xl md:block" style={{ height: 200 }}>
                <img src={BENTO_IMAGES.babyCare} alt="Baby care" className="h-full w-full object-cover" loading="lazy" style={{ borderRadius: 16 }} />
              </div>
            </div>
          </Link>
        </div>

        <div className="flex justify-center pt-6">
          <Button
            asChild
            size="lg"
            className="rounded-full px-12 font-medium transition-all duration-300 hover:scale-[1.02]"
            style={{ backgroundColor: NAVY, color: "#FFFFFF", padding: "16px 48px" }}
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
