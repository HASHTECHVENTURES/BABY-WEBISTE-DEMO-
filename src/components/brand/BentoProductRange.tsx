import { useEffect, useRef, useState } from "react";
import { Baby, Droplets, SmilePlus, ArrowRight } from "lucide-react";
import bentoFeedingBottle from "@/assets/bento-feeding-bottle.png";
import bentoNipple from "@/assets/bento-nipple.png";
import bottleBrush from "@/assets/products/bottle-brush.jpg";

const PLUM = "#2d1b1e";
const GOLD = "#c9a84c";
const CREAM = "#fdf8f4";
const BLUSH = "#fef3ef";
const TEXT = "#5a4a4a";
const FONT_HEADING = "'Playfair Display', serif";
const FONT_BODY = "'Nunito Sans', 'DM Sans', sans-serif";

/* ── count-up hook ── */
function useCountUp(target: number, duration = 1400) {
  const [count, setCount] = useState(0);
  const ref = useRef<HTMLDivElement>(null);
  const started = useRef(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const obs = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting && !started.current) {
          started.current = true;
          const start = performance.now();
          const step = (now: number) => {
            const t = Math.min((now - start) / duration, 1);
            const ease = 1 - Math.pow(1 - t, 3);
            setCount(Math.round(ease * target));
            if (t < 1) requestAnimationFrame(step);
          };
          requestAnimationFrame(step);
        }
      },
      { threshold: 0.5 }
    );
    obs.observe(el);
    return () => obs.disconnect();
  }, [target, duration]);

  return { count, ref };
}

/* ── staggered reveal hook ── */
function useBentoReveal() {
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const cells = el.querySelectorAll<HTMLElement>("[data-bento]");
    const obs = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            (entry.target as HTMLElement).style.opacity = "1";
            (entry.target as HTMLElement).style.transform = "translateY(0) scale(1)";
            obs.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.1 }
    );
    cells.forEach((c) => obs.observe(c));
    return () => obs.disconnect();
  }, []);
  return ref;
}

const APPLE_EASE = "cubic-bezier(0.22, 1, 0.36, 1)";

