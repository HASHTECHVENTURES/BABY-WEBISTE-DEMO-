import { useEffect, useRef, useState, useCallback } from "react";
import { Link } from "react-router-dom";
import { Baby, Droplets, SmilePlus, Heart, Globe, ShieldHalf, ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";

import heroImg from "@/assets/hero-mother-baby.jpg";
import careTrustImg from "@/assets/brand-care-trust.jpg";
import manufacturingImg from "@/assets/brand-manufacturing.jpg";
import mapaLogo from "@/assets/brw-mapa-logo.png";
import mapaLogoFull from "@/assets/brw-mapa-logo-full.jpeg";

/* ── palette constants ── */
const PLUM = "#2d1b1e";
const GOLD = "#c9a84c";
const CREAM = "#fdf8f4";
const BLUSH = "#fef3ef";
const ROSE = "#e8c4b8";
const TEXT = "#5a4a4a";

const FONT_HEADING = "'Playfair Display', serif";
const FONT_BODY = "'Nunito Sans', 'DM Sans', sans-serif";

/* ── products data (content preserved) ── */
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

const features = [
  { icon: Heart, label: "Designed for Natural Feeding" },
  { icon: ShieldHalf, label: "Safety Tested & Certified" },
  { icon: Globe, label: "Trusted in 50+ Countries" },
];

const stats = [
  { value: "3", label: "Technologies" },
  { value: "58+", label: "Years" },
  { value: "100%", label: "QC Tested" },
];

/* ── scroll reveal hook ── */
function useScrollReveal() {
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const children = el.querySelectorAll<HTMLElement>("[data-reveal]");
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            (entry.target as HTMLElement).style.opacity = "1";
            (entry.target as HTMLElement).style.transform = "translateY(0) scale(1)";
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12 }
    );
    children.forEach((c) => observer.observe(c));
    return () => observer.disconnect();
  }, []);
  return ref;
}

