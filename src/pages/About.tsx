import { Link } from "react-router-dom";
import { Droplets, Layers, Cog, Eye, Target } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";

import machineryImg from "@/assets/about-machinery.jpg";
import mapImg from "@/assets/global-map.jpg";

const techColumns = [
  {
    icon: Droplets,
    title: "Dipping Technology",
    description:
      "Our original manufacturing process, refined over decades to produce consistent, high-quality rubber products.",
  },
  {
    icon: Layers,
    title: "Compression Molding",
    description:
      "Precision-controlled compression techniques that deliver superior durability and dimensional accuracy.",
  },
  {
    icon: Cog,
    title: "Injection Molding",
    description:
      "State-of-the-art injection systems enabling high-volume production with exacting quality standards.",
  },
];

const certBadges = ["ISO 9001 : 2015", "BIS Certified", "CE Marking", "FDA Compliant"];

const About = () => {
  return (
    <>
      {/* PAGE HEADER */}
      <section className="bg-primary py-20 md:py-28">
        <div className="container max-w-3xl text-center">
          <h1 className="text-3xl font-bold tracking-tight text-primary-foreground md:text-5xl">
            About Borivli Rubber Works
          </h1>
          <p className="mt-4 text-lg text-primary-foreground/80">
            Manufacturing Excellence in Infant Care Since 1966
          </p>
        </div>
      </section>

      {/* SECTION 1 – OUR STORY */}
      <section className="py-20 md:py-28">
        <div className="container grid items-center gap-12 md:grid-cols-2">
          <div className="space-y-6">
            <h2 className="text-2xl font-bold tracking-tight text-foreground md:text-3xl">
              A Legacy Built on Precision and Trust
            </h2>
            <p className="leading-relaxed text-muted-foreground">
              Established in 1966, Borivli Rubber Works (BRW) began its journey
              with specialized rubber dipping processes. Over the decades, we
              evolved alongside industry advancements, expanding into
              compression molding and injection molding technologies.
            </p>
            <p className="leading-relaxed text-muted-foreground">
              Our commitment to quality, safety, and innovation has positioned
              BRW as a trusted manufacturer of infant feeding and baby care
              products across domestic and international markets.
            </p>
          </div>
          <div className="overflow-hidden rounded-lg shadow-lg">
            <img
              src={machineryImg}
              alt="BRW factory production line with modern molding machinery"
              className="h-full w-full object-cover"
            />
          </div>
        </div>
      </section>

      {/* SECTION 2 – MANUFACTURING EVOLUTION */}
      <section className="bg-secondary py-20 md:py-28">
        <div className="container space-y-12 text-center">
          <div className="mx-auto max-w-2xl space-y-4">
            <h2 className="text-2xl font-bold tracking-tight text-foreground md:text-3xl">
              Evolving with Technology
            </h2>
            <p className="text-muted-foreground">
              From traditional rubber dipping to advanced compression and
              injection molding systems, our facilities are equipped with modern
              machinery that ensures consistency, precision, and durability in
              every product. Each manufacturing stage follows strict quality
              control protocols to maintain international safety standards.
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
        </div>
      </section>

      {/* SECTION 3 – VISION & MISSION */}
      <section className="py-20 md:py-28">
        <div className="container grid gap-12 md:grid-cols-2">
          <div className="space-y-6 rounded-lg border bg-card p-8 shadow-sm">
            <div className="flex h-14 w-14 items-center justify-center rounded-full bg-accent">
              <Eye className="h-7 w-7 text-primary" />
            </div>
            <h2 className="text-2xl font-bold tracking-tight text-foreground">
              Our Vision
            </h2>
            <p className="leading-relaxed text-muted-foreground">
              To be a globally recognized manufacturer of infant feeding and
              baby care products known for reliability, safety, and
              manufacturing excellence.
            </p>
          </div>

          <div className="space-y-6 rounded-lg border bg-card p-8 shadow-sm">
            <div className="flex h-14 w-14 items-center justify-center rounded-full bg-accent">
              <Target className="h-7 w-7 text-primary" />
            </div>
            <h2 className="text-2xl font-bold tracking-tight text-foreground">
              Our Mission
            </h2>
            <p className="leading-relaxed text-muted-foreground">
              To deliver high-quality, compliant, and innovative baby care
              solutions while maintaining strict quality standards and long-term
              partnerships with distributors worldwide.
            </p>
          </div>
        </div>
      </section>

      {/* SECTION 4 – QUALITY COMMITMENT */}
      <section className="bg-accent py-20 md:py-28">
        <div className="container space-y-10 text-center">
          <div className="mx-auto max-w-2xl space-y-4">
            <h2 className="text-2xl font-bold tracking-tight text-foreground md:text-3xl">
              Commitment to Quality &amp; Compliance
            </h2>
            <p className="text-muted-foreground">
              At BRW, quality is not a process—it is a foundation. Our products
              are manufactured under controlled environments aligned with
              recognized national and international standards, including ISO and
              BIS certifications. We ensure every product is safe, durable, and
              designed with infant well-being in mind.
            </p>
          </div>

          <div className="flex flex-wrap items-center justify-center gap-4">
            {certBadges.map((label) => (
              <div
                key={label}
                className="flex h-20 items-center justify-center rounded-lg border bg-card px-8 shadow-sm"
              >
                <span className="text-sm font-semibold tracking-wide text-foreground">
                  {label}
                </span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* SECTION 5 – GLOBAL REACH */}
      <section className="py-20 md:py-28">
        <div className="container grid items-center gap-12 md:grid-cols-2">
          <div className="space-y-6">
            <h2 className="text-2xl font-bold tracking-tight text-foreground md:text-3xl">
              Serving Markets Worldwide
            </h2>
            <p className="leading-relaxed text-muted-foreground">
              With exports to the Middle East, USA, Israel, Russia, and South
              Africa, Borivli Rubber Works continues to expand its global
              presence while maintaining consistent quality across all markets.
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
            />
          </div>
        </div>
      </section>
    </>
  );
};

export default About;
