import { useEffect, useRef, useState } from "react";
import { Link } from "react-router-dom";
import { Heart } from "lucide-react";
import { Button } from "@/components/ui/button";

const NAVY = "#1A1F36";
const GOLD = "#C9A84C";
const CREAM = "#FDF8F4";
const MAIN_IMAGE = "https://images.unsplash.com/photo-1555252333-9f8e92e65df9?w=600";
const SMALL_IMAGE = "https://images.unsplash.com/photo-1515488042361-ee00e0ddd4e4?w=300";

const TRUST_PILLS = ["BIS Certified", "Safety Tested", "Since 1966"];

export default function MaPaBrandSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const mainImgRef = useRef<HTMLDivElement>(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const el = sectionRef.current;
    if (!el) return;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) setVisible(true);
      },
      { threshold: 0.1 }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    const el = mainImgRef.current;
    if (!el) return;
    const onScroll = () => {
      const rect = el.getBoundingClientRect();
      const centerY = rect.top + rect.height / 2;
      const viewportCenter = window.innerHeight / 2;
      const offset = (centerY - viewportCenter) * 0.2;
      el.style.transform = `translateY(${offset}px)`;
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <section
      ref={sectionRef}
      className="relative overflow-hidden"
      style={{ backgroundColor: CREAM, padding: "120px 0" }}
    >
      <div className="container grid items-center gap-12 lg:grid-cols-[45fr_55fr] lg:gap-16">
        {/* LEFT — Image area */}
        <div
          className="relative flex justify-center lg:justify-end"
          style={{
            opacity: visible ? 1 : 0,
            transform: visible ? "translateX(0)" : "translateX(-60px)",
            transition: "opacity 0.8s ease-out, transform 0.8s ease-out",
          }}
        >
          <div className="relative w-full max-w-md">
            <div
              className="absolute left-1/2 top-1/2 z-0 -translate-x-1/2 -translate-y-1/2 rounded-full"
              style={{ width: 400, height: 400, background: "rgba(232,196,184,0.5)", filter: "blur(80px)" }}
            />
            <div ref={mainImgRef} className="relative z-10 transition-transform duration-100 will-change-transform">
              <div className="relative overflow-hidden rounded-[32px]" style={{ height: 560, boxShadow: "0 24px 48px rgba(45, 27, 30, 0.12)" }}>
                <img src={MAIN_IMAGE} alt="MA & PA lifestyle — mother and baby" className="h-full w-full object-cover" loading="lazy" />
              </div>
              <div className="mapa-float-card absolute right-4 top-6 z-20 flex items-center gap-2 rounded-2xl bg-white px-5 py-3 shadow-lg" style={{ borderRadius: 16 }}>
                <Heart className="h-5 w-5 shrink-0" style={{ color: GOLD }} aria-hidden />
                <span className="text-[13px] font-medium" style={{ fontFamily: "'DM Sans', sans-serif", color: NAVY }}>Trusted by 1000s of Mothers</span>
              </div>
              <div className="absolute bottom-6 left-6 z-20 rounded-full px-5 py-2" style={{ backgroundColor: GOLD }}>
                <span className="font-serif italic text-white" style={{ fontFamily: "'Cormorant Garamond', serif", fontSize: "14px" }}>Est. 1966</span>
              </div>
              <div className="absolute -bottom-5 -right-5 z-10 overflow-hidden rounded-[20px]" style={{ height: 180, width: 180, boxShadow: "0 16px 40px rgba(45, 27, 30, 0.18)", border: "4px solid white" }}>
                <img src={SMALL_IMAGE} alt="Baby with sipper cup" className="h-full w-full object-cover" loading="lazy" />
              </div>
            </div>
          </div>
        </div>

        {/* RIGHT — Text */}
        <div
          className="relative space-y-6"
          style={{
            opacity: visible ? 1 : 0,
            transform: visible ? "translateX(0)" : "translateX(60px)",
            transition: "opacity 0.8s ease-out, transform 0.8s ease-out",
            transitionDelay: "0.1s",
          }}
        >
          <span
            className="inline-block text-xs font-semibold uppercase tracking-[0.3em]"
            style={{ color: GOLD, fontFamily: "'DM Sans', sans-serif", fontSize: "11px" }}
          >
            A BRAND BY BORIVLI RUBBER WORKS
          </span>

          <h2
            className="font-serif text-4xl font-bold leading-tight md:text-5xl"
            style={{ fontFamily: "'Playfair Display', serif", fontSize: "52px", color: NAVY }}
          >
            Meet MA &amp; PA —
            <br />
            Where Every First
            <br />
            Feels Special.
          </h2>

          <div className="h-1 rounded-full" style={{ width: 60, backgroundColor: GOLD }} />

          <p
            className="max-w-xl text-[17px] leading-[2]"
            style={{ fontFamily: "'DM Sans', sans-serif", color: "#4A5568" }}
          >
            Our dedicated baby care brand — combining the warmth of parenthood with 58 years of
            manufacturing precision. Every product is crafted with love, certified for safety,
            and trusted by mothers.
          </p>

          <div className="flex flex-wrap gap-3">
            {TRUST_PILLS.map((label) => (
              <span
                key={label}
                className="flex items-center gap-2 rounded-full bg-white px-5 py-2.5 shadow-sm"
                style={{ fontFamily: "'DM Sans', sans-serif", fontSize: "13px", color: NAVY, border: "1px solid rgba(201,168,76,0.4)" }}
              >
                <span className="h-2 w-2 shrink-0 rounded-full" style={{ backgroundColor: GOLD }} />
                {label}
              </span>
            ))}
          </div>

          <div className="pt-2">
            <Button
              asChild
              className="mapa-cta rounded-full font-serif italic transition-all duration-300 hover:scale-[1.03]"
              style={{
                backgroundColor: NAVY,
                color: "#FFFFFF",
                fontFamily: "'Playfair Display', serif",
                padding: "20px 48px",
                height: "auto",
                fontSize: "18px",
              }}
            >
              <Link to="/brand">Explore MA &amp; PA</Link>
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
}