const BentoProductRange = () => {
  const gridRef = useBentoReveal();
  const stat = useCountUp(58);

  return (
    <section className="py-16 md:py-24 overflow-hidden" style={{ background: CREAM }}>
      <div className="container space-y-12">
        {/* Heading */}
        <div className="text-center">
          <h2 style={{ fontFamily: FONT_HEADING, fontSize: "clamp(36px, 4vw, 52px)", color: PLUM }}>
            Thoughtfully Designed Product Range
          </h2>
          <div className="mx-auto mt-4" style={{ height: 2, width: 60, background: GOLD }} />
          <p className="mx-auto mt-4 max-w-[500px]" style={{ fontFamily: FONT_BODY, fontSize: 16, color: TEXT }}>
            MA &amp; PA offers a focused range of infant feeding and baby care
            products manufactured with precision and care.
          </p>
        </div>

        {/* Bento grid — 12 col */}
        <div
          ref={gridRef}
          className="bento-grid grid gap-4"
        >
          <style>{`
            .bento-grid { grid-template-columns: repeat(12, 1fr); }
            @media (max-width: 768px) {
              .bento-grid { grid-template-columns: 1fr !important; }
              .bento-grid > * { grid-column: 1 / -1 !important; grid-row: auto !important; }
            }
          `}</style>
          {/* ── CELL 1 — Feeding Bottles (col 1-7, row 1-2) ── */}
          <div
            data-bento
            className="group cursor-pointer overflow-hidden relative p-6 sm:p-8 md:p-10 lg:p-14 rounded-2xl md:rounded-[28px]"
            style={{
              gridColumn: "1 / 8",
              gridRow: "1 / 3",
              background: BLUSH,
              opacity: 0,
              transform: "scale(0.96)",
              transition: `all 0.7s ${APPLE_EASE}`,
              transitionDelay: "0s",
            }}
            onMouseEnter={(e) => {
              e.currentTarget.style.transform = "translateY(-8px) scale(1)";
              e.currentTarget.style.boxShadow = "0 20px 60px rgba(0,0,0,0.12)";
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.transform = "translateY(0) scale(1)";
              e.currentTarget.style.boxShadow = "none";
            }}
          >
            <div className="relative z-10 max-w-full sm:max-w-[55%]">
              <Baby className="mb-4 sm:mb-5 h-10 w-10 sm:h-12 sm:w-12" style={{ color: GOLD }} />
              <h3 className="text-2xl sm:text-3xl md:text-[38px]" style={{ fontFamily: FONT_HEADING, color: PLUM }}>Feeding Bottles</h3>
              <p className="mt-2 sm:mt-3 text-sm sm:text-base" style={{ fontFamily: FONT_BODY, lineHeight: 1.8, color: TEXT }}>
                Engineered for safe and comfortable feeding, our bottles are designed to support natural flow while ensuring durability and ease of use.
              </p>
              <div className="mt-6 flex items-center gap-3">
                <span
                  className="inline-block rounded-full px-4 py-1.5"
                  style={{ background: GOLD, color: "#fff", fontFamily: FONT_BODY, fontSize: 12, fontWeight: 600 }}
                >
                  Most Popular
                </span>
              </div>
            </div>
            {/* Right image */}
            <div className="absolute right-0 top-0 bottom-0 w-[45%] sm:w-[40%] overflow-hidden rounded-r-2xl md:rounded-r-[28px]">
              <img
                src={bentoFeedingBottle}
                alt="Baby feeding bottle"
                loading="lazy"
                decoding="async"
                className="h-full w-full object-cover"
              />
            </div>
            {/* Arrow bottom right */}
            <div className="absolute bottom-8 right-8 z-10">
              <ArrowRight className="h-6 w-6 transition-transform group-hover:translate-x-1" style={{ color: GOLD }} />
            </div>
          </div>

          {/* ── CELL 2 — Nipples (col 8-12, row 1) ── */}
          <div
            data-bento
            className="cursor-pointer overflow-hidden relative p-6 sm:p-8 md:p-10 rounded-2xl md:rounded-[28px]"
            style={{
              gridColumn: "8 / 13",
              gridRow: "1 / 2",
              background: PLUM,
              opacity: 0,
              transform: "translateY(20px)",
              transition: `all 0.7s ${APPLE_EASE}`,
              transitionDelay: "0.1s",
              border: "1px solid transparent",
            }}
            onMouseEnter={(e) => {
              e.currentTarget.style.transform = "translateY(-6px) scale(1)";
              e.currentTarget.style.borderColor = GOLD;
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.transform = "translateY(0) scale(1)";
              e.currentTarget.style.borderColor = "transparent";
            }}
          >
            {/* Background mood image */}
            <img
              src={bentoNipple}
              alt=""
              loading="lazy"
              decoding="async"
              className="absolute inset-0 h-full w-full object-cover"
              style={{ opacity: 0.15, borderRadius: 28 }}
            />
            <div className="relative z-10 min-w-0">
              <Droplets className="mb-3 sm:mb-4 h-10 w-10 sm:h-12 sm:w-12" style={{ color: GOLD }} />
              <h3 className="text-xl sm:text-2xl md:text-[32px]" style={{ fontFamily: FONT_HEADING, color: "#fff" }}>Nipples</h3>
              <p className="mt-2 sm:mt-3 text-sm sm:text-[15px]" style={{ fontFamily: FONT_BODY, lineHeight: 1.8, color: "rgba(255,255,255,0.70)" }}>
                Crafted with soft, high-quality materials to provide a natural feeding experience and reliable performance.
              </p>
            </div>
            <div className="absolute bottom-6 right-6 z-10">
              <ArrowRight className="h-5 w-5" style={{ color: "#fff" }} />
            </div>
          </div>

          {/* ── CELL 3 — Stat Card (col 8-9, row 2) ── */}
          <div
            ref={stat.ref}
            data-bento
            className="flex flex-col items-center justify-center text-center p-6 sm:p-8 md:p-10 rounded-2xl md:rounded-[28px]"
            style={{
              gridColumn: "8 / 10",
              gridRow: "2 / 3",
              background: GOLD,
              opacity: 0,
              transform: "scale(0.96)",
              transition: `all 0.7s ${APPLE_EASE}`,
              transitionDelay: "0.2s",
            }}
          >
            <span className="text-5xl sm:text-6xl md:text-[72px] leading-none" style={{ fontFamily: FONT_HEADING, color: "#fff" }}>
              {stat.count}+
            </span>
            <span
              className="mt-2"
              style={{
                fontFamily: FONT_BODY,
                fontSize: 13,
                color: "#fff",
                textTransform: "uppercase",
                letterSpacing: "0.12em",
              }}
            >
              Years of Excellence
            </span>
          </div>

          {/* ── CELL 4 — Quote Card (col 10-12, row 2) ── */}
          <div
            data-bento
            className="relative flex items-center justify-center"
            style={{
              gridColumn: "10 / 13",
              gridRow: "2 / 3",
              background: "#fff",
              borderRadius: 28,
              padding: 40,
              opacity: 0,
              transform: "translateY(20px)",
              transition: `all 0.7s ${APPLE_EASE}`,
              transitionDelay: "0.25s",
            }}
          >
            <span
              className="absolute top-4 left-6"
              style={{ fontFamily: FONT_HEADING, fontSize: 80, color: GOLD, opacity: 0.3, lineHeight: 1 }}
            >
              &ldquo;
            </span>
            <p className="text-base sm:text-lg md:text-xl" style={{ fontFamily: FONT_HEADING, fontStyle: "italic", color: PLUM, lineHeight: 1.5, textAlign: "center" }}>
              Crafted for little hands, trusted by loving mothers.
            </p>
          </div>

          {/* ── CELL 5 — Oral Hygiene (col 1-12, row 3) ── */}
          <div
            data-bento
            className="cursor-pointer overflow-hidden relative p-6 sm:p-8 md:p-10 lg:p-14 rounded-2xl md:rounded-[28px] min-h-[180px] sm:min-h-[200px]"
            style={{
              gridColumn: "1 / 13",
              gridRow: "3 / 4",
              background: `radial-gradient(ellipse at center, rgba(201,168,76,0.12), transparent 70%)`,
              backgroundColor: PLUM,
              opacity: 0,
              transform: "translateY(30px)",
              transition: `all 0.7s ${APPLE_EASE}`,
              transitionDelay: "0.3s",
              border: "1px solid transparent",
            }}
            onMouseEnter={(e) => { e.currentTarget.style.borderColor = GOLD; }}
            onMouseLeave={(e) => { e.currentTarget.style.borderColor = "transparent"; }}
          >
            <div className="relative z-10 grid items-center gap-4 sm:gap-6 md:gap-8 md:grid-cols-3">
              <div className="min-w-0">
                <SmilePlus className="mb-2 sm:mb-3 h-8 w-8 sm:h-10 sm:w-10" style={{ color: GOLD }} />
                <h3 className="text-2xl sm:text-3xl md:text-[36px]" style={{ fontFamily: FONT_HEADING, color: "#fff" }}>Oral Hygiene</h3>
              </div>
              <p className="text-sm sm:text-base min-w-0" style={{ fontFamily: FONT_BODY, lineHeight: 1.8, color: "rgba(255,255,255,0.72)" }}>
                Gentle baby oral brushes designed to introduce early dental care in a safe and effective way.
              </p>
              <div className="hidden md:block" />
            </div>
            {/* Watermark number */}
            <span
              className="absolute bottom-2 right-12 hidden md:block"
              style={{ fontFamily: FONT_HEADING, fontSize: 120, color: "rgba(255,255,255,0.06)", lineHeight: 1, pointerEvents: "none" }}
            >
              03
            </span>
            {/* Right image */}
            <div className="absolute right-0 top-0 bottom-0 w-[35%] overflow-hidden hidden md:block" style={{ borderRadius: "0 28px 28px 0" }}>
              <img
                src={bottleBrush}
                alt="Baby oral care"
                loading="lazy"
                decoding="async"
                className="h-full w-full object-cover"
              />
              {/* Fade overlay */}
              <div
                className="absolute inset-0"
                style={{ background: `linear-gradient(to right, ${PLUM} 0%, transparent 100%)` }}
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default BentoProductRange;
