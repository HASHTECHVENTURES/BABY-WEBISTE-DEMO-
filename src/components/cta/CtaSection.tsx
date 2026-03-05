import { useEffect, useRef, useState } from "react";
import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Mail, Phone, MessageCircle } from "lucide-react";

const NAVY = "#1A1F36";
const GOLD = "#C9A84C";

const CONTACT_ITEMS = [
  { icon: Mail, label: "info@brw.co.in", href: "mailto:info@brw.co.in" },
  { icon: Phone, label: "+91 XXXXXXXX", href: "tel:+910000000000" },
  { icon: MessageCircle, label: "WhatsApp Us", href: "https://wa.me/910000000000" },
];

const PARTICLE_POSITIONS = [
  [8, 12], [22, 8], [88, 15], [15, 45], [75, 38], [92, 55], [5, 72], [45, 18],
  [55, 82], [28, 65], [82, 28], [38, 42], [62, 58], [12, 88], [95, 75], [50, 5],
  [70, 92], [25, 32], [85, 48], [42, 68],
];

export default function CtaSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const [visible, setVisible] = useState(false);
  const [lineVisible, setLineVisible] = useState(false);

  useEffect(() => {
    const el = sectionRef.current;
    if (!el) return;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setVisible(true);
          const t = setTimeout(() => setLineVisible(true), 800);
          return () => clearTimeout(t);
        }
      },
      { threshold: 0.2 }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  return (
    <section
      ref={sectionRef}
      className="relative overflow-hidden py-[140px]"
      style={{
        backgroundColor: NAVY,
        opacity: visible ? 1 : 0.82,
        transform: visible ? "scale(1)" : "scale(0.95)",
        transition: "opacity 0.8s ease-out, transform 0.8s ease-out",
      }}
    >
      {/* Decorative gold circle */}
      <div
        className="pointer-events-none absolute left-1/2 top-1/2 z-0 -translate-x-1/2 -translate-y-1/2 rounded-full"
        style={{
          width: 600,
          height: 600,
          background: "rgba(201,168,76,0.06)",
          filter: "blur(100px)",
        }}
      />

      {/* Floating particles */}
      {PARTICLE_POSITIONS.map(([left, top], i) => (
        <div
          key={i}
          className="cta-particle absolute z-0 rounded-full"
          style={{
            left: `${left}%`,
            top: `${top}%`,
            width: 6,
            height: 6,
            background: GOLD,
            opacity: 0.12,
            animationDelay: `${i * 0.3}s`,
          }}
        />
      ))}

      <div className="container relative z-10 text-center">
        {/* Tag */}
        <span
          className="mb-6 inline-block uppercase tracking-[0.3em]"
          style={{ fontFamily: "'DM Sans', sans-serif", fontSize: "11px", color: GOLD }}
        >
          WORK WITH US
        </span>

        {/* Kinetic heading */}
        <div className="mx-auto max-w-4xl">
          <h2
            className="font-serif text-5xl font-semibold leading-tight md:text-6xl"
            style={{
              fontFamily: "'Cormorant Garamond', serif",
              fontSize: "80px",
              color: "#FFFFFF",
            }}
          >
            <span
              className="inline-block"
              style={{
                opacity: visible ? 1 : 0,
                transform: visible ? "translateX(0)" : "translateX(-80px)",
                transition: "opacity 1.5s ease, transform 1.5s ease",
              }}
            >
              Let's Build
            </span>{" "}
            <span
              className="inline-block"
              style={{
                opacity: visible ? 1 : 0,
                transition: "opacity 1s ease",
                transitionDelay: "0.3s",
              }}
            >
              Something
            </span>{" "}
            <span
              className="inline-block"
              style={{
                opacity: visible ? 1 : 0,
                transform: visible ? "translateX(0)" : "translateX(80px)",
                transition: "opacity 1.5s ease, transform 1.5s ease",
                transitionDelay: "0.5s",
              }}
            >
              Great Together.
            </span>
          </h2>

          {/* Gold line that draws itself */}
          <div
            className="mx-auto mt-6 overflow-hidden transition-all duration-[800ms] ease-out"
            style={{
              width: lineVisible ? 120 : 0,
              borderBottom: `3px solid ${GOLD}`,
              transitionDelay: "0.8s",
            }}
          />

          <p
            className="mx-auto mt-8 max-w-[600px] text-[17px] leading-[1.9]"
            style={{
              fontFamily: "'DM Sans', sans-serif",
              color: "rgba(255,255,255,0.70)",
            }}
          >
            Whether you are a distributor, retailer, or international partner —
            Borivli Rubber Works is ready to collaborate with you.
          </p>
        </div>

        {/* Buttons */}
        <div className="mt-10 flex flex-wrap justify-center gap-5">
          <Button
            asChild
            className="cta-btn-distributor rounded-full px-12 py-5 text-base font-medium transition-all duration-300"
            style={{
              backgroundColor: GOLD,
              color: NAVY,
              padding: "20px 48px",
              fontFamily: "'DM Sans', sans-serif",
              fontSize: "15px",
            }}
          >
            <Link to="/export">Become a Distributor</Link>
          </Button>
          <Button
            asChild
            variant="outline"
            className="cta-btn-oem rounded-full border-2 px-12 py-5 text-base font-medium transition-all duration-300"
            style={{
              borderColor: GOLD,
              color: "#FFFFFF",
              backgroundColor: "transparent",
              padding: "20px 48px",
              fontFamily: "'DM Sans', sans-serif",
              fontSize: "15px",
            }}
          >
            <Link to="/contact">Request OEM/ODM Quote</Link>
          </Button>
        </div>

        {/* Contact row */}
        <div className="mt-16 flex flex-wrap items-center justify-center gap-6">
          {CONTACT_ITEMS.map((item, i) => (
            <span key={item.label} className="flex items-center gap-2">
              {i > 0 && (
                <span
                  className="h-1 w-1 rounded-full"
                  style={{ backgroundColor: GOLD }}
                  aria-hidden
                />
              )}
              <a
                href={item.href}
                target={item.href.startsWith("http") ? "_blank" : undefined}
                rel={item.href.startsWith("http") ? "noopener noreferrer" : undefined}
                className="flex items-center gap-2 text-sm font-medium transition-opacity hover:opacity-80"
                style={{
                  fontFamily: "'DM Sans', sans-serif",
                  fontSize: "14px",
                  color: "rgba(255,255,255,0.70)",
                }}
              >
                <item.icon className="h-4 w-4" style={{ color: GOLD }} aria-hidden />
                {item.label}
              </a>
            </span>
          ))}
        </div>
      </div>
    </section>
  );
}
