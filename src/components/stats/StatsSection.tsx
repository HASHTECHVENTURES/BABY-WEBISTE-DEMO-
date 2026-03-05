import { useEffect, useRef, useState } from "react";

const GOLD = "#C9A84C";
const STATS_BG_IMAGE = "https://images.unsplash.com/photo-1557804506-669a67965ba0?w=1200";
const COUNT_DURATION = 2000; // 2s

const STATS = [
  { value: 58, suffix: "+", label: "Years of Manufacturing" },
  { value: 3, suffix: "", label: "Production Facilities" },
  { value: 50, suffix: "+", label: "Export Countries" },
  { value: 4, suffix: "", label: "International Certifications" },
];

function useCountUp(onComplete?: () => void) {
  const sectionRef = useRef<HTMLDivElement>(null);
  const [counts, setCounts] = useState(STATS.map(() => 0));
  const [labelsVisible, setLabelsVisible] = useState(false);
  const started = useRef(false);

  useEffect(() => {
    const el = sectionRef.current;
    if (!el) return;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting || started.current) return;
        started.current = true;
        const start = performance.now();
        const step = (now: number) => {
          const t = Math.min((now - start) / COUNT_DURATION, 1);
          // ease-out for smooth finish
          const ease = 1 - Math.pow(1 - t, 2);
          setCounts(
            STATS.map((s) => Math.floor(ease * s.value))
          );
          if (t < 1) {
            requestAnimationFrame(step);
          } else {
            setLabelsVisible(true);
            onComplete?.();
          }
        };
        requestAnimationFrame(step);
      },
      { threshold: 0.2 }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, [onComplete]);

  return { sectionRef, counts, labelsVisible };
}

export default function StatsSection() {
  const { sectionRef, counts, labelsVisible } = useCountUp();

  return (
    <section
      ref={sectionRef}
      className="relative overflow-hidden border-t border-b py-16 md:py-[100px]"
      style={{
        backgroundColor: "#000000",
        borderColor: GOLD,
      }}
    >
      {/* Background texture */}
      <div
        className="absolute inset-0 bg-cover bg-center bg-no-repeat"
        style={{
          backgroundImage: `url(${STATS_BG_IMAGE})`,
          opacity: 0.04,
        }}
        aria-hidden
      />

      <div className="container relative z-10 text-center">
        {/* Tag */}
        <p
          className="mb-12 text-[11px] font-medium uppercase tracking-[0.3em]"
          style={{ fontFamily: "'DM Sans', sans-serif", color: GOLD }}
        >
          BY THE NUMBERS
        </p>

        {/* Stats row with vertical dividers */}
        <div className="flex flex-wrap items-end justify-center gap-0">
          {STATS.map((stat, i) => (
            <div key={stat.label} className="flex items-end">
              {i > 0 && (
                <span
                  className="hidden h-20 w-px shrink-0 self-center md:block lg:h-28"
                  style={{ backgroundColor: GOLD, opacity: 0.6 }}
                />
              )}
              <div className="flex flex-col items-center px-6 py-4 sm:px-8 md:px-10 lg:px-12">
                <span
                  className="font-display tabular-nums leading-none"
                  style={{
                    fontFamily: "'Cormorant Garamond', serif",
                    fontSize: "clamp(64px, 10vw, 120px)",
                    fontWeight: 300,
                    color: GOLD,
                  }}
                >
                  {counts[i]}
                  {stat.suffix}
                </span>
                <span
                  className="mt-3 block max-w-[140px] text-center text-[12px] font-medium uppercase leading-tight transition-opacity duration-500"
                  style={{
                    fontFamily: "'DM Sans', sans-serif",
                    color: "#fff",
                    letterSpacing: "0.15em",
                    opacity: labelsVisible ? 1 : 0,
                  }}
                >
                  {stat.label}
                </span>
              </div>
            </div>
          ))}
        </div>

        {/* Gold horizontal line */}
        <div
          className="mx-auto mt-12 h-px w-full max-w-2xl"
          style={{ backgroundColor: GOLD, opacity: 0.7 }}
        />

        {/* Quote */}
        <p
          className="mx-auto mt-10 max-w-2xl font-serif italic"
          style={{
            fontFamily: "'Cormorant Garamond', serif",
            fontSize: "24px",
            color: "rgba(255,255,255,0.7)",
            lineHeight: 1.5,
          }}
        >
          &ldquo;One of India&apos;s oldest and most trusted infant care manufacturers.&rdquo;
        </p>
      </div>
    </section>
  );
}
