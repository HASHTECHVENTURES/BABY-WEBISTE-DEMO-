import { useEffect, useRef } from "react";
import { Link } from "react-router-dom";
import { ChevronDown } from "lucide-react";
import heroImg from "@/assets/hero-mother-baby.jpg";

const HeroSection = () => {
  const bgRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const onScroll = () => {
      if (bgRef.current) {
        bgRef.current.style.transform = `translateY(${window.scrollY * 0.4}px)`;
      }
    };

    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <section className="relative overflow-hidden">
      {/* Desktop background image layer (visible through right column only) */}
      <div
        ref={bgRef}
        className="absolute inset-0 hidden md:block will-change-transform"
        style={{ top: "-10%", bottom: "-10%" }}
      >
        <img
          src={heroImg}
          alt="Mother feeding baby with a premium feeding bottle"
          className="h-full w-full object-cover animate-ken-burns"
          style={{ objectPosition: "right center" }}
        />
      </div>

      {/* STRICT 2-column layout */}
      <div className="relative z-10 grid min-h-screen grid-cols-1 md:grid-cols-2">
        {/* LEFT COLUMN: Text panel only */}
        <div
          className="flex flex-col justify-center px-6 py-20 md:px-20"
          style={{ backgroundColor: "rgba(10, 15, 40, 0.88)" }}
        >
          <div
            className="hero-stagger-1 mb-6"
            style={{ width: "80px", height: "2px", backgroundColor: "#c9a84c" }}
          />

          <div
            className="hero-stagger-1 hero-badge-shimmer relative mb-6 inline-flex self-start overflow-hidden rounded-full px-5 py-1.5"
            style={{
              border: "1px solid #c9a84c",
              color: "#c9a84c",
              background: "rgba(201,168,76,0.08)",
            }}
          >
            <span className="font-body text-xs font-medium tracking-wide">
              Trusted Infant Care Manufacturer Since 1966
            </span>
          </div>

          <h1 className="mb-6 max-w-xl">
            <span className="hero-stagger-1 block font-display text-3xl font-bold leading-[1.1] tracking-tight text-white sm:text-4xl md:text-5xl lg:text-6xl">
              Borivli Rubber Works –
            </span>
            <span className="hero-stagger-2 block font-display text-3xl font-bold leading-[1.1] tracking-tight text-white sm:text-4xl md:text-5xl lg:text-6xl">
              Trusted Infant Care
            </span>
            <span className="hero-stagger-3 block font-display text-3xl font-bold leading-[1.1] tracking-tight text-white sm:text-4xl md:text-5xl lg:text-6xl">
              Manufacturer Since <span style={{ color: "#c9a84c" }}>1966</span>
            </span>
          </h1>

          <p className="hero-stagger-4 mb-8 max-w-md font-body text-base leading-[1.75] text-white/80 md:text-lg">
            Manufacturers of high-quality infant feeding bottles, nipples, and baby oral hygiene products designed with
            safety, precision, and care.
          </p>

          <div className="hero-stagger-4 flex flex-wrap gap-4">
            <Link
              to="/products"
              className="hero-btn-primary group relative overflow-hidden rounded px-9 py-4 font-body text-sm font-medium text-white transition-all duration-300"
              style={{ backgroundColor: "#1a1f36", letterSpacing: "0.04em" }}
            >
              <span className="relative z-10">Explore Products</span>
            </Link>

            <Link
              to="/contact"
              className="hero-btn-outline relative overflow-hidden rounded px-9 py-4 font-body text-sm font-medium text-white transition-all duration-300"
              style={{ border: "1.5px solid rgba(255,255,255,0.6)", letterSpacing: "0.04em" }}
            >
              <span className="relative z-10">Partner With Us</span>
            </Link>
          </div>

          <div className="hero-stagger-4 mt-10 flex flex-col items-start gap-1">
            <span className="font-body text-[10px] font-medium uppercase tracking-[0.2em] text-white/60">Scroll</span>
            <ChevronDown className="h-4 w-4 text-white/60 animate-scroll-bounce" />
          </div>
        </div>

        {/* RIGHT COLUMN: Empty (image-only through background) */}
        <div className="hidden md:block" aria-hidden="true" />
      </div>

      {/* Mobile image block (stacked below text) */}
      <div className="relative h-[42vh] md:hidden">
        <img
          src={heroImg}
          alt="Mother feeding baby with a premium feeding bottle"
          className="h-full w-full object-cover"
          style={{ objectPosition: "right center" }}
        />
      </div>
    </section>
  );
};

export default HeroSection;
