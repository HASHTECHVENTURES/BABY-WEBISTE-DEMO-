import { useEffect, useRef, useState } from "react";
import { Link } from "react-router-dom";
import { Heart } from "lucide-react";
import { Button } from "@/components/ui/button";

const PLUM = "#2D1B1E";
const GOLD = "#C9A84C";
const CREAM = "#FDF8F4";
const MAIN_IMAGE = "https://images.unsplash.com/photo-1555252333-9f8e92e65df9?w=600";
const SMALL_IMAGE = "https://images.unsplash.com/photo-1515488042361-ee00e0ddd4e4?w=300";

const TRUST_PILLS = ["BIS Certified", "Safety Tested", "Since 1966"];

export default function MaPaBrandSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const leftRef = useRef<HTMLDivElement>(null);
  const rightRef = useRef<HTMLDivElement>(null);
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
      className="relative overflow-hidden py-20 md:py-28"
      style={{
        background: "linear-gradient(135deg, #FDF8F4 0%, #FEF3EF 50%, #E8C4B8 100%)",
      }}
    >
      <div className="container grid items-center gap-12 lg:grid-cols-[45fr_55fr] lg:gap-16">
        {/* LEFT — Image area */}
        <div
          ref={leftRef}
          className="relative flex justify-center lg:justify-end"
          style={{
            opacity: visible ? 1 : 0,
            transform: visible ? "translateX(0)" : "translateX(-60px)",
            transition: "opacity 0.8s ease-out, transform 0.8s ease-out",
          }}
        >
          <div className="relative w-full max-w-md">
            {/* Soft blush circle behind */}
            <div
              className="absolute left-1/2 top-1/2 z-0 -translate-x-1/2 -translate-y-1/2 rounded-full"
              style={{
                width: 400,
                height: 400,
                background: "rgba(232,196,184,0.4)",
                filter: "blur(80px)",
              }}
            />

            {/* Main image with parallax */}
            <div ref={mainImgRef} className="relative z-10 transition-transform duration-100 will-change-transform">
              <div
                className="relative overflow-hidden rounded-[32px]"
                style={{
                  height: 580,
                  boxShadow: "0 24px 48px rgba(45, 27, 30, 0.12)",
                }}
              >
                <img
                  src={MAIN_IMAGE}
                  alt="MA & PA lifestyle — mother and baby"
                  className="h-full w-full object-cover"
                  loading="lazy"
                />
              </div>

              {/* Floating card — Trusted by Mothers */}
              <div
                className="mapa-float-card absolute right-4 top-6 z-20 flex items-center gap-2 rounded-2xl bg-white px-6 py-4 shadow-lg"
                style={{ borderRadius: 16 }}
              >
                <Heart className="h-5 w-5 shrink-0" style={{ color: GOLD }} aria-hidden />
                <span
                  className="text-[13px] font-medium"
                  style={{ fontFamily: "'DM Sans', sans-serif", color: PLUM }}
                >
                  Trusted by Mothers
                </span>
              </div>

              {/* Floating badge — Est. 1966 */}
              <div
                className="absolute bottom-6 left-6 z-20 rounded-full px-5 py-2"
                style={{ backgroundColor: GOLD }}
              >
                <span
                  className="font-serif italic text-white"
                  style={{ fontFamily: "'Cormorant Garamond', serif", fontSize: "14px" }}
                >
                  Est. 1966
                </span>
              </div>

              {/* Overlapping small image bottom right */}
              <div
                className="absolute -bottom-6 -right-4 z-10 overflow-hidden rounded-[20px]"
                style={{
                  height: 200,
                  width: 280,
                  boxShadow: "0 16px 40px rgba(45, 27, 30, 0.18)",
                }}
              >
                <img
                  src={SMALL_IMAGE}
                  alt="Baby with sipper cup"
                  className="h-full w-full object-cover"
                  loading="lazy"
                />
              </div>
            </div>
          </div>
        </div>

        {/* RIGHT — Text */}
        <div
          ref={rightRef}
          className="relative space-y-6"
          style={{
            opacity: visible ? 1 : 0,
            transform: visible ? "translateX(0)" : "translateX(60px)",
            transition: "opacity 0.8s ease-out, transform 0.8s ease-out",
            transitionDelay: "0.1s",
          }}
        >
          <span
            className="inline-block rounded-full border px-4 py-1.5 text-xs font-semibold uppercase tracking-wider"
            style={{ borderColor: GOLD, color: GOLD, fontFamily: "'DM Sans', sans-serif" }}
          >
            A Brand by Borivli Rubber Works
          </span>

          <h2
            className="font-serif text-4xl font-bold leading-tight md:text-5xl"
            style={{
              fontFamily: "'Playfair Display', serif",
              fontSize: "52px",
              color: PLUM,
            }}
          >
            Meet MA &amp; PA —
            <br />
            Where Every First
            <br />
            Feels Special.
          </h2>

          <div
            className="h-1 rounded-full"
            style={{ width: 60, backgroundColor: GOLD }}
          />

          <p
            className="max-w-xl text-[17px] leading-[2]"
            style={{
              fontFamily: "'Nunito Sans', sans-serif",
              color: "#4A5568",
            }}
          >
            Our dedicated baby care brand — combining the warmth of parenthood with 58 years of
            manufacturing precision. Every product is crafted with love, certified for safety,
            and trusted by mothers.
          </p>

          {/* Trust pills */}
          <div className="flex flex-wrap gap-3">
            {TRUST_PILLS.map((label) => (
              <span
                key={label}
                className="flex items-center gap-2 rounded-full bg-white px-5 py-2.5 shadow-sm"
                style={{
                  fontFamily: "'DM Sans', sans-serif",
                  fontSize: "13px",
                  color: PLUM,
                }}
              >
                <span
                  className="h-2 w-2 shrink-0 rounded-full"
                  style={{ backgroundColor: GOLD }}
                />
                {label}
              </span>
            ))}
          </div>

          <div className="pt-2">
            <Button
              asChild
              className="mapa-cta rounded-full font-serif italic transition-all duration-300 hover:scale-[1.03]"
              style={{
                backgroundColor: PLUM,
                color: CREAM,
                fontFamily: "'Playfair Display', serif",
                padding: "20px 48px",
                height: "auto",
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
