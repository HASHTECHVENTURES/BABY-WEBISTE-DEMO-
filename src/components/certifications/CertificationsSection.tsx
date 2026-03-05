import { useEffect, useRef, useState } from "react";
import { Link } from "react-router-dom";
import { Check } from "lucide-react";

const NAVY = "#1A1F36";
const GOLD = "#C9A84C";
const BG_IMAGE = "https://images.unsplash.com/photo-1581091226825-a6a2a5aee158?w=1200";

const ROWS = [
  {
    numeral: "I",
    name: "ISO 9001",
    description: "International quality management standard",
  },
  {
    numeral: "II",
    name: "BIS Certified",
    description: "Bureau of Indian Standards compliance",
  },
  {
    numeral: "III",
    name: "CE Marking",
    description: "European conformity, export ready",
  },
  {
    numeral: "IV",
    name: "FDA Compliant",
    description: "United States food and drug standard",
  },
];

const BADGES = [
  { label: "ISO 9001", key: "iso" },
  { label: "BIS", key: "bis" },
  { label: "CE", key: "ce" },
  { label: "FDA", key: "fda" },
];

export default function CertificationsSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const rowRefs = useRef<(HTMLDivElement | null)[]>([]);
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

  return (
    <section
      ref={sectionRef}
      className="relative"
      style={{ backgroundColor: NAVY, padding: "120px 0" }}
    >
      {/* Subtle background image */}
      <div
        className="pointer-events-none absolute inset-0 bg-cover bg-center"
        style={{
          backgroundImage: `url(${BG_IMAGE})`,
          opacity: 0.05,
        }}
      />

      <div className="container relative z-10">
        <div className="mx-auto max-w-3xl text-center">
          <span
            className="inline-block uppercase tracking-[0.3em]"
            style={{
              fontFamily: "'DM Sans', sans-serif",
              fontSize: "11px",
              color: GOLD,
            }}
          >
            OUR ACCREDITATIONS
          </span>
          <h2
            className="mt-4 font-serif text-4xl font-semibold leading-tight text-white md:text-5xl"
            style={{
              fontFamily: "'Cormorant Garamond', serif",
              fontSize: "64px",
            }}
          >
            Every Product.
            <br />
            Every Standard.
            <br />
            Every Time.
          </h2>
          <div
            className="mx-auto mt-4 h-1 rounded-full"
            style={{ width: 80, backgroundColor: GOLD }}
          />
        </div>

        {/* 4 certification rows */}
        <div className="mx-auto mt-16 max-w-4xl">
          {ROWS.map((row, i) => (
            <div
              key={row.name}
              ref={(el) => {
                rowRefs.current[i] = el;
              }}
              className="cert-row flex flex-wrap items-center gap-4 border-b border-[#c9a84c] px-4 py-6 transition-all duration-300 md:gap-8 md:px-8"
              style={{
                opacity: visible ? 1 : 0,
                transform: visible ? "translateX(0)" : "translateX(60px)",
                transition: `opacity 0.6s ease-out, transform 0.6s ease-out, background 0.3s, border-left-color 0.3s, color 0.3s`,
                transitionDelay: visible ? `${0.15 * i}s` : "0s",
              }}
            >
              <span
                className="shrink-0 font-serif text-[80px] leading-none"
                style={{
                  fontFamily: "'Cormorant Garamond', serif",
                  color: GOLD,
                  opacity: 0.3,
                }}
              >
                {row.numeral}
              </span>
              <div className="min-w-0 flex-1 md:flex-[0_0_220px]">
                <span
                  className="font-serif text-2xl font-semibold text-white md:text-[36px]"
                  style={{ fontFamily: "'Cormorant Garamond', serif" }}
                >
                  {row.name}
                </span>
              </div>
              <div className="w-full min-w-0 flex-1 md:w-auto md:flex-[1_1_280px]">
                <span
                  className="cert-row-desc text-[15px] transition-colors duration-300"
                  style={{
                    fontFamily: "'DM Sans', sans-serif",
                    color: "rgba(255,255,255,0.60)",
                  }}
                >
                  {row.description}
                </span>
              </div>
              <div className="shrink-0">
                <Check
                  className="h-10 w-10"
                  style={{ color: GOLD }}
                  aria-hidden
                />
              </div>
            </div>
          ))}
        </div>

        {/* Badge logos row — use actual logo images when available */}
        <div className="mt-12 flex flex-wrap items-center justify-center gap-4">
          {BADGES.map((badge) => (
            <div
              key={badge.key}
              className="flex items-center justify-center rounded-xl bg-white"
              style={{
                borderRadius: 12,
                padding: "16px 32px",
                filter: "brightness(0.98)",
              }}
            >
              <span
                className="text-sm font-semibold tracking-wide text-[#1A1F36]"
                style={{ fontFamily: "'DM Sans', sans-serif" }}
              >
                {badge.label}
              </span>
            </div>
          ))}
        </div>

        <p className="mt-8 text-center">
          <Link
            to="/certifications"
            className="cert-learn-link inline-block text-[15px] font-medium transition-colors hover:opacity-90"
            style={{
              fontFamily: "'DM Sans', sans-serif",
              color: GOLD,
              textDecoration: "none",
            }}
          >
            Learn more about our certifications →
          </Link>
        </p>
      </div>
    </section>
  );
}
