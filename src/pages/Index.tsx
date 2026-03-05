import {
  Award, ShieldCheck, Globe, Factory,
} from "lucide-react";
import HeroSection from "@/components/hero/HeroSection";
import BentoProductSection from "@/components/products/BentoProductSection";
import OemOdmSection from "@/components/oem/OemOdmSection";
import StatsSection from "@/components/stats/StatsSection";
import MaPaBrandSection from "@/components/brand/MaPaBrandSection";
import CertificationsSection from "@/components/certifications/CertificationsSection";
import ExportSection from "@/components/export/ExportSection";
import CtaSection from "@/components/cta/CtaSection";

/* ------------------------------------------------------------------ */
/*  TRUST BAR DATA                                                     */
/* ------------------------------------------------------------------ */
const trustBadges = [
{ icon: Award, label: "Est. 1966" },
{ icon: ShieldCheck, label: "ISO Certified" },
{ icon: ShieldCheck, label: "BIS Certified" },
{ icon: Factory, label: "OEM / ODM Factory" },
{ icon: Globe, label: "50+ Export Countries" }];


/* ------------------------------------------------------------------ */
/*  PRODUCT CATEGORIES                                                 */
/* ------------------------------------------------------------------ */
const productCategories = [
{
  emoji: "🍼",
  title: "Feeding Bottles",
  description: "Designed to mimic natural breastfeeding — safe, comfortable and trusted by mothers since 1966.",
  features: ["BPA Free & Food Grade Material", "Wide Neck & Standard Neck options", "Anti-Colic Design", "Available in Glass & Plastic"]
},
{
  emoji: "🥤",
  title: "Sipper & Training Cups",
  description: "From baby's first sip to independent drinking — we have every stage covered.",
  features: ["Leak Proof Design", "Soft & Hard Spout options", "Easy Grip Handles", "BPA Free"]
},
{
  emoji: "🤱",
  title: "Breast Pumps & Accessories",
  description: "Supporting every mother's feeding journey with gentle, effective and easy to use products.",
  features: ["Compact Silicone Breast Pumps", "Manual & Easy Squeeze Design", "Soft & Skin Friendly Material", "Includes Nipple Shield & Puller"]
},
{
  emoji: "🧸",
  title: "Teethers & Soothers",
  description: "Soothing sore gums safely — made from soft food grade silicone for happy babies.",
  features: ["100% Food Grade Silicone", "Multiple Fun Shapes & Colors", "Water Filled & Standard options", "Easy to Hold & Clean"]
},
{
  emoji: "🦷",
  title: "Oral Hygiene",
  description: "Building healthy habits from day one — gentle oral care products made for tiny mouths.",
  features: ["Silicone Finger Toothbrush", "Orthodontic & Rounded Pacifiers", "Tongue Cleaners for Kids", "Standard & Wide Neck Nipples"]
},
{
  emoji: "🧴",
  title: "Baby Care & Safety",
  description: "Everything a parent needs to keep their little one safe, clean and comfortable every day.",
  features: ["Baby Nail Clippers", "Silicone Nasal Aspirator", "Medicine Dropper & Spoon", "Safety Socket Plug Guards"]
}];




/* ------------------------------------------------------------------ */
/*  PAGE                                                               */
/* ------------------------------------------------------------------ */
const Index = () => {
  return (
    <>
      {/* ── 1. HERO ──────────────────────────────────────────────── */}
      <HeroSection />

      {/* ── 2. TRUST BAR — infinite marquee + gold shimmer ───────── */}
      <section
        className="trust-marquee-bar relative h-[70px] w-full overflow-hidden border-0"
        style={{ backgroundColor: "#1A1F36" }}
        aria-label="Trust badges"
      >
        {/* Gold shimmer pass (every 3s) */}
        <div
          className="trust-shimmer absolute inset-0 z-10 h-full w-[40%] max-w-[400px]"
          style={{
            background: "linear-gradient(90deg, transparent, rgba(201,168,76,0.18), transparent)",
          }}
        />
        <div className="flex h-full items-center">
          <div className="trust-marquee-track flex h-full shrink-0 items-center">
            {[...trustBadges, ...trustBadges].map((b, i) => (
              <span key={`${b.label}-${i}`} className="flex h-full shrink-0 items-center gap-3 px-8">
                <b.icon className="h-5 w-5 shrink-0" style={{ color: "#c9a84c" }} aria-hidden />
                <span
                  className="whitespace-nowrap font-medium uppercase tracking-wider text-white"
                  style={{ fontFamily: "'DM Sans', sans-serif", fontSize: "13px" }}
                >
                  {b.label}
                </span>
                {i < 9 && (
                  <span
                    className="ml-8 h-6 w-px shrink-0"
                    style={{ backgroundColor: "#c9a84c", opacity: 0.8 }}
                    aria-hidden
                  />
                )}
              </span>
            ))}
          </div>
        </div>
      </section>

      {/* ── 3. PRODUCTS — Apple-style bento grid ──────────────────── */}
      <BentoProductSection categories={productCategories} />

      {/* ── 4. OEM / ODM — full-screen B2B split ──────────────────── */}
      <OemOdmSection />

      {/* ── 5. STATS — luxury editorial spread ────────────────────── */}
      <StatsSection />

      {/* ── 6. MA & PA — warm premium lifestyle editorial ─────────── */}
      <MaPaBrandSection />

      {/* ── 7. CERTIFICATIONS — dark luxury showcase ───────────────── */}
      <CertificationsSection />

      {/* ── 8. GLOBAL EXPORT — full-screen map ────────────────────── */}
      <ExportSection />

      {/* ── 9. CTA — kinetic typography ────────────────────────────── */}
      <CtaSection />
    </>);

};

export default Index;