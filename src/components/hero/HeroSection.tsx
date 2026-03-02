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
    <section className="relative h-screen w-full overflow-hidden">
      {/* Full-width background image */}
      <div ref={bgRef} className="absolute inset-0 will-change-transform" style={{ top: '-10%', bottom: '-10%' }}>
        <img
          src={heroImg}
          alt="Mother feeding baby with a premium feeding bottle"
          className="h-full w-full object-cover animate-ken-burns"
          style={{ objectPosition: 'right center' }}
        />
      </div>

      {/* Gradient overlay: dark left → transparent right */}
      <div
        className="absolute inset-0"
        style={{
          background: 'linear-gradient(to right, rgba(10,15,40,0.82) 0%, rgba(10,15,40,0.60) 45%, rgba(10,15,40,0.10) 75%, transparent 100%)',
        }}
      />

      {/* Grain texture */}
      <div className="absolute inset-0 hero-grain" />

      {/* Floating particles */}
      <div className="hero-particle" style={{ top: '20%', left: '10%', animationDelay: '0s' }} />
      <div className="hero-particle" style={{ top: '60%', left: '25%', animationDelay: '2s' }} />
      <div className="hero-particle" style={{ top: '35%', left: '40%', animationDelay: '4s' }} />
      <div className="hero-particle" style={{ top: '75%', left: '15%', animationDelay: '1s' }} />

      {/* Content — left-aligned */}
      <div className="relative z-10 flex h-full items-center">
        <div className="w-full max-w-[520px] px-6 md:pl-20 md:pr-8">
          {/* Gold line */}
          <div className="hero-stagger-1 mb-6" style={{ width: '80px', height: '2px', backgroundColor: '#c9a84c' }} />

          {/* Badge */}
          <div
            className="hero-stagger-1 hero-badge-shimmer relative mb-6 inline-flex overflow-hidden rounded-full px-5 py-1.5"
            style={{ border: '1px solid #c9a84c', color: '#c9a84c', background: 'rgba(201,168,76,0.08)' }}
          >
            <span className="font-body text-xs font-medium tracking-wide">Since 1966</span>
          </div>

          {/* Headline */}
          <h1 className="mb-6">
            <span className="hero-stagger-1 block font-display text-3xl font-bold leading-[1.1] tracking-tight text-white sm:text-4xl md:text-5xl lg:text-6xl">
              Crafting <span style={{ color: '#c9a84c' }}>Safe</span>
            </span>
            <span className="hero-stagger-2 block font-display text-3xl font-bold leading-[1.1] tracking-tight text-white sm:text-4xl md:text-5xl lg:text-6xl">
              Infant Care
            </span>
            <span className="hero-stagger-3 block font-display text-3xl font-bold leading-[1.1] tracking-tight text-white sm:text-4xl md:text-5xl lg:text-6xl">
              Products
            </span>
          </h1>

          {/* Subtext */}
          <p className="hero-stagger-4 mb-8 max-w-md font-body text-base leading-[1.75] text-white/80 md:text-lg">
            High-quality infant feeding bottles, nipples, and baby oral hygiene products — designed with safety, precision, and care.
          </p>

          {/* Buttons */}
          <div className="hero-stagger-4 flex flex-wrap gap-4">
            <Link
              to="/products"
              className="hero-btn-primary group relative overflow-hidden rounded px-9 py-4 font-body text-sm font-medium text-white transition-all duration-300"
              style={{ backgroundColor: '#1a1f36', letterSpacing: '0.04em' }}
            >
              <span className="relative z-10">Explore Products</span>
            </Link>
            <Link
              to="/contact"
              className="hero-btn-outline relative overflow-hidden rounded px-9 py-4 font-body text-sm font-medium text-white transition-all duration-300"
              style={{ border: '1.5px solid rgba(255,255,255,0.6)', letterSpacing: '0.04em' }}
            >
              <span className="relative z-10">Partner With Us</span>
            </Link>
          </div>
        </div>
      </div>

      {/* Scroll indicator */}
      <div className="absolute bottom-8 left-1/2 z-10 -translate-x-1/2 flex flex-col items-center gap-1 hero-stagger-4">
        <span className="font-body text-[10px] font-medium uppercase tracking-[0.2em] text-white/60">Scroll</span>
        <ChevronDown className="h-4 w-4 text-white/60 animate-scroll-bounce" />
      </div>
    </section>
  );
};

export default HeroSection;
