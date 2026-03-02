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
    <section className="relative min-h-screen overflow-hidden">
      {/* ── Parallax Background ── */}
      <div ref={bgRef} className="absolute inset-0 will-change-transform" style={{ top: '-10%', bottom: '-10%' }}>
        <img
          src={heroImg}
          alt="Mother feeding baby with a premium feeding bottle"
          className="h-full w-full object-cover object-right-center animate-ken-burns"
          style={{ objectPosition: 'right center' }}
        />
      </div>

      {/* ── Overlay: strong left, transparent right ── */}
      <div
        className="absolute inset-0"
        style={{
          background: 'linear-gradient(to right, rgba(15,20,50,0.80) 0%, rgba(15,20,50,0.40) 55%, transparent 75%)',
        }}
      />

      {/* ── Rose wash on right (subtle) ── */}
      <div
        className="absolute inset-0"
        style={{
          background: 'linear-gradient(to left, rgba(120,50,70,0.15), transparent 50%)',
        }}
      />

      {/* ── Grain texture ── */}
      <div className="absolute inset-0 hero-grain" />

      {/* ── Decorative arcs (right side) ── */}
      <div
        className="absolute hidden md:block pointer-events-none"
        style={{
          right: '-8%',
          top: '10%',
          width: '600px',
          height: '600px',
          borderRadius: '50%',
          border: '1px solid rgba(255,255,255,0.08)',
        }}
      />
      <div
        className="absolute hidden md:block pointer-events-none"
        style={{
          right: '5%',
          top: '25%',
          width: '350px',
          height: '350px',
          borderRadius: '50%',
          border: '1px solid rgba(255,255,255,0.05)',
        }}
      />

      {/* ── Floating particles ── */}
      <div className="hero-particle" style={{ top: '20%', left: '10%', animationDelay: '0s' }} />
      <div className="hero-particle" style={{ top: '60%', left: '25%', animationDelay: '2s' }} />
      <div className="hero-particle" style={{ top: '35%', left: '40%', animationDelay: '4s' }} />
      <div className="hero-particle" style={{ top: '75%', left: '15%', animationDelay: '1s' }} />

      {/* ── 2-Column Grid ── */}
      <div className="relative z-10 grid min-h-screen grid-cols-1 md:grid-cols-2">
        {/* LEFT: Text content */}
        <div className="flex flex-col justify-center px-6 pt-32 pb-24 md:pt-0 md:pb-0 md:pl-20 md:pr-12">
          {/* Gold line accent */}
          <div
            className="hero-stagger-1 mb-6"
            style={{ width: '80px', height: '2px', backgroundColor: '#c9a84c' }}
          />

          {/* Badge */}
          <div
            className="hero-stagger-1 hero-badge-shimmer relative mb-6 inline-flex self-start overflow-hidden rounded-full px-5 py-1.5"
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
          <h1 className="mb-6 max-w-xl">
            <span className="hero-stagger-1 block font-display text-3xl font-bold leading-[1.1] tracking-tight text-white sm:text-4xl md:text-5xl lg:text-6xl">
              Borivli Rubber Works –
            </span>
            <span className="hero-stagger-2 block font-display text-3xl font-bold leading-[1.1] tracking-tight text-white sm:text-4xl md:text-5xl lg:text-6xl">
              Trusted Infant Care
            </span>
            <span className="hero-stagger-3 block font-display text-3xl font-bold leading-[1.1] tracking-tight text-white sm:text-4xl md:text-5xl lg:text-6xl">
              Manufacturer Since{" "}
              <span style={{ color: '#c9a84c' }}>1966</span>
            </span>
          </h1>

          {/* Subtext */}
          <p className="hero-stagger-4 mb-8 max-w-md font-body text-base leading-[1.75] text-white/80 md:text-lg">
            Manufacturers of high-quality infant feeding bottles, nipples, and
            baby oral hygiene products designed with safety, precision, and care.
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

        {/* RIGHT: Empty — image shows through */}
        <div className="hidden md:block" aria-hidden="true" />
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
