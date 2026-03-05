import { useEffect, useRef, useState } from "react";
import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import {
  ComposableMap,
  Geographies,
  Geography,
  Marker,
} from "react-simple-maps";

const GOLD = "#C9A84C";
const NAVY = "#1A1F36";
const CREAM = "#FDF8F4";

const geoUrl = "https://cdn.jsdelivr.net/npm/world-atlas@2/countries-110m.json";

const COUNTRIES = [
  { flag: "🇸🇦", name: "Middle East" },
  { flag: "🇺🇸", name: "USA" },
  { flag: "🇮🇱", name: "Israel" },
  { flag: "🇷🇺", name: "Russia" },
  { flag: "🇿🇦", name: "South Africa" },
];

const MARKERS: { name: string; coordinates: [number, number] }[] = [
  { name: "Middle East", coordinates: [45, 24] },
  { name: "USA", coordinates: [-97, 38] },
  { name: "Israel", coordinates: [35, 31] },
  { name: "Russia", coordinates: [105, 61] },
  { name: "South Africa", coordinates: [25, -29] },
];

export default function ExportSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const [visible, setVisible] = useState(false);
  const [hoveredMarker, setHoveredMarker] = useState<string | null>(null);

  useEffect(() => {
    const el = sectionRef.current;
    if (!el) return;
    const observer = new IntersectionObserver(
      ([entry]) => { if (entry.isIntersecting) setVisible(true); },
      { threshold: 0.15 }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  return (
    <section ref={sectionRef} style={{ backgroundColor: CREAM, padding: "120px 0" }}>
      <div className="container">
        <div className="grid items-center gap-12 lg:grid-cols-[40fr_60fr] lg:gap-16">
          {/* LEFT — Text */}
          <div
            style={{
              opacity: visible ? 1 : 0,
              transform: visible ? "translateX(0)" : "translateX(-40px)",
              transition: "opacity 0.8s ease-out, transform 0.8s ease-out",
            }}
          >
            <span className="inline-block uppercase tracking-[0.3em]" style={{ fontFamily: "'DM Sans', sans-serif", fontSize: "11px", color: GOLD }}>
              GLOBAL PRESENCE
            </span>
            <h2 className="mt-4 text-4xl font-semibold leading-tight md:text-5xl" style={{ fontFamily: "'Cormorant Garamond', serif", fontSize: "52px", color: NAVY }}>
              Trusted Across 50+ Countries.<br />Loved by Millions of Babies.
            </h2>
            <div className="mt-4 h-1 rounded-full" style={{ width: 60, backgroundColor: GOLD }} />
            <p className="mt-6 max-w-md text-base leading-[1.9]" style={{ fontFamily: "'DM Sans', sans-serif", color: "#4A5568" }}>
              Borivli Rubber Works proudly exports infant feeding and baby care products to key international markets. We partner with distributors worldwide to deliver reliable, high-quality solutions.
            </p>

            {/* Country pills */}
            <div className="mt-8 flex flex-col gap-3">
              {COUNTRIES.map((c, i) => (
                <span
                  key={c.name}
                  className="export-pill inline-flex w-fit items-center gap-2 rounded-full bg-white px-5 py-2.5 text-sm font-medium transition-all duration-300"
                  style={{
                    border: "1px solid rgba(201,168,76,0.4)",
                    fontFamily: "'DM Sans', sans-serif",
                    color: NAVY,
                    opacity: visible ? 1 : 0,
                    transform: visible ? "translateY(0)" : "translateY(24px)",
                    transition: "opacity 0.5s ease-out, transform 0.5s ease-out, background 0.3s, color 0.3s",
                    transitionDelay: visible ? `${0.1 * i + 0.2}s` : "0s",
                  }}
                >
                  <span>{c.flag}</span>
                  {c.name}
                </span>
              ))}
            </div>

            <div className="mt-8">
              <Button
                asChild
                className="rounded-full font-medium transition-all duration-300 hover:scale-[1.02]"
                style={{ backgroundColor: NAVY, color: "#FFFFFF", padding: "16px 40px" }}
              >
                <Link to="/export">Explore Export Opportunities →</Link>
              </Button>
            </div>
          </div>

          {/* RIGHT — World Map */}
          <div
            style={{
              opacity: visible ? 1 : 0,
              transition: "opacity 0.8s ease-out",
              transitionDelay: "0.2s",
            }}
          >
            <ComposableMap
              projection="geoMercator"
              projectionConfig={{ scale: 120, center: [20, 20] }}
              style={{ width: "100%", height: "auto" }}
            >
              <Geographies geography={geoUrl}>
                {({ geographies }) =>
                  geographies.map((geo) => (
                    <Geography
                      key={geo.rsmKey}
                      geography={geo}
                      fill="rgba(26,31,54,0.08)"
                      stroke="rgba(201,168,76,0.3)"
                      strokeWidth={0.5}
                      style={{
                        default: { outline: "none" },
                        hover: { outline: "none", fill: "rgba(26,31,54,0.12)" },
                        pressed: { outline: "none" },
                      }}
                    />
                  ))
                }
              </Geographies>
              {MARKERS.map((marker) => (
                <Marker
                  key={marker.name}
                  coordinates={marker.coordinates}
                  onMouseEnter={() => setHoveredMarker(marker.name)}
                  onMouseLeave={() => setHoveredMarker(null)}
                >
                  {/* Pulse ring */}
                  <circle r={12} fill="none" stroke={GOLD} strokeWidth={1.5} opacity={0.6}>
                    <animate attributeName="r" from="5" to="18" dur="2s" repeatCount="indefinite" />
                    <animate attributeName="opacity" from="1" to="0" dur="2s" repeatCount="indefinite" />
                  </circle>
                  {/* Core dot */}
                  <circle r={5} fill={GOLD} />
                  {/* Tooltip */}
                  {hoveredMarker === marker.name && (
                    <g>
                      <rect x={-40} y={-35} width={80} height={24} rx={8} fill={NAVY} />
                      <text
                        textAnchor="middle"
                        y={-18}
                        style={{ fontFamily: "'DM Sans', sans-serif", fontSize: "12px", fill: "#fff" }}
                      >
                        {marker.name}
                      </text>
                    </g>
                  )}
                </Marker>
              ))}
            </ComposableMap>
          </div>
        </div>
      </div>
    </section>
  );
}
