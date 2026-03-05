import { useEffect, useRef, useState } from "react";
import { Link } from "react-router-dom";
import heroImg1 from "@/assets/hero-mother-baby.jpg";
import heroImg2 from "@/assets/hero-mother-baby-2.png";

const heroImages = [heroImg1, heroImg2];

const HeroSection = () => {
  const bgRef = useRef<HTMLDivElement>(null);
  const [currentIndex, setCurrentIndex] = useState(0);

  // Preload first hero image as soon as component mounts so it loads faster
  useEffect(() => {
    const link = document.createElement("link");
    link.rel = "preload";
    link.as = "image";
    link.href = heroImg1;
    document.head.appendChild(link);
    return () => { if (link.parentNode) link.parentNode.removeChild(link); };
  }, []);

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
            fetchPriority={i === 0 ? "high" : undefined}
            decoding="async"
          />
        ))}
      </div>

      {/* ── Overlay Layer 1: Navy gradient ── */}
      <div
        className="absolute inset-0"
        style={{
          background: 'linear-gradient(to top right, rgba(15,20,50,0.75), transparent 70%)'
        }} />


      {/* ── Overlay Layer 2: Rose wash on right ── */}
      <div
        className="absolute inset-0"
        style={{
          background: 'linear-gradient(to left, rgba(120,50,70,0.25), transparent 50%)'
        }} />


      {/* ── Overlay Layer: Darken bottom only for text readability ── */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background: 'linear-gradient(to top, rgba(10,15,40,0.70) 0%, transparent 50%)'
        }} />


      {/* ── Overlay Layer 3: Grain texture ── */}
      <div className="absolute inset-0 hero-grain" />



      {/* ── Floating particles ── */}
      <div className="hero-particle" style={{ top: '20%', left: '15%', animationDelay: '0s' }} />
      <div className="hero-particle" style={{ top: '60%', right: '20%', animationDelay: '2s' }} />
      <div className="hero-particle" style={{ top: '35%', right: '35%', animationDelay: '4s' }} />
      <div className="hero-particle" style={{ top: '75%', left: '40%', animationDelay: '1s' }} />

      {/* ── Content (bottom left) ── */}
      <div
        className="relative z-10 flex w-full max-w-2xl flex-col items-start gap-4 sm:gap-5 px-4 pl-5 pb-10 pt-[100px] sm:pl-6 sm:pb-12 sm:pt-[120px] md:pl-12 md:pb-16 lg:pl-[80px] lg:pb-[80px]">

        {/* Badge */}
        <span
          className="hero-stagger-1 inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-4 py-1.5 text-xs font-medium uppercase tracking-widest text-white/90 backdrop-blur-sm"
        >
          Since 1966 — Trusted Worldwide
        </span>


        {/* Headline */}
        <h1 className="hero-stagger-1 w-full text-left font-display text-2xl font-bold leading-[1.2] tracking-tight text-white xs:text-3xl sm:text-4xl md:text-5xl lg:text-6xl">
          Every Sip. Every Smile.{" "}
          <span style={{ color: '#c9a84c' }}>Every First.</span>
        </h1>

        {/* Subtext */}
        <p className="hero-stagger-4 max-w-xl font-body text-sm leading-[1.6] text-white/90 sm:text-base md:text-lg">
          Trusted baby care manufacturer since 1966.
        </p>

        {/* Buttons */}
        <div className="hero-stagger-4 flex flex-wrap gap-3 sm:gap-4 pt-2">
          <Link
            to="/products"
            className="hero-btn-primary group relative overflow-hidden rounded px-6 py-3.5 sm:px-9 sm:py-4 font-body text-sm font-medium text-white transition-all duration-300 min-h-[44px] inline-flex items-center justify-center touch-manipulation"
            style={{ backgroundColor: '#1a1f36', letterSpacing: '0.04em' }}>
            <span className="relative z-10">Explore Products</span>
          </Link>
          <Link
            to="/contact"
            className="hero-btn-outline relative overflow-hidden rounded px-6 py-3.5 sm:px-9 sm:py-4 font-body text-sm font-medium text-white transition-all duration-300 min-h-[44px] inline-flex items-center justify-center touch-manipulation"
            style={{ border: '1.5px solid rgba(255,255,255,0.6)', letterSpacing: '0.04em' }}>
            <span className="relative z-10">Partner With Us</span>
          </Link>
        </div>
      </div>

    </section>);

};

export default HeroSection;