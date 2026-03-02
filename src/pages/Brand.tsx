import { useEffect, useRef } from "react";
import { Link } from "react-router-dom";
import { Baby, Droplets, SmilePlus, ShieldCheck, Heart, Globe, ShieldHalf } from "lucide-react";
import { Button } from "@/components/ui/button";

import heroImg from "@/assets/hero-mother-baby.jpg";
import careTrustImg from "@/assets/brand-care-trust.jpg";
import manufacturingImg from "@/assets/brand-manufacturing.jpg";
import parentsImg from "@/assets/brand-parents.jpg";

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
      { threshold: 0.15 }
    );
    children.forEach((c) => observer.observe(c));
    return () => observer.disconnect();
  }, []);
  return ref;
}

const GoldLine = ({ className = "" }: { className?: string }) => (
  <div className={`mx-auto h-[2px] w-[60px] ${className}`} style={{ background: "#c9a84c" }} />
);

const Brand = () => {
  const wrapRef = useScrollReveal();

  return (
    <div ref={wrapRef}>
      {/* ─── SECTION 1 — HERO ─── */}
      <section style={{ background: "#fdf8f4" }} className="py-16 md:py-24 overflow-hidden">
        <div className="container grid items-center gap-12 md:grid-cols-2">
          {/* Left text */}
          <div
            data-reveal
            className="space-y-6 transition-all duration-700"
            style={{ opacity: 0, transform: "translateY(40px)" }}
          >
            <span
              className="inline-block font-body text-xs uppercase tracking-[0.12em]"
              style={{ color: "#c9a84c" }}
            >
              MA &amp; PA by Borivli Rubber Works
            </span>

            <h1
              className="font-display leading-[1.2] tracking-tight"
              style={{ fontSize: "clamp(36px, 5vw, 58px)", color: "#1a1f36" }}
            >
              MA &amp; PA – Designed with Care, Made with Precision
            </h1>

            <GoldLine className="!mx-0" />

            <p className="font-body text-[17px] leading-[1.9]" style={{ color: "#4a5568" }}>
              A dedicated baby care brand by Borivli Rubber Works, focused on
              comfort, safety, and trust for growing families.
            </p>
            <p className="font-body text-[17px] leading-[1.9]" style={{ color: "#4a5568" }}>
              MA &amp; PA represents our commitment to combining emotional warmth
              with manufacturing excellence. Every product is thoughtfully
              designed for infants and carefully crafted using the technical
              expertise of Borivli Rubber Works.
            </p>
          </div>

          {/* Right image with gold offset frame */}
          <div
            data-reveal
            className="relative transition-all duration-700 delay-200"
            style={{ opacity: 0, transform: "translateY(40px)" }}
          >
            {/* Gold offset frame */}
            <div
              className="absolute top-3 left-3 w-full h-full rounded-[20px]"
              style={{ border: "2px solid #c9a84c" }}
            />
            <img
              src={heroImg}
              alt="Mother feeding baby with MA & PA products"
              className="relative z-10 w-full rounded-[20px] object-cover shadow-lg"
            />
          </div>
        </div>
      </section>

      {/* ─── SECTION 2 — Care You Can Trust ─── */}
      <section className="bg-white py-16 md:py-24 overflow-hidden">
        <div className="container grid items-center gap-12 md:grid-cols-2">
          {/* Left image */}
          <div
            data-reveal
            className="relative transition-all duration-700"
            style={{ opacity: 0, transform: "translateY(40px) scale(0.8)" }}
          >
            <div
              className="absolute top-3 left-3 w-full h-full rounded-[20px]"
              style={{ border: "2px solid #c9a84c" }}
            />
            <img
              src={careTrustImg}
              alt="Mother caring for newborn baby"
              className="relative z-10 w-full rounded-[20px] object-cover shadow-lg"
              style={{ maxHeight: 420 }}
            />
          </div>

          {/* Right text */}
          <div
            data-reveal
            className="space-y-6 transition-all duration-700 delay-150"
            style={{ opacity: 0, transform: "translateY(40px)" }}
          >
            <h2
              className="font-display text-[42px] leading-tight tracking-tight"
              style={{ color: "#1a1f36" }}
            >
              Care You Can Trust
            </h2>
            <GoldLine className="!mx-0" />
            <p className="font-body text-[17px] leading-[1.9]" style={{ color: "#4a5568" }}>
              MA &amp; PA was created to support parents during the most
              important stages of early childhood. We understand that infant care
              requires products that are not only functional but also safe,
              gentle, and reliable.
            </p>
            <p className="font-body text-[17px] leading-[1.9]" style={{ color: "#4a5568" }}>
              Our brand philosophy is simple — deliver thoughtfully designed baby
              care solutions that parents can trust every day. From feeding time
              to early oral care, MA &amp; PA products are developed with both
              comfort and durability in mind.
            </p>
          </div>
        </div>
      </section>

      {/* ─── SECTION 3 — Product Range ─── */}
      <section
        className="py-16 md:py-24 overflow-hidden"
        style={{ background: "linear-gradient(180deg, #fdf8f4 0%, #fef3ef 100%)" }}
      >
        <div className="container space-y-12 text-center">
          <div
            data-reveal
            className="mx-auto max-w-xl space-y-4 transition-all duration-700"
            style={{ opacity: 0, transform: "translateY(40px)" }}
          >
            <h2
              className="font-display text-[48px] leading-tight tracking-tight"
              style={{ color: "#1a1f36" }}
            >
              Thoughtfully Designed Product Range
            </h2>
            <GoldLine />
            <p className="font-body text-[16px] mx-auto max-w-[500px]" style={{ color: "#4a5568" }}>
              MA &amp; PA offers a focused range of infant feeding and baby care
              products manufactured with precision and care.
            </p>
          </div>

          <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
            {products.map((product, i) => (
              <div
                key={product.title}
                data-reveal
                className="group rounded-[20px] bg-white p-8 text-center transition-all duration-[350ms]"
                style={{
                  opacity: 0,
                  transform: "translateY(40px)",
                  transitionDelay: `${i * 150}ms`,
                  border: "1px solid #e8e0d0",
                  boxShadow: "0 8px 40px rgba(0,0,0,0.07)",
                  borderTop: "3px solid #c9a84c",
                }}
                onMouseEnter={(e) => {
                  const el = e.currentTarget;
                  el.style.transform = "translateY(-10px)";
                  el.style.boxShadow = "0 16px 50px rgba(0,0,0,0.12)";
                  el.style.border = "1px solid #c9a84c";
                  el.style.borderTop = "3px solid #c9a84c";
                }}
                onMouseLeave={(e) => {
                  const el = e.currentTarget;
                  el.style.transform = "translateY(0)";
                  el.style.boxShadow = "0 8px 40px rgba(0,0,0,0.07)";
                  el.style.border = "1px solid #e8e0d0";
                  el.style.borderTop = "3px solid #c9a84c";
                }}
              >
                <div
                  className="mx-auto mb-5 flex h-[60px] w-[60px] items-center justify-center rounded-full"
                  style={{ background: "#fef3ef" }}
                >
                  <product.icon className="h-7 w-7" style={{ color: "#c9a84c" }} />
                </div>
                <h3
                  className="font-display text-[26px] mb-3"
                  style={{ color: "#1a1f36" }}
                >
                  {product.title}
                </h3>
                <p
                  className="font-body text-[15px] leading-[1.8]"
                  style={{ color: "#4a5568" }}
                >
                  {product.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ─── SECTION 4 — Manufactured with Precision ─── */}
      <section className="py-16 md:py-24 overflow-hidden" style={{ background: "#1a1f36" }}>
        <div className="container grid items-center gap-12 md:grid-cols-2">
          {/* Left text */}
          <div
            data-reveal
            className="space-y-6 transition-all duration-700"
            style={{ opacity: 0, transform: "translateY(40px)" }}
          >
            <h2
              className="font-display text-[48px] leading-tight tracking-tight text-white"
            >
              Manufactured with Precision
            </h2>
            <GoldLine className="!mx-0" />
            <p className="font-body text-[17px] leading-[1.9]" style={{ color: "rgba(255,255,255,0.75)" }}>
              All MA &amp; PA products are manufactured by Borivli Rubber Works
              (BRW), established in 1966. With decades of experience in rubber
              and molding technologies, BRW ensures that every MA &amp; PA
              product meets strict quality control and safety standards.
            </p>
            <p className="font-body text-[17px] leading-[1.9]" style={{ color: "rgba(255,255,255,0.75)" }}>
              Our facilities utilize advanced dipping, compression molding, and
              injection molding processes to deliver consistent, reliable
              products trusted by distributors and families alike.
            </p>
          </div>

          {/* Right: image + stats overlay */}
          <div
            data-reveal
            className="relative transition-all duration-700 delay-200"
            style={{ opacity: 0, transform: "translateY(40px)" }}
          >
            <img
              src={manufacturingImg}
              alt="Modern manufacturing facility"
              className="w-full rounded-[20px] object-cover shadow-lg"
              style={{ maxHeight: 380 }}
            />
            <div
              className="mt-4 rounded-[20px] p-6 grid grid-cols-3 gap-6 text-center"
              style={{
                background: "rgba(255,255,255,0.06)",
                border: "1px solid rgba(201,168,76,0.3)",
              }}
            >
              {stats.map((s) => (
                <div key={s.label}>
                  <div
                    className="font-display text-[48px] leading-none"
                    style={{ color: "#c9a84c" }}
                  >
                    {s.value}
                  </div>
                  <div
                    className="mt-2 font-body text-[13px] uppercase tracking-wider text-white"
                  >
                    {s.label}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ─── SECTION 5 — Supporting Parents ─── */}
      <section
        className="relative py-16 md:py-24 overflow-hidden"
        style={{ background: "#fdf8f4" }}
      >
        {/* Background image */}
        <div className="pointer-events-none absolute inset-0">
          <img
            src={parentsImg}
            alt=""
            className="h-full w-full object-cover"
            style={{ opacity: 0.15 }}
          />
        </div>

        <div
          data-reveal
          className="container relative mx-auto max-w-3xl space-y-6 text-center transition-all duration-700"
          style={{ opacity: 0, transform: "translateY(40px)" }}
        >
          <h2
            className="font-display text-[52px] leading-tight tracking-tight"
            style={{ color: "#1a1f36" }}
          >
            Supporting Parents at Every Step
          </h2>
          <GoldLine />
          <p
            className="mx-auto max-w-[640px] font-body text-[17px] leading-[1.9]"
            style={{ color: "#4a5568" }}
          >
            Parenting is a journey filled with important milestones. MA &amp; PA
            aims to simplify daily routines with products that combine safety,
            practicality, and thoughtful design.
          </p>
          <p
            className="mx-auto max-w-[640px] font-body text-[17px] leading-[1.9]"
            style={{ color: "#4a5568" }}
          >
            By blending manufacturing expertise with a deep understanding of
            infant care needs, we continue to create dependable solutions for
            families.
          </p>

          {/* Feature points */}
          <div className="flex flex-wrap items-center justify-center gap-8 pt-4">
            {features.map((f) => (
              <div key={f.label} className="flex items-center gap-2">
                <f.icon className="h-5 w-5" style={{ color: "#c9a84c" }} />
                <span
                  className="font-body text-[14px] font-medium"
                  style={{ color: "#1a1f36" }}
                >
                  {f.label}
                </span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ─── SECTION 6 — CTA ─── */}
      <section
        className="relative py-16 md:py-24 overflow-hidden"
        style={{ background: "#1a1f36" }}
      >
        {/* Diagonal texture + gold glow */}
        <div
          className="pointer-events-none absolute inset-0"
          style={{
            backgroundImage:
              "repeating-linear-gradient(135deg, rgba(255,255,255,0.02) 0px, rgba(255,255,255,0.02) 1px, transparent 1px, transparent 12px)",
          }}
        />
        <div
          className="pointer-events-none absolute inset-0"
          style={{
            background:
              "radial-gradient(ellipse at center, rgba(201,168,76,0.10) 0%, transparent 70%)",
          }}
        />

        <div
          data-reveal
          className="container relative mx-auto max-w-2xl space-y-6 text-center transition-all duration-700"
          style={{ opacity: 0, transform: "translateY(40px)" }}
        >
          <h2 className="font-display text-[56px] leading-tight tracking-tight text-white">
            Discover the MA &amp; PA Collection
          </h2>
          <p className="font-body text-[17px]" style={{ color: "rgba(255,255,255,0.70)" }}>
            Explore our range of infant feeding and baby care products designed
            with care and manufactured with precision.
          </p>
          <div
            data-reveal
            className="transition-all duration-500 delay-300"
            style={{ opacity: 0, transform: "translateY(40px) scale(0.9)" }}
          >
            <Button
              asChild
              className="mt-2 rounded font-body text-[15px] font-medium transition-all duration-300 hover:scale-[1.02]"
              style={{
                background: "#c9a84c",
                color: "#1a1f36",
                padding: "18px 48px",
                height: "auto",
              }}
              onMouseEnter={(e) => {
                (e.currentTarget as HTMLElement).style.background = "#b8962e";
              }}
              onMouseLeave={(e) => {
                (e.currentTarget as HTMLElement).style.background = "#c9a84c";
              }}
            >
              <Link to="/products">Explore Products</Link>
            </Button>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Brand;