/* ── scroll progress bar ── */
function ScrollProgress() {
  const [progress, setProgress] = useState(0);
  useEffect(() => {
    const onScroll = () => {
      const h = document.documentElement.scrollHeight - window.innerHeight;
      setProgress(h > 0 ? (window.scrollY / h) * 100 : 0);
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);
  return (
    <div
      className="fixed top-0 left-0 h-[3px] z-[9999] transition-[width] duration-150"
      style={{ width: `${progress}%`, background: GOLD }}
    />
  );
}

/* ── floating card keyframes (injected once) ── */
const floatStyle = `
@keyframes brand-float {
  0%, 100% { transform: translateY(0px); }
  50% { transform: translateY(-12px); }
}
`;

/* ── gold line ── */
const GoldLine = ({ className = "", width = 80 }: { className?: string; width?: number }) => (
  <div className={className} style={{ height: 2, width, background: GOLD }} />
);

/* ══════════════════════════════════════════ */

const Brand = () => {
  const wrapRef = useScrollReveal();
  const parallaxRef = useRef<HTMLImageElement>(null);

  // parallax for manufacturing image
  useEffect(() => {
    const onScroll = () => {
      if (!parallaxRef.current) return;
      const rect = parallaxRef.current.getBoundingClientRect();
      const offset = (rect.top - window.innerHeight / 2) * 0.15;
      parallaxRef.current.style.transform = `translateY(${offset}px)`;
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // page fade in
  const [loaded, setLoaded] = useState(false);
  useEffect(() => { requestAnimationFrame(() => setLoaded(true)); }, []);

  return (
    <>
      <style>{floatStyle}</style>
      <ScrollProgress />

      <div
        ref={wrapRef}
        className="transition-opacity duration-700"
        style={{ opacity: loaded ? 1 : 0 }}
      >
        {/* ─── LOGO BANNER ─── */}
        <section
          className="flex items-center justify-center pt-28 pb-10"
          style={{ background: CREAM }}
        >
          <img
            src={mapaLogoFull}
            alt="BRW MA & PA Logo"
            className="h-32 w-auto object-contain md:h-40 lg:h-48"
            style={{ filter: "invert(1)" }}
          />
        </section>

        {/* ─── SECTION 1 — HERO ─── */}
        <section
          className="relative flex items-center overflow-hidden py-16 md:py-24"
          style={{ background: `linear-gradient(135deg, ${CREAM} 0%, ${BLUSH} 50%, ${ROSE} 100%)` }}
        >
          <div className="container grid items-center gap-12 md:grid-cols-[55fr_45fr]">
            {/* Left */}
            <div
              data-reveal
              className="space-y-7 transition-all duration-700"
              style={{ opacity: 0, transform: "translateY(40px)" }}
            >

              {/* pill badge */}
              <span
                className="inline-block rounded-full px-4 py-1.5"
                style={{
                  border: `1px solid ${GOLD}`,
                  color: GOLD,
                  fontFamily: FONT_BODY,
                  fontSize: 11,
                  textTransform: "uppercase",
                  letterSpacing: "0.15em",
                }}
              >
                A Brand by Borivli Rubber Works
              </span>

              <h1
                style={{
                  fontFamily: FONT_HEADING,
                  fontSize: "clamp(40px, 5vw, 64px)",
                  lineHeight: 1.15,
                  color: PLUM,
                }}
              >
                MA &amp; PA – Designed with{" "}
                <span className="block">Care, Made with</span>
                <span className="block">Precision</span>
              </h1>

              <GoldLine />

              <p style={{ fontFamily: FONT_BODY, fontSize: 17, lineHeight: 1.9, color: TEXT }}>
                A dedicated baby care brand by Borivli Rubber Works, focused on
                comfort, safety, and trust for growing families.
              </p>
              <p style={{ fontFamily: FONT_BODY, fontSize: 17, lineHeight: 1.9, color: TEXT }}>
                MA &amp; PA represents our commitment to combining emotional warmth
                with manufacturing excellence. Every product is thoughtfully
                designed for infants and carefully crafted using the technical
                expertise of Borivli Rubber Works.
              </p>

              {/* trust badges */}
              <div className="flex flex-wrap gap-3 pt-2">
                {["BIS Certified", "Safety Tested", "Since 1966"].map((b) => (
                  <span
                    key={b}
                    className="flex items-center gap-2 rounded-full px-4 py-2"
                    style={{ background: BLUSH, fontFamily: FONT_BODY, fontSize: 13, color: PLUM }}
                  >
                    <span className="h-2 w-2 rounded-full" style={{ background: GOLD }} />
                    {b}
                  </span>
                ))}
              </div>
            </div>

            {/* Right — image */}
            <div
              data-reveal
              className="relative flex justify-center transition-all duration-700 delay-300"
              style={{ opacity: 0, transform: "translateX(60px)" }}
            >
              {/* blush circle */}
              <div
                className="absolute top-1/2 left-1/2 -z-10 rounded-full"
                style={{
                  width: 400,
                  height: 400,
                  transform: "translate(-50%, -50%)",
                  background: `rgba(232,196,184,0.4)`,
                }}
              />
              <img
                src={heroImg}
                alt="Mother feeding baby with MA & PA products"
                className="relative z-10 w-full max-w-md object-cover shadow-xl"
                style={{ borderRadius: 32, maxHeight: 560 }}
              />
              {/* floating card */}
              <div
                className="absolute bottom-8 -left-4 z-20 flex items-center gap-2 rounded-2xl bg-white px-5 py-3 shadow-lg md:left-0"
                style={{ animation: "brand-float 3s ease-in-out infinite" }}
              >
                <Heart className="h-5 w-5" style={{ color: GOLD }} />
                <span style={{ fontFamily: FONT_BODY, fontSize: 14, fontWeight: 600, color: PLUM }}>
                  Trusted by Mothers
                </span>
              </div>
            </div>
          </div>
        </section>

        {/* ─── SECTION 2 — Care You Can Trust (Editorial Strip) ─── */}
        <section className="overflow-hidden" style={{ background: PLUM, padding: "100px 0" }}>
          <div className="container grid gap-10 md:grid-cols-[35fr_30fr_35fr]">
            <div
              data-reveal
              className="transition-all duration-700"
              style={{ opacity: 0, transform: "translateY(40px)" }}
            >
              <span style={{ fontFamily: FONT_HEADING, fontSize: 120, lineHeight: 0.8, color: GOLD, display: "block" }}>
                &ldquo;
              </span>
              <h2 style={{ fontFamily: FONT_HEADING, fontSize: 48, lineHeight: 1.15, color: "#fff", marginTop: -16 }}>
                Care You Can Trust
              </h2>
            </div>

            <div
              data-reveal
              className="transition-all duration-700 delay-150"
              style={{ opacity: 0, transform: "translateY(40px)" }}
            >
              <p style={{ fontFamily: FONT_BODY, fontSize: 16, lineHeight: 1.9, color: "rgba(255,255,255,0.75)" }}>
                MA &amp; PA was created to support parents during the most
                important stages of early childhood. We understand that infant care
                requires products that are not only functional but also safe,
                gentle, and reliable.
              </p>
            </div>

            <div
              data-reveal
              className="transition-all duration-700 delay-300"
              style={{ opacity: 0, transform: "translateY(40px)" }}
            >
              <p style={{ fontFamily: FONT_BODY, fontSize: 16, lineHeight: 1.9, color: "rgba(255,255,255,0.75)" }}>
                Our brand philosophy is simple — deliver thoughtfully designed baby
                care solutions that parents can trust every day. From feeding time
                to early oral care, MA &amp; PA products are developed with both
                comfort and durability in mind.
              </p>
              <div className="mt-6" style={{ height: 2, width: 60, background: GOLD }} />
              <p className="mt-4" style={{ fontFamily: FONT_HEADING, fontSize: 20, fontStyle: "italic", color: GOLD }}>
                Every product is a promise.
              </p>
            </div>
          </div>
        </section>

        {/* ─── SECTION 3 — Bento Grid Product Range ─── */}
        <section className="py-16 md:py-24 overflow-hidden" style={{ background: CREAM }}>
          <div className="container space-y-12">
            <div
              data-reveal
              className="text-center transition-all duration-700"
              style={{ opacity: 0, transform: "translateY(40px)" }}
            >
              <h2 style={{ fontFamily: FONT_HEADING, fontSize: "clamp(36px, 4vw, 52px)", color: PLUM }}>
                Thoughtfully Designed Product Range
              </h2>
              <GoldLine className="mx-auto mt-4" width={60} />
              <p className="mx-auto mt-4 max-w-[500px]" style={{ fontFamily: FONT_BODY, fontSize: 16, color: TEXT }}>
                MA &amp; PA offers a focused range of infant feeding and baby care
                products manufactured with precision and care.
              </p>
            </div>

            {/* Bento grid */}
            <div className="grid gap-4 md:grid-cols-3 md:grid-rows-2">
              {/* Cell 1 — Feeding Bottles (2 col span) */}
              <div
                data-reveal
                className="group cursor-pointer rounded-3xl p-10 transition-all duration-300 hover:-translate-y-1.5 hover:shadow-2xl md:col-span-2"
                style={{ background: BLUSH, opacity: 0, transform: "translateY(40px)" }}
              >
                <Baby className="mb-5 h-16 w-16" style={{ color: GOLD }} />
                <h3 style={{ fontFamily: FONT_HEADING, fontSize: 32, color: PLUM }}>{products[0].title}</h3>
                <p className="mt-3 max-w-lg" style={{ fontFamily: FONT_BODY, fontSize: 16, lineHeight: 1.8, color: TEXT }}>
                  {products[0].description}
                </p>
                <ArrowRight className="mt-4 h-5 w-5 transition-transform group-hover:translate-x-1" style={{ color: GOLD }} />
              </div>

              {/* Cell 2 — Nipples (dark) */}
              <div
                data-reveal
                className="cursor-pointer rounded-3xl p-8 transition-all duration-300 hover:-translate-y-1.5 hover:shadow-2xl"
                style={{ background: PLUM, opacity: 0, transform: "translateY(40px)", transitionDelay: "100ms" }}
              >
                <Droplets className="mb-4 h-12 w-12" style={{ color: GOLD }} />
                <h3 style={{ fontFamily: FONT_HEADING, fontSize: 28, color: "#fff" }}>{products[1].title}</h3>
                <p className="mt-3" style={{ fontFamily: FONT_BODY, fontSize: 15, lineHeight: 1.8, color: "rgba(255,255,255,0.7)" }}>
                  {products[1].description}
                </p>
              </div>

              {/* Cell 3 — Stat card */}
              <div
                data-reveal
                className="flex cursor-pointer flex-col items-center justify-center rounded-3xl p-8 transition-all duration-300 hover:-translate-y-1.5 hover:shadow-2xl"
                style={{ background: CREAM, border: `1px solid ${ROSE}`, opacity: 0, transform: "translateY(40px)", transitionDelay: "200ms" }}
              >
                <span style={{ fontFamily: FONT_HEADING, fontSize: 80, lineHeight: 1, color: GOLD }}>58+</span>
                <span
                  className="mt-2 text-center"
                  style={{ fontFamily: FONT_BODY, fontSize: 14, textTransform: "uppercase", letterSpacing: "0.1em", color: PLUM }}
                >
                  Years of Manufacturing Excellence
                </span>
              </div>

              {/* Cell 4 — Quote card */}
              <div
                data-reveal
                className="flex cursor-pointer items-center justify-center rounded-3xl p-8 transition-all duration-300 hover:-translate-y-1.5 hover:shadow-2xl"
                style={{ background: BLUSH, opacity: 0, transform: "translateY(40px)", transitionDelay: "300ms" }}
              >
                <p className="text-center" style={{ fontFamily: FONT_HEADING, fontSize: 22, fontStyle: "italic", color: GOLD, lineHeight: 1.5 }}>
                  &ldquo;Crafted for little hands, trusted by loving mothers.&rdquo;
                </p>
              </div>

              {/* Cell 5 — Oral Hygiene (2 col span) */}
              <div
                data-reveal
                className="cursor-pointer rounded-3xl bg-white p-10 transition-all duration-300 hover:-translate-y-1.5 hover:shadow-2xl md:col-span-2"
                style={{ borderTop: `3px solid ${GOLD}`, opacity: 0, transform: "translateY(40px)", transitionDelay: "400ms" }}
              >
                <div className="flex flex-col gap-6 md:flex-row md:items-start">
                  <div className="flex-shrink-0">
                    <SmilePlus className="h-14 w-14" style={{ color: GOLD }} />
                    <h3 className="mt-3" style={{ fontFamily: FONT_HEADING, fontSize: 28, color: PLUM }}>
                      {products[2].title}
                    </h3>
                  </div>
                  <p className="md:mt-4" style={{ fontFamily: FONT_BODY, fontSize: 16, lineHeight: 1.8, color: TEXT }}>
                    {products[2].description}
                  </p>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* ─── SECTION 4 — Manufactured with Precision ─── */}
        <section className="py-16 md:py-24 overflow-hidden" style={{ background: BLUSH }}>
          <div className="container grid items-center gap-12 md:grid-cols-2">
            {/* Left — text */}
            <div
              data-reveal
              className="space-y-6 transition-all duration-700"
              style={{ opacity: 0, transform: "translateX(-40px) scale(1)" }}
            >
              <span
                className="inline-block rounded-full px-4 py-1.5"
                style={{
                  border: `1px solid ${GOLD}`,
                  color: GOLD,
                  fontFamily: FONT_BODY,
                  fontSize: 11,
                  textTransform: "uppercase",
                  letterSpacing: "0.15em",
                }}
              >
                Our Manufacturing
              </span>

              <h2 style={{ fontFamily: FONT_HEADING, fontSize: "clamp(36px, 4vw, 52px)", color: PLUM, lineHeight: 1.15 }}>
                Manufactured with Precision
              </h2>
              <GoldLine className="!mx-0" />

              <p style={{ fontFamily: FONT_BODY, fontSize: 17, lineHeight: 1.9, color: TEXT }}>
                All MA &amp; PA products are manufactured by Borivli Rubber Works
                (BRW), established in 1966. With decades of experience in rubber
                and molding technologies, BRW ensures that every MA &amp; PA
                product meets strict quality control and safety standards.
              </p>
              <p style={{ fontFamily: FONT_BODY, fontSize: 17, lineHeight: 1.9, color: TEXT }}>
                Our facilities utilize advanced dipping, compression molding, and
                injection molding processes to deliver consistent, reliable
                products trusted by distributors and families alike.
              </p>

              {/* Stat pills */}
              <div className="flex flex-wrap gap-3 pt-2">
                {stats.map((s) => (
                  <div
                    key={s.label}
                    className="flex items-center gap-2 rounded-full bg-white px-5 py-3 shadow-sm"
                  >
                    <span style={{ fontFamily: FONT_HEADING, fontSize: 28, color: GOLD }}>{s.value}</span>
                    <span style={{ fontFamily: FONT_BODY, fontSize: 12, color: PLUM }}>{s.label}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Right — image with gold frame */}
            <div
              data-reveal
              className="relative transition-all duration-700 delay-200"
              style={{ opacity: 0, transform: "translateX(40px) scale(1)" }}
            >
              <div
                className="absolute w-full h-full rounded-3xl"
                style={{ border: `2px solid ${GOLD}`, bottom: -16, right: -16, zIndex: 0 }}
              />
              <div className="overflow-hidden rounded-3xl relative z-10">
                <img
                  ref={parallaxRef}
                  src={manufacturingImg}
                  alt="Modern manufacturing facility"
                  className="w-full object-cover shadow-lg"
                  style={{ maxHeight: 420, willChange: "transform" }}
                />
              </div>
            </div>
          </div>
        </section>

        {/* ─── SECTION 5 — Supporting Parents (Dark Lifestyle) ─── */}
        <section className="py-16 md:py-24 overflow-hidden" style={{ background: PLUM }}>
          <div className="container">
            <div
              data-reveal
              className="mx-auto max-w-3xl space-y-6 text-center transition-all duration-700"
              style={{ opacity: 0, transform: "translateY(40px)" }}
            >
              <h2 style={{ fontFamily: FONT_HEADING, fontSize: "clamp(40px, 5vw, 60px)", color: "#fff", lineHeight: 1.15 }}>
                Supporting Parents at Every Step
              </h2>
              <GoldLine className="mx-auto" width={60} />
              <p
                className="mx-auto max-w-[680px]"
                style={{ fontFamily: FONT_BODY, fontSize: 18, lineHeight: 2, color: "rgba(255,255,255,0.72)" }}
              >
                Parenting is a journey filled with important milestones. MA &amp; PA
                aims to simplify daily routines with products that combine safety,
                practicality, and thoughtful design.
              </p>
              <p
                className="mx-auto max-w-[680px]"
                style={{ fontFamily: FONT_BODY, fontSize: 18, lineHeight: 2, color: "rgba(255,255,255,0.72)" }}
              >
                By blending manufacturing expertise with a deep understanding of
                infant care needs, we continue to create dependable solutions for
                families.
              </p>
            </div>

            {/* Feature cards */}
            <div className="mx-auto mt-12 grid max-w-4xl gap-6 sm:grid-cols-3">
              {features.map((f, i) => (
                <div
                  key={f.label}
                  data-reveal
                  className="cursor-pointer rounded-[20px] p-8 text-center transition-all duration-300 hover:-translate-y-1.5"
                  style={{
                    background: "rgba(255,255,255,0.06)",
                    border: "1px solid rgba(201,168,76,0.25)",
                    opacity: 0,
                    transform: "translateY(40px)",
                    transitionDelay: `${i * 120}ms`,
                  }}
                  onMouseEnter={(e) => {
                    e.currentTarget.style.borderColor = GOLD;
                  }}
                  onMouseLeave={(e) => {
                    e.currentTarget.style.borderColor = "rgba(201,168,76,0.25)";
                  }}
                >
                  <f.icon className="mx-auto mb-4 h-10 w-10" style={{ color: GOLD }} />
                  <h4 style={{ fontFamily: FONT_BODY, fontSize: 16, fontWeight: 700, color: "#fff" }}>{f.label}</h4>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* ─── SECTION 6 — CTA ─── */}
        <section
          className="relative py-20 md:py-28 overflow-hidden"
          style={{ background: `linear-gradient(135deg, ${CREAM}, ${BLUSH}, ${ROSE})` }}
        >
          {/* glow */}
          <div
            className="pointer-events-none absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 rounded-full"
            style={{ width: 600, height: 600, background: "rgba(232,196,184,0.3)", filter: "blur(80px)" }}
          />

          <div
            data-reveal
            className="container relative mx-auto max-w-2xl space-y-6 text-center transition-all duration-700"
            style={{ opacity: 0, transform: "translateY(30px) scale(0.95)" }}
          >
            <h2 style={{ fontFamily: FONT_HEADING, fontSize: "clamp(40px, 5vw, 64px)", color: PLUM, lineHeight: 1.15 }}>
              Discover the MA &amp; PA Collection
            </h2>
            <p style={{ fontFamily: FONT_BODY, fontSize: 18, color: TEXT }}>
              Explore our range of infant feeding and baby care products designed
              with care and manufactured with precision.
            </p>
            <div>
              <Button
                asChild
                className="mt-2 transition-all duration-300 hover:scale-[1.03]"
                style={{
                  background: PLUM,
                  color: CREAM,
                  fontFamily: FONT_HEADING,
                  fontStyle: "italic",
                  fontSize: 16,
                  padding: "20px 56px",
                  borderRadius: 50,
                  height: "auto",
                }}
                onMouseEnter={(e) => {
                  (e.currentTarget as HTMLElement).style.background = GOLD;
                  (e.currentTarget as HTMLElement).style.color = PLUM;
                }}
                onMouseLeave={(e) => {
                  (e.currentTarget as HTMLElement).style.background = PLUM;
                  (e.currentTarget as HTMLElement).style.color = CREAM;
                }}
              >
                <Link to="/products">Explore Products</Link>
              </Button>
            </div>
          </div>
        </section>
      </div>
    </>
  );
};

export default Brand;
