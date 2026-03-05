import { useEffect, useRef, useState } from "react";
import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import {
  Tooltip,
  TooltipContent,
  TooltipProvider,
  TooltipTrigger,
} from "@/components/ui/tooltip";

const MAP_IMAGE = "https://images.unsplash.com/photo-1589519160732-576f165b9aad?w=1400";
const GOLD = "#C9A84C";
const NAVY = "#1A1F36";

const COUNTRIES = [
  { flag: "🇸🇦", name: "Middle East" },
  { flag: "🇺🇸", name: "USA" },
  { flag: "🇮🇱", name: "Israel" },
  { flag: "🇷🇺", name: "Russia" },
  { flag: "🇿🇦", name: "South Africa" },
];

/** Approximate % position on a typical world map (left%, top%) */
const DOT_POSITIONS: { left: number; top: number }[] = [
  { left: 72, top: 42 },
  { left: 18, top: 38 },
  { left: 56, top: 42 },
  { left: 64, top: 22 },
  { left: 56, top: 72 },
];

export default function ExportSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const headingRef = useRef<HTMLDivElement>(null);
  const pillsRef = useRef<HTMLDivElement>(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const el = sectionRef.current;
    if (!el) return;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) setVisible(true);
      },
      { threshold: 0.15 }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  return (
    <TooltipProvider delayDuration={0}>
      <section
        ref={sectionRef}
        className="relative min-h-[90vh] w-full overflow-hidden py-20 md:min-h-screen md:py-28"
      >
        {/* Full background map */}
        <div className="absolute inset-0">
          <img
            src={MAP_IMAGE}
            alt=""
            className="h-full w-full object-cover object-center"
            loading="lazy"
          />
          <div
            className="absolute inset-0"
            style={{ background: "rgba(10,15,40,0.82)" }}
          />
        </div>

        {/* Pulsing gold dots on map */}
        {COUNTRIES.map((c, i) => (
          <Tooltip key={c.name}>
            <TooltipTrigger asChild>
              <div
                className="export-dot absolute z-20 cursor-default"
                style={{
                  left: `${DOT_POSITIONS[i].left}%`,
                  top: `${DOT_POSITIONS[i].top}%`,
                  transform: "translate(-50%, -50%)",
                }}
                aria-label={c.name}
              >
                <span className="export-dot-pulse export-dot-pulse-1" />
                <span className="export-dot-pulse export-dot-pulse-2" />
                <span className="export-dot-core" />
              </div>
            </TooltipTrigger>
            <TooltipContent
              side="top"
              className="border-0 bg-white/95 px-4 py-2 text-sm font-medium text-[#1A1F36] shadow-lg"
            >
              {c.name}
            </TooltipContent>
          </Tooltip>
        ))}

        {/* Content over map */}
        <div className="container relative z-10 flex min-h-[80vh] flex-col items-center justify-between py-12 md:min-h-[85vh]">
          {/* Top — heading */}
          <div
            ref={headingRef}
            className="mx-auto max-w-3xl text-center"
            style={{
              opacity: visible ? 1 : 0,
              transform: visible ? "translateY(0)" : "translateY(-30px)",
              transition: "opacity 0.8s ease-out, transform 0.8s ease-out",
            }}
          >
            <span
              className="inline-block uppercase tracking-[0.2em]"
              style={{
                fontFamily: "'DM Sans', sans-serif",
                fontSize: "12px",
                color: GOLD,
              }}
            >
              Global Presence
            </span>
            <h2
              className="mt-4 font-serif text-4xl font-semibold leading-tight text-white md:text-5xl"
              style={{
                fontFamily: "'Cormorant Garamond', serif",
                fontSize: "56px",
              }}
            >
              Trusted Across 50+ Countries.
              <br />
              Loved by Millions of Babies.
            </h2>
            <div
              className="mx-auto mt-4 h-0.5 rounded-full"
              style={{ width: 60, backgroundColor: GOLD }}
            />
          </div>

          {/* Bottom — country pills + button */}
          <div className="flex w-full flex-col items-center gap-8">
            <div
              ref={pillsRef}
              className="flex flex-wrap justify-center gap-3"
            >
              {COUNTRIES.map((c, i) => (
                <span
                  key={c.name}
                  className="export-pill rounded-full border px-6 py-2.5 text-sm font-medium text-white backdrop-blur-md transition-all duration-300"
                  style={{
                    backgroundColor: "rgba(255,255,255,0.10)",
                    borderColor: GOLD,
                    borderWidth: "1px",
                    fontFamily: "'DM Sans', sans-serif",
                    fontSize: "14px",
                    opacity: visible ? 1 : 0,
                    transform: visible ? "translateY(0)" : "translateY(24px)",
                    transition: `opacity 0.5s ease-out, transform 0.5s ease-out, background 0.3s, color 0.3s`,
                    transitionDelay: visible ? `${0.1 * i + 0.2}s` : "0s",
                  }}
                >
                  <span className="mr-2">{c.flag}</span>
                  {c.name}
                </span>
              ))}
            </div>
            <Button
              asChild
              variant="outline"
              className="export-map-cta rounded-full border-2 font-medium transition-all duration-300"
              style={{
                borderColor: GOLD,
                color: "white",
                padding: "16px 40px",
                fontFamily: "'DM Sans', sans-serif",
              }}
            >
              <Link to="/export">Explore Export Opportunities →</Link>
            </Button>
          </div>
        </div>
      </section>
    </TooltipProvider>
  );
}
