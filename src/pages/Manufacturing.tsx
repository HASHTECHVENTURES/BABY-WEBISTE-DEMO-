import { Link } from "react-router-dom";
import { Droplets, Layers, Cog, ClipboardCheck, Factory } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";

import manufacturingHeroBg from "@/assets/manufacturing-hero-bg.jpg";
import facilityImg from "@/assets/about-facility-wide.jpg";
import machineryImg from "@/assets/about-machinery-closeup.jpg";

const processes = [
  {
    icon: Droplets,
    title: "Dipping Technology",
    description:
      "Our foundational process refined over decades to produce high-quality rubber components with consistency and durability.",
  },
  {
    icon: Layers,
    title: "Compression Molding",
    description:
      "Precision-controlled molding techniques delivering dimensional accuracy and structural reliability.",
  },
  {
    icon: Cog,
    title: "Injection Molding",
    description:
      "Advanced injection systems enabling efficient production with exacting quality standards.",
  },
];

const Manufacturing = () => {
  return (
    <>
      {/* HERO */}
      <section className="relative min-h-[420px] md:min-h-[500px] overflow-hidden flex items-center">
        <div className="absolute inset-0 overflow-hidden">
          <img src={manufacturingHeroBg} alt="" className="page-hero-img" fetchPriority="high" decoding="async" />
        </div>
        <div className="container relative max-w-3xl text-center py-20 md:py-28">
          <h1 className="text-3xl font-bold tracking-tight text-primary md:text-5xl drop-shadow-md">
            Manufacturing Excellence
          </h1>
          <p className="mt-2 text-lg text-primary/70 drop-shadow-sm">
            Advanced processes built on precision, consistency, and quality control.
          </p>
        </div>
      </section>

      {/* FACILITY OVERVIEW */}
      <section className="py-20 md:py-28">
        <div className="container space-y-8">
          <div className="mx-auto max-w-2xl space-y-4 text-center">
            <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-accent">
              <Factory className="h-7 w-7 text-primary" />
            </div>
            <h2 className="text-2xl font-bold tracking-tight text-foreground md:text-3xl">
              Our Manufacturing Facility
            </h2>
            <p className="leading-relaxed text-muted-foreground">
              Borivli Rubber Works operates a structured manufacturing facility equipped
              with modern machinery and controlled production environments. Our
              infrastructure supports scalable production while maintaining strict
              quality benchmarks.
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

      {/* CORE PROCESSES */}
      <section className="bg-secondary py-20 md:py-28">
        <div className="container space-y-12">
          <h2 className="text-center text-2xl font-bold tracking-tight text-foreground md:text-3xl">
            Core Manufacturing Processes
          </h2>

          <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
            {processes.map((proc) => (
              <Card
                key={proc.title}
                className="border-none bg-card shadow-md transition-shadow hover:shadow-lg"
              >
                <CardContent className="flex flex-col items-center gap-4 p-8 text-center">
                  <div className="flex h-14 w-14 items-center justify-center rounded-full bg-accent">
                    <proc.icon className="h-7 w-7 text-primary" />
                  </div>
                  <h3 className="text-lg font-semibold text-foreground">{proc.title}</h3>
                  <p className="text-sm leading-relaxed text-muted-foreground">
                    {proc.description}
                  </p>
                </CardContent>
              </Card>
            ))}
          </div>

          <div className="overflow-hidden rounded-lg shadow-lg">
            <img
              src={machineryImg}
              alt="Close-up of precision molding machinery"
              className="h-64 w-full object-cover md:h-80"
              loading="lazy"
              decoding="async"
            />
          </div>
        </div>
      </section>

      {/* QUALITY CONTROL */}
      <section className="py-20 md:py-28">
        <div className="container grid items-center gap-12 md:grid-cols-2">
          <div className="flex items-center justify-center">
            <div className="flex h-40 w-40 items-center justify-center rounded-full bg-accent">
              <ClipboardCheck className="h-20 w-20 text-primary" />
            </div>
          </div>
          <div className="space-y-6">
            <h2 className="text-2xl font-bold tracking-tight text-foreground md:text-3xl">
              Quality Control &amp; Inspection
            </h2>
            <p className="leading-relaxed text-muted-foreground">
              Every production stage follows systematic inspection protocols. Materials
              are evaluated for safety and compliance, and finished products undergo
              structured quality checks before distribution.
            </p>
            <p className="leading-relaxed text-muted-foreground">
              Our commitment to quality ensures consistent performance across domestic
              and international markets.
            </p>
          </div>
        </div>
      </section>

      {/* FINAL CTA */}
      <section className="py-20 md:py-28 text-white" style={{ backgroundColor: "#1e3a5f" }}>
        <div className="container mx-auto max-w-2xl space-y-6 text-center">
          <h2 className="text-2xl font-bold tracking-tight text-white md:text-3xl">
            Precision Manufacturing for Your Needs
          </h2>
          <p className="text-white/80">
            Explore our product range or get in touch for partnership and supply inquiries.
          </p>
          <div className="flex flex-wrap justify-center gap-4 pt-2">
            <Button size="lg" variant="secondary" asChild>
              <Link to="/products">View Our Products</Link>
            </Button>
            <Button
              size="lg"
              variant="outline"
              className="border-white/40 bg-transparent text-white hover:bg-white/10"
              asChild
            >
              <Link to="/contact">Contact Us</Link>
            </Button>
          </div>
        </div>
      </section>
    </>
  );
};

export default Manufacturing;
