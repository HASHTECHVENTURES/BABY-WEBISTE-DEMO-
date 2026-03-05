import { useEffect, useRef, useState } from "react";
import { Link } from "react-router-dom";
import { Check, Factory, Building2, FlaskConical, Award } from "lucide-react";
import { Button } from "@/components/ui/button";

const NAVY = "#1A1F36";
const GOLD = "#c9a84c";
const OEM_IMAGE = "https://images.unsplash.com/photo-1581091226825-a6a2a5aee158?w=600";
const OEM_IMAGE_RIGHT = "https://images.unsplash.com/photo-1565043589221-1a6fd9ae45c7?w=500";

const FEATURES = [
  "Custom Branding & Private Label",
  "Bulk Orders Welcome",
  "International Export Ready",
];

const FACTS = [
  { icon: Factory, text: "58+ Years of Manufacturing Experience" },
  { icon: Building2, text: "3 State of the Art Production Facilities" },
  { icon: FlaskConical, text: "Medical Grade Materials Used" },
  { icon: Award, text: "ISO / BIS / CE / FDA Certified" },
];

export default function OemOdmSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const leftRef = useRef<HTMLDivElement>(null);
  const rightRef = useRef<HTMLDivElement>(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const el = sectionRef.current;
    if (!el) return;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) setVisible(true);
      },
      { threshold: 0.12 }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  return (
    <section
      ref={sectionRef}
      className="oem-odm-section relative min-h-screen w-full overflow-hidden"
      style={{ backgroundColor: NAVY }}
    >
      {/* Diagonal line pattern overlay */}
      <div
        className="absolute inset-0 pointer-events-none opacity-100"
        style={{
          backgroundImage: `repeating-linear-gradient(
            45deg,
            transparent,
            transparent 3px,
            rgba(255,255,255,0.03) 3px,
            rgba(255,255,255,0.03) 4px
          )`,
        }}
      />

      {/* Watermark */}
      <div
        className="pointer-events-none absolute left-1/2 top-1/2 z-0 -translate-x-1/2 -translate-y-1/2 whitespace-nowrap font-display font-bold text-white"
        style={{
          fontFamily: "'Cormorant Garamond', serif",
          fontSize: "clamp(120px, 18vw, 200px)",
          opacity: 0.04,
          lineHeight: 1,
        }}
      >
        OEM ODM
      </div>

      <div className="relative z-10 flex min-h-screen flex-col lg:flex-row">
        {/* LEFT — 55% with diagonal clip */}
        <div
          className="oem-odm-left flex min-h-[60vh] flex-col justify-center px-6 py-16 lg:min-h-screen lg:w-[55%] lg:px-16 lg:py-24 xl:px-24"
          ref={leftRef}
          style={{
            opacity: visible ? 1 : 0,
            transform: visible ? "translateX(0)" : "translateX(-60px)",
            transition: "opacity 0.8s ease-out, transform 0.8s ease-out",
          }}
        >
          <span
            className="mb-6 inline-block w-fit rounded-full border px-4 py-1.5 text-xs font-semibold uppercase tracking-widest"
            style={{ borderColor: GOLD, color: GOLD }}
          >
            FOR DISTRIBUTORS & EXPORTERS
          </span>
          <h2
            className="font-display text-4xl font-bold leading-tight text-white md:text-5xl xl:text-[64px]"
            style={{ fontFamily: "'Cormorant Garamond', serif" }}
          >
            Your Brand.
            <br />
            Our Expertise.
          </h2>
          <div
            className="my-6 h-1 rounded-full"
            style={{ width: 60, backgroundColor: GOLD }}
          />
          <p
            className="max-w-xl text-[17px] leading-[2]"
            style={{ fontFamily: "'DM Sans', sans-serif", color: "rgba(255,255,255,0.72)" }}
          >
            Borivli Rubber Works is a trusted OEM/ODM factory for all babycare products.
            We manufacture under your brand name with full customization — packaging, colors, and design.
          </p>
          <ul className="mt-6 space-y-3">
            {FEATURES.map((item) => (
              <li key={item} className="flex items-center gap-3 text-white">
                <Check className="h-5 w-5 shrink-0" style={{ color: GOLD }} />
                <span style={{ fontFamily: "'DM Sans', sans-serif", fontSize: "17px" }}>{item}</span>
              </li>
            ))}
          </ul>

          {/* Factory image */}
          <div className="relative mt-8 max-w-md overflow-hidden rounded-2xl" style={{ border: `1px solid ${GOLD}`, borderRadius: 16 }}>
            <img
              src={OEM_IMAGE}
              alt="Manufacturing facility"
              className="h-56 w-full object-cover md:h-64"
              loading="lazy"
            />
            <div
              className="absolute inset-0 rounded-2xl"
              style={{ background: "rgba(26, 31, 54, 0.35)", borderRadius: 16 }}
            />
          </div>

          <div className="mt-8">
            <Button
              asChild
              className="oem-odm-cta rounded-full font-serif italic transition-all duration-300 hover:scale-[1.03] hover:shadow-xl"
              style={{
                backgroundColor: GOLD,
                color: NAVY,
                fontFamily: "'Cormorant Garamond', serif",
                padding: "20px 56px",
                height: "auto",
              }}
            >
              <Link to="/contact">Enquire for OEM/ODM</Link>
            </Button>
          </div>
        </div>

        {/* RIGHT — 45% with diagonal clip */}
        <div
          className="oem-odm-right flex min-h-[50vh] flex-col justify-center px-6 py-12 lg:min-h-screen lg:w-[45%] lg:justify-center lg:px-12 lg:py-24 xl:px-16"
          ref={rightRef}
          style={{
            opacity: visible ? 1 : 0,
            transform: visible ? "translateX(0)" : "translateX(60px)",
            transition: "opacity 0.8s ease-out, transform 0.8s ease-out",
            transitionDelay: "0.1s",
          }}
        >
          <div
            className="rounded-[20px] p-8 md:p-10"
            style={{
              backgroundColor: "rgba(255,255,255,0.06)",
              border: "1px solid rgba(201,168,76,0.4)",
            }}
          >
            <div className="space-y-5">
              {FACTS.map(({ icon: Icon, text }) => (
                <div key={text} className="flex items-center gap-4">
                  <Icon className="h-6 w-6 shrink-0" style={{ color: GOLD }} aria-hidden />
                  <span
                    className="text-[15px] font-medium text-white md:text-base"
                    style={{ fontFamily: "'DM Sans', sans-serif" }}
                  >
                    {text}
                  </span>
                </div>
              ))}
            </div>

            <div className="mt-8 overflow-hidden rounded-xl" style={{ borderRadius: 12, height: 200 }}>
              <img
                src={OEM_IMAGE_RIGHT}
                alt="Factory interior"
                className="h-full w-full object-cover opacity-70"
                loading="lazy"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
