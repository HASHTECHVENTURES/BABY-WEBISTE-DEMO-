import { useEffect, useRef, useState } from "react";
import { Link } from "react-router-dom";
import { Check, Baby, Coffee, Heart, Package, CircleDot, Shield } from "lucide-react";
import { Button } from "@/components/ui/button";

import bentoFeedingBottle from "@/assets/bento-feeding-bottle-hero.png";
import bentoSipperCup from "@/assets/bento-sipper-cup.png";
import bentoTeether from "@/assets/bento-teether.png";

const GOLD = "#c9a84c";
const NAVY = "#1A1F36";
const CREAM = "#FDF8F4";

const BABY_CARE_IMG = "https://images.unsplash.com/photo-1519689680058-324335c77eba?w=500";

type Category = {
  title: string;
  description: string;
  features: string[];
};

const STAGGER_DELAYS = ["0s", "0.08s", "0.14s", "0.18s", "0.22s", "0.28s"];

const CARD_LINKS = ["/products", "/products", "/products", "/products", "/products", "/products"];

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

  const [c1, c2, c3, c4, c5, c6] = categories;

  return (
    <section style={{ backgroundColor: CREAM, padding: "120px 0" }}>
      <div className="container">
        {/* Section heading */}
        <div className="mx-auto max-w-2xl text-center">
          <span
            className="mb-3 block uppercase tracking-[0.3em]"
            style={{ fontFamily: "'DM Sans', sans-serif", fontSize: "11px", color: GOLD }}
          >
            OUR PRODUCTS
          </span>
          <h2
            className="font-serif leading-tight"
            style={{
              fontFamily: "'Cormorant Garamond', serif",
              fontSize: "56px",
              color: NAVY,
              lineHeight: 1.15,
            }}
          >
            Everything a Baby Needs.
            <br />
            Crafted by Experts.
          </h2>
          <div
            className="mx-auto mt-4 h-0.5 rounded-full"
            style={{ width: 80, height: 2, backgroundColor: GOLD }}
          />
          <p
            className="mt-3 mb-12"
            style={{
              fontFamily: "'DM Sans', sans-serif",
              fontSize: "16px",
              color: "#4A5568",
            }}
          >
            Available for wholesale, retail &amp; OEM/ODM. Inquire for catalogue.
          </p>
        </div>

        <div ref={gridRef} className="bento-apple-grid">
          {/* CARD 1 — Feeding Bottles: col 1-7, row 1 */}
          <Link
            to={CARD_LINKS[0]}
            className={`bento-apple-cell bento-apple-card group ${visible ? "bento-apple-visible" : ""}`}
            style={{
              gridColumn: "1 / 8",
              gridRow: "1 / 2",
              transitionDelay: visible ? STAGGER_DELAYS[0] : undefined,
            }}
          >
            <div className="bento-card-1-inner bento-card-dark relative flex h-full min-h-[380px] overflow-hidden rounded-[28px] bg-[#1A1F36]">
              <div className="flex w-[55%] flex-col justify-center p-10">
                <Baby className="mb-4 h-7 w-7" style={{ color: GOLD }} aria-hidden />
                <h3
                  className="mb-2 font-serif text-white"
                  style={{ fontFamily: "'Cormorant Garamond', serif", fontSize: "38px" }}
                >
                  {c1.title}
                </h3>
                <p
                  className="mb-4 text-sm leading-relaxed"
                  style={{ fontFamily: "'DM Sans', sans-serif", color: "rgba(255,255,255,0.7)" }}
                >
                  {c1.description}
                </p>
                <ul className="space-y-2">
                  {c1.features.slice(0, 4).map((f) => (
                    <li key={f} className="flex items-center gap-2 text-sm text-white/90">
                      <Check className="h-4 w-4 shrink-0" style={{ color: GOLD }} />
                      {f}
                    </li>
                  ))}
                </ul>
              </div>
              <div className="bento-card-1-img-wrap relative w-[45%] overflow-hidden">
                <div
                  className="absolute left-0 top-0 z-10 h-full w-[30%] shrink-0"
                  style={{
                    background: "linear-gradient(to right, #1A1F36 0%, transparent 30%)",
                  }}
                />
                <img
                  src={bentoFeedingBottle}
                  alt="Feeding bottles"
                  className="bento-card-1-img h-full w-full object-cover object-center"
                  loading="lazy"
                />
              </div>
              <span
                className="absolute right-5 top-5 rounded-full px-4 py-1.5 text-xs font-semibold"
                style={{
                  backgroundColor: GOLD,
                  color: NAVY,
                  fontFamily: "'DM Sans', sans-serif",
                  fontSize: "12px",
                  fontWeight: 600,
                }}
              >
                Most Popular
              </span>
            </div>
          </Link>

          {/* CARD 2 — Sipper: col 8-12, row 1 — no image */}
          <Link
            to={CARD_LINKS[1]}
            className={`bento-apple-cell bento-apple-card bento-apple-card-light group ${visible ? "bento-apple-visible" : ""}`}
            style={{
              gridColumn: "8 / 13",
              gridRow: "1 / 2",
              transitionDelay: visible ? STAGGER_DELAYS[1] : undefined,
            }}
          >
            <div className="relative h-full min-h-[380px] overflow-hidden rounded-[28px] border-[1.5px] border-[rgba(201,168,76,0.25)] bg-white p-9">
              <div
                className="absolute -bottom-5 -right-5 h-[180px] w-[180px] rounded-full"
                style={{ background: "rgba(201,168,76,0.10)" }}
              />
              <div className="absolute bottom-4 right-4 h-[160px] w-[160px] overflow-hidden" style={{ opacity: 0.85 }}>
                <img
                  src={bentoSipperCup}
                  alt="Sipper cup"
                  className="bento-card-2-sipper h-full w-full object-contain"
                  loading="lazy"
                />
              </div>
              <div className="relative z-10">
                <Coffee className="mb-4 h-7 w-7" style={{ color: GOLD }} aria-hidden />
                <h3
                  className="mb-2 font-serif"
                  style={{ fontFamily: "'Cormorant Garamond', serif", fontSize: "28px", color: NAVY }}
                >
                  {c2.title}
                </h3>
                <p
                  className="mb-4 text-sm leading-relaxed"
                  style={{ fontFamily: "'DM Sans', sans-serif", fontSize: "14px", color: "#4A5568" }}
                >
                  {c2.description}
                </p>
                <ul className="space-y-1.5">
                  {c2.features.slice(0, 4).map((f) => (
                    <li key={f} className="flex items-center gap-2 text-sm text-[#4A5568]">
                      <Check className="h-3.5 w-3.5 shrink-0" style={{ color: GOLD }} />
                      {f}
                    </li>
                  ))}
                </ul>
                <span className="bento-view-link mt-6 inline-flex items-center gap-1 font-semibold">
                  View Products <span className="bento-view-arrow">→</span>
                </span>
              </div>
            </div>
          </Link>

          {/* CARD 3 — Breast Pumps: col 1-5, row 2 — no image */}
          <Link
            to={CARD_LINKS[2]}
            className={`bento-apple-cell bento-apple-card group ${visible ? "bento-apple-visible" : ""}`}
            style={{
              gridColumn: "1 / 6",
              gridRow: "2 / 3",
              transitionDelay: visible ? STAGGER_DELAYS[2] : undefined,
            }}
          >
            <div className="bento-card-dark relative h-full min-h-[420px] overflow-hidden rounded-[28px] bg-[#2D1B2E] p-11">
              <span
                className="pointer-events-none absolute -bottom-5 right-5 z-0 font-serif"
                style={{
                  fontSize: "180px",
                  color: "rgba(255,255,255,0.04)",
                  fontFamily: "'Cormorant Garamond', serif",
                  lineHeight: 1,
                }}
              >
                03
              </span>
              <div className="relative z-10">
                <Heart className="mb-4 h-7 w-7" style={{ color: GOLD }} aria-hidden />
                <h3
                  className="mb-2 font-serif text-white"
                  style={{ fontFamily: "'Cormorant Garamond', serif", fontSize: "26px" }}
                >
                  Breast Pumps&nbsp;&amp;&nbsp;Accessories
                </h3>
                <p
                  className="text-sm leading-relaxed"
                  style={{ fontFamily: "'DM Sans', sans-serif", fontSize: "14px", color: "rgba(255,255,255,0.65)" }}
                >
                  {c3.description}
                </p>
                <div className="my-4 h-px w-10 shrink-0" style={{ backgroundColor: GOLD }} />
                <ul className="space-y-1.5">
                  {c3.features.slice(0, 4).map((f) => (
                    <li key={f} className="flex items-center gap-2 text-sm text-white/90">
                      <Check className="h-3.5 w-3.5 shrink-0" style={{ color: GOLD }} />
                      {f}
                    </li>
                  ))}
                </ul>
                <span className="bento-view-link mt-6 inline-flex items-center gap-1 text-sm font-medium">
                  View Products <span className="bento-view-arrow">→</span>
                </span>
              </div>
            </div>
          </Link>

          {/* CARD 4 — Teethers: col 6-8, row 2 */}
          <Link
            to={CARD_LINKS[3]}
            className={`bento-apple-cell bento-apple-card group ${visible ? "bento-apple-visible" : ""}`}
            style={{
              gridColumn: "6 / 9",
              gridRow: "2 / 3",
              transitionDelay: visible ? STAGGER_DELAYS[3] : undefined,
            }}
          >
            <div className="bento-card-dark flex h-full min-h-[420px] flex-col overflow-hidden rounded-[28px] bg-[#1A3A2A] p-9">
              <div className="flex flex-col" style={{ flex: "0 0 45%" }}>
                <Package className="mb-3 h-6 w-6" style={{ color: GOLD }} aria-hidden />
                <h3
                  className="mb-2 font-serif text-white"
                  style={{ fontFamily: "'Cormorant Garamond', serif", fontSize: "26px" }}
                >
                  {c4.title}
                </h3>
                <p
                  className="text-sm leading-relaxed"
                  style={{ fontFamily: "'DM Sans', sans-serif", color: "rgba(255,255,255,0.65)" }}
                >
                  {c4.description}
                </p>
              </div>
              <div className="flex min-h-0 flex-1 items-center justify-center" style={{ flex: "1 1 55%" }}>
                <img
                  src={bentoTeether}
                  alt="Teethers"
                  className="bento-teether-card4 block w-[70%] object-contain"
                  style={{
                    margin: "24px auto 0",
                    mixBlendMode: "normal",
                    opacity: 1,
                    filter: "drop-shadow(0 12px 32px rgba(0,0,0,0.35))",
                    background: "transparent",
                  }}
                  loading="lazy"
                />
              </div>
            </div>
          </Link>

          {/* CARD 5 — Oral Hygiene: col 9-12, row 2 — no image */}
          <Link
            to={CARD_LINKS[4]}
            className={`bento-apple-cell bento-apple-card group ${visible ? "bento-apple-visible" : ""}`}
            style={{
              gridColumn: "9 / 13",
              gridRow: "2 / 3",
              transitionDelay: visible ? STAGGER_DELAYS[4] : undefined,
            }}
          >
            <div
              className="bento-card-dark relative h-full min-h-[420px] overflow-hidden rounded-[28px] p-11"
              style={{
                background: `radial-gradient(circle at 80% 80%, rgba(201,168,76,0.10) 0%, transparent 60%), ${NAVY}`,
              }}
            >
              <span
                className="pointer-events-none absolute -bottom-5 right-5 z-0 font-serif"
                style={{
                  fontSize: "180px",
                  color: "rgba(255,255,255,0.04)",
                  fontFamily: "'Cormorant Garamond', serif",
                  lineHeight: 1,
                }}
              >
                05
              </span>
              <div className="relative z-10">
                <CircleDot className="mb-4 h-7 w-7" style={{ color: GOLD }} aria-hidden />
                <h3
                  className="mb-2 font-serif text-white"
                  style={{ fontFamily: "'Cormorant Garamond', serif", fontSize: "26px" }}
                >
                  {c5.title}
                </h3>
                <p
                  className="text-sm leading-relaxed"
                  style={{ fontFamily: "'DM Sans', sans-serif", fontSize: "14px", color: "rgba(255,255,255,0.65)" }}
                >
                  {c5.description}
                </p>
                <div className="my-4 h-px w-10 shrink-0" style={{ backgroundColor: GOLD }} />
                <ul className="space-y-1.5">
                  {c5.features.slice(0, 4).map((f) => (
                    <li key={f} className="flex items-center gap-2 text-sm text-white/90">
                      <Check className="h-3.5 w-3.5 shrink-0" style={{ color: GOLD }} />
                      {f}
                    </li>
                  ))}
                </ul>
                <span className="bento-view-link mt-6 inline-flex items-center gap-1 text-sm font-medium">
                  View Products <span className="bento-view-arrow">→</span>
                </span>
              </div>
            </div>
          </Link>

          {/* CARD 6 — Baby Care: col 1-12, row 3 */}
          <Link
            to={CARD_LINKS[5]}
            className={`bento-apple-cell bento-apple-card bento-apple-card-light group ${visible ? "bento-apple-visible" : ""}`}
            style={{
              gridColumn: "1 / 13",
              gridRow: "3 / 4",
              transitionDelay: visible ? STAGGER_DELAYS[5] : undefined,
            }}
          >
            <div className="grid h-full min-h-[280px] grid-cols-1 overflow-hidden rounded-[28px] border-[1.5px] border-[rgba(201,168,76,0.20)] bg-[#FDF8F4] p-12 md:grid-cols-3 md:gap-12">
              <div className="relative">
                <Shield className="mb-4 h-9 w-9" style={{ color: GOLD }} aria-hidden />
                <h3
                  className="font-serif"
                  style={{
                    fontFamily: "'Cormorant Garamond', serif",
                    fontSize: "36px",
                    color: NAVY,
                  }}
                >
                  Baby Care
                  <br />
                  &amp; Safety
                </h3>
                <span
                  className="absolute bottom-0 left-0 font-serif"
                  style={{
                    fontSize: "120px",
                    color: "rgba(201,168,76,0.08)",
                    fontFamily: "'Cormorant Garamond', serif",
                    lineHeight: 1,
                  }}
                >
                  06
                </span>
              </div>
              <div className="flex flex-col justify-center">
                <p
                  className="mb-4 leading-[1.9]"
                  style={{ fontFamily: "'DM Sans', sans-serif", fontSize: "15px", color: "#4A5568" }}
                >
                  {c6.description}
                </p>
                <ul className="space-y-1.5">
                  {c6.features.slice(0, 4).map((f) => (
                    <li key={f} className="flex items-center gap-2 text-sm text-[#4A5568]">
                      <Check className="h-3.5 w-3.5 shrink-0" style={{ color: GOLD }} />
                      {f}
                    </li>
                  ))}
                </ul>
                <span className="bento-view-link bento-view-link-light mt-4 inline-flex items-center gap-1 text-sm font-medium">
                  View Products <span className="bento-view-arrow">→</span>
                </span>
              </div>
              <div className="hidden overflow-hidden rounded-2xl md:block">
                <img
                  src={BABY_CARE_IMG}
                  alt="Baby care"
                  className="h-full w-full object-cover object-top"
                  loading="lazy"
                  style={{ borderRadius: 16 }}
                />
              </div>
            </div>
          </Link>
        </div>

        <div className="mt-10 flex justify-center">
          <Button
            asChild
            className="bento-catalogue-btn rounded-full font-medium transition-colors duration-300"
            style={{
              backgroundColor: NAVY,
              color: "white",
              padding: "16px 48px",
              fontFamily: "'DM Sans', sans-serif",
              fontSize: "15px",
            }}
          >
            <Link to="/products">View More Products →</Link>
          </Button>
        </div>
      </div>
    </section>
  );
}
