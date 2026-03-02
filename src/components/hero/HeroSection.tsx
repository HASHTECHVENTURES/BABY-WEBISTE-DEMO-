import { useEffect, useRef, useState } from "react";
import { Link } from "react-router-dom";
import { ChevronDown } from "lucide-react";
import heroImg1 from "@/assets/hero-mother-baby.jpg";
import heroImg2 from "@/assets/hero-mother-baby-2.png";
import heroImg3 from "@/assets/hero-mother-baby-3.png";

const heroImages = [heroImg1, heroImg2, heroImg3];

const HeroSection = () => {
  const bgRef = useRef<HTMLDivElement>(null);
  const [currentIndex, setCurrentIndex] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentIndex((prev) => (prev + 1) % heroImages.length);
    }, 5000);
    return () => clearInterval(interval);
  }, []);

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
    <section className="relative min-h-screen overflow-hidden flex items-end">
      {/* ── Parallax Background with Slideshow ── */}
      <div ref={bgRef} className="absolute inset-0 will-change-transform" style={{ top: '-10%', bottom: '-10%' }}>
        {heroImages.map((src, i) => (
          <img
            key={i}
            src={src}
            alt="Mother and baby"
            className="absolute inset-0 h-full w-full object-cover transition-opacity duration-1000 ease-in-out"
            style={{ opacity: i === currentIndex ? 1 : 0 }}
          />
        ))}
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

      {/* ── Overlay Layer: Darken bottom only for text readability ── */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background: 'linear-gradient(to top, rgba(10,15,40,0.70) 0%, transparent 50%)',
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

      {/* ── Content (bottom left) ── */}
      <div
        className="relative z-10 flex w-full max-w-2xl flex-col items-start gap-5 pl-6 pb-12 pt-[120px] md:pl-12 md:pb-16 lg:pl-[80px] lg:pb-[80px]"
      >
        {/* Badge */}
        <div
          className="hero-stagger-1 rounded-full border px-4 py-1.5 font-body text-xs font-medium tracking-wide"
          style={{ borderColor: '#c9a84c', color: '#c9a84c', background: 'rgba(201,168,76,0.08)' }}
        >
          Since 1966
        </div>

        {/* Headline */}
        <h1 className="hero-stagger-1 w-full text-left font-display text-3xl font-bold leading-[1.2] tracking-tight text-white sm:text-4xl md:text-5xl lg:text-6xl">
          Every Sip. Every Smile.{" "}
          <span style={{ color: '#c9a84c' }}>Every First.</span>
        </h1>

        {/* Subtext */}
        <p className="hero-stagger-4 max-w-xl font-body text-base leading-[1.6] text-white/90 md:text-lg">
          High-quality infant feeding bottles, nipples, and baby oral hygiene products — crafted with safety, precision, and care since 1966.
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
