import { Link } from "react-router-dom";
import {
  Droplets,
  Layers,
  Cog,
  Eye,
  Target,
  Settings2,
  ShieldCheck,
  Globe,
  Handshake,
} from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";

import facilityImg from "@/assets/about-facility-wide.jpg";
import machineryImg from "@/assets/about-machinery-closeup.jpg";
import mapImg from "@/assets/global-map.jpg";
import aboutHeroBg from "@/assets/about-hero-bg.jpg";

const techColumns = [
  {
    icon: Droplets,
    title: "Dipping Technology",
    description:
      "Refined rubber dipping processes producing consistent, high-quality latex and silicone components with uniform wall thickness and material integrity.",
  },
  {
    icon: Layers,
    title: "Compression Molding",
    description:
      "Precision-controlled compression techniques delivering superior dimensional accuracy and structural durability across high-volume production runs.",
  },
  {
    icon: Cog,
    title: "Injection Molding",
    description:
      "State-of-the-art injection systems enabling rapid, repeatable production with tight tolerances and minimal material waste.",
  },
];

const differentiators = [
  {
    icon: Settings2,
    title: "Precision Engineering",
    description:
      "Every product is manufactured with tight tolerances and rigorous in-process checks to ensure consistent output quality.",
  },
  {
    icon: ShieldCheck,
    title: "Compliance & Safety Standards",
    description:
      "Our processes align with ISO 9001, BIS, CE, and FDA requirements—ensuring products meet recognized safety benchmarks.",
  },
  {
    icon: Globe,
    title: "Export Expertise",
    description:
      "Proven experience navigating international regulatory requirements and logistics across diverse global markets.",
  },
  {
    icon: Handshake,
    title: "Long-Term Distributor Partnerships",
    description:
      "We build sustained relationships with distributors, offering reliable supply, consistent quality, and responsive support.",
  },
];

