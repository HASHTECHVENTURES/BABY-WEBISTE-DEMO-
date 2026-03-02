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
    <section className="relative min-h-screen overflow-hidden flex items-center">
      {/* ── Parallax Background ── */}
      <div ref={bgRef} className="absolute inset-0 will-change-transform" style={{ top: '-10%', bottom: '-10%' }}>
        <img
          src={heroImg}
          alt="Mother feeding baby with a premium feeding bottle"
          className="h-full w-full object-cover animate-ken-burns"
        />
      </div>

      {/* ── Overlay Layer 1: Navy gradient ── */}
      <div
        className="absolute inset-0"
        style={{
          background: 'linear-gradient(to top right, rgba(15,20,50,0.75), transparent 70%)',
        }}
      />

      {/* ── Overlay Layer 2: Rose wash on right ── */}
      <div
        className="absolute inset-0"
        style={{
          background: 'linear-gradient(to left, rgba(120,50,70,0.25), transparent 50%)',
        }}
      />

      {/* ── Overlay Layer 3: Grain texture ── */}
      <div className="absolute inset-0 hero-grain" />

      {/* ── Decorative arc circle ── */}
      <div
        className="absolute hidden md:block"
        style={{
          right: '-8%',
          top: '10%',
          width: '600px',
          height: '600px',
          borderRadius: '50%',
          border: '1px solid rgba(255,255,255,0.12)',
          pointerEvents: 'none',
        }}
      />
      <div
        className="absolute hidden md:block"
        style={{
          right: '5%',
          top: '25%',
          width: '350px',
          height: '350px',
          borderRadius: '50%',
          border: '1px solid rgba(255,255,255,0.07)',
          pointerEvents: 'none',
        }}
      />

      {/* ── Floating particles ── */}
      <div className="hero-particle" style={{ top: '20%', left: '15%', animationDelay: '0s' }} />
      <div className="hero-particle" style={{ top: '60%', right: '20%', animationDelay: '2s' }} />
      <div className="hero-particle" style={{ top: '35%', right: '35%', animationDelay: '4s' }} />
      <div className="hero-particle" style={{ top: '75%', left: '40%', animationDelay: '1s' }} />

      {/* ── Content ── */}
      <div className="container relative z-10 flex flex-col items-start justify-center gap-6 pt-32 pb-24 md:py-0">
        {/* Gold line accent */}
        <div
          className="hero-stagger-1"
          style={{ width: '80px', height: '2px', backgroundColor: '#c9a84c' }}
        />

        {/* Badge */}
        <div className="hero-stagger-1 hero-badge-shimmer relative overflow-hidden rounded-full px-5 py-1.5"
          style={{
            border: '1px solid #c9a84c',
            color: '#c9a84c',
            background: 'rgba(201,168,76,0.08)',
          }}
        >
          <span className="font-body text-xs font-medium tracking-wide">
            Trusted Infant Care Manufacturer Since 1966
          </span>
        </div>

        {/* Headline */}
        <h1 className="max-w-3xl">
          <span className="hero-stagger-1 block font-display text-4xl font-bold leading-[1.1] tracking-tight text-white md:text-6xl lg:text-7xl">
            Borivli Rubber Works –
          </span>
          <span className="hero-stagger-2 block font-display text-4xl font-bold leading-[1.1] tracking-tight text-white md:text-6xl lg:text-7xl">
            Trusted Infant Care
          </span>
          <span className="hero-stagger-3 block font-display text-4xl font-bold leading-[1.1] tracking-tight text-white md:text-6xl lg:text-7xl">
            Manufacturer Since{" "}
            <span style={{ color: '#c9a84c' }}>1966</span>
          </span>
        </h1>

        {/* Subtext */}
        <p className="hero-stagger-4 max-w-xl font-body text-base leading-[1.75] text-white/80 md:text-lg">
          Manufacturers of high-quality infant feeding bottles, nipples, and
          baby oral hygiene products designed with safety, precision, and care.
        </p>

        {/* Buttons */}
        <div className="hero-stagger-4 flex flex-wrap gap-4 pt-2">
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

      {/* ── Scroll Indicator ── */}
      <div className="absolute bottom-8 left-1/2 z-10 -translate-x-1/2 flex flex-col items-center gap-1 hero-stagger-4">
        <span className="font-body text-[10px] font-medium uppercase tracking-[0.2em] text-white/60">
          Scroll
        </span>
        <ChevronDown className="h-4 w-4 text-white/60 animate-scroll-bounce" />
      </div>
    </section>
  );
};

export default HeroSection;