const About = () => {
  return (
    <>
      {/* HERO */}
      <section className="relative min-h-[420px] md:min-h-[500px] overflow-hidden flex items-center">
        <div className="absolute inset-0 overflow-hidden">
          <img src={aboutHeroBg} alt="" className="page-hero-img" fetchPriority="high" decoding="async" />
        </div>
        <div className="container relative flex justify-end">
          <div className="max-w-xl text-right py-20 md:py-28">
            <h1 className="font-display text-3xl font-bold tracking-tight text-primary md:text-5xl drop-shadow-md">
              About Borivli Rubber Works
            </h1>
            <p className="mt-4 text-lg text-primary/70 drop-shadow-sm">
              Manufacturing Excellence in Infant Care Since 1966
            </p>
          </div>
        </div>
      </section>

      {/* WHO WE ARE */}
      <section className="py-20 md:py-28">
        <div className="container space-y-8">
          <div className="mx-auto max-w-2xl space-y-4 text-center">
            <h2 className="text-2xl font-bold tracking-tight text-foreground md:text-3xl">
              Who We Are
            </h2>
            <p className="leading-relaxed text-muted-foreground">
              Borivli Rubber Works (BRW) is a dedicated manufacturer of infant
              feeding bottles, nipples, and baby oral hygiene products. Operating
              from a fully equipped production facility, we serve both domestic
              retailers and international distributors with a product range built
              on reliability, safety, and operational consistency.
            </p>
          </div>
          <div className="overflow-hidden rounded-lg shadow-lg">
            <img
              src={facilityImg}
              alt="BRW manufacturing facility overview"
              className="h-64 w-full object-cover md:h-96"
              loading="lazy"
              decoding="async"
            />
          </div>
        </div>
      </section>

      {/* MANUFACTURING CAPABILITIES */}
      <section className="bg-secondary py-20 md:py-28">
        <div className="container space-y-12">
          <div className="mx-auto max-w-2xl space-y-4 text-center">
            <h2 className="text-2xl font-bold tracking-tight text-foreground md:text-3xl">
              Advanced Manufacturing Capabilities
            </h2>
            <p className="text-muted-foreground">
              Our facility integrates three core manufacturing processes, each
              supported by stringent quality control protocols and modern
              equipment calibrated for precision and durability.
            </p>
          </div>

          <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
            {techColumns.map((tech) => (
              <Card
                key={tech.title}
                className="border-none bg-card shadow-md transition-shadow hover:shadow-lg"
              >
                <CardContent className="flex flex-col items-center gap-4 p-8 text-center">
                  <div className="flex h-14 w-14 items-center justify-center rounded-full bg-accent">
                    <tech.icon className="h-7 w-7 text-primary" />
                  </div>
                  <h3 className="text-lg font-semibold text-foreground">
                    {tech.title}
                  </h3>
                  <p className="text-sm leading-relaxed text-muted-foreground">
                    {tech.description}
                  </p>
                </CardContent>
              </Card>
            ))}
          </div>

          <div className="overflow-hidden rounded-lg shadow-lg">
            <img
              src={machineryImg}
              alt="Close-up of precision molding machinery at BRW"
              className="h-64 w-full object-cover md:h-80"
              loading="lazy"
              decoding="async"
            />
          </div>
        </div>
      </section>

      {/* WHAT SETS US APART */}
      <section className="py-20 md:py-28">
        <div className="container space-y-12">
          <h2 className="text-center text-2xl font-bold tracking-tight text-foreground md:text-3xl">
            What Sets Us Apart
          </h2>
          <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
            {differentiators.map((item) => (
              <div key={item.title} className="space-y-3 text-center">
                <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-accent">
                  <item.icon className="h-7 w-7 text-primary" />
                </div>
                <h3 className="text-base font-semibold text-foreground">
                  {item.title}
                </h3>
                <p className="text-sm leading-relaxed text-muted-foreground">
                  {item.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* VISION & MISSION */}
      <section className="bg-accent py-20 md:py-28">
        <div className="container grid gap-12 md:grid-cols-2">
          <div className="space-y-6 rounded-lg border bg-card p-8 shadow-sm">
            <div className="flex h-14 w-14 items-center justify-center rounded-full bg-secondary">
              <Eye className="h-7 w-7 text-primary" />
            </div>
            <h2 className="text-2xl font-bold tracking-tight text-foreground">
              Our Vision
            </h2>
            <p className="leading-relaxed text-muted-foreground">
              To be a globally recognized manufacturer of infant care products,
              setting benchmarks in reliability, safety, and manufacturing
              precision.
            </p>
          </div>

          <div className="space-y-6 rounded-lg border bg-card p-8 shadow-sm">
            <div className="flex h-14 w-14 items-center justify-center rounded-full bg-secondary">
              <Target className="h-7 w-7 text-primary" />
            </div>
            <h2 className="text-2xl font-bold tracking-tight text-foreground">
              Our Mission
            </h2>
            <p className="leading-relaxed text-muted-foreground">
              To deliver compliant, high-quality baby care solutions through
              continuous process improvement, while building long-term
              partnerships with distributors worldwide.
            </p>
          </div>
        </div>
      </section>

      {/* GLOBAL REACH */}
      <section className="py-20 md:py-28">
        <div className="container grid items-center gap-12 md:grid-cols-2">
          <div className="space-y-6">
            <h2 className="text-2xl font-bold tracking-tight text-foreground md:text-3xl">
              Global Reach
            </h2>
            <p className="leading-relaxed text-muted-foreground">
              BRW exports infant feeding and baby care products to key
              international markets including the Middle East, USA, Israel,
              Russia, and South Africa. Our export operations are built on
              reliable supply chains, regulatory compliance, and trusted
              distributor partnerships.
            </p>
            <Button asChild>
              <Link to="/export">Explore Export Markets</Link>
            </Button>
          </div>
          <div className="overflow-hidden rounded-lg">
            <img
              src={mapImg}
              alt="World map highlighting BRW export markets"
              className="h-full w-full object-contain"
              loading="lazy"
              decoding="async"
            />
          </div>
        </div>
      </section>
    </>
  );
};

export default About;
