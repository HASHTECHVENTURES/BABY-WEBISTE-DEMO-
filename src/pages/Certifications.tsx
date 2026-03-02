import { Link } from "react-router-dom";
import { Award, ShieldCheck } from "lucide-react";
import certificationsHeroBg from "@/assets/certifications-hero-bg.png";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";

const certifications = [
  {
    title: "ISO Certification",
    description:
      "Adherence to internationally recognized quality management standards, ensuring systematic process control and continuous improvement.",
  },
  {
    title: "BIS Certification",
    description:
      "Compliance with the Bureau of Indian Standards, confirming product safety and quality for domestic distribution.",
  },
];

const Certifications = () => {
  return (
    <>
      {/* HERO — text on right */}
      <section className="relative min-h-[420px] md:min-h-[500px] overflow-hidden flex items-center justify-end">
        <div className="absolute inset-0 overflow-hidden">
          <img src={certificationsHeroBg} alt="" className="page-hero-img" fetchPriority="high" decoding="async" />
        </div>
        <div className="relative z-10 w-full max-w-md px-6 py-20 text-right md:px-10 md:py-28 lg:pr-[80px] lg:pl-0">
          <h1 className="font-display text-3xl font-bold tracking-tight text-primary md:text-5xl drop-shadow-md">
            Certifications &amp; Compliance
          </h1>
          <p className="mt-4 text-lg text-primary/70 drop-shadow-sm">
            Aligned with recognized national and international quality standards.
          </p>
        </div>
      </section>

      {/* CERTIFICATION DETAILS */}
      <section className="py-20 md:py-28">
        <div className="container space-y-12">
          <div className="mx-auto max-w-2xl space-y-4 text-center">
            <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-accent">
              <ShieldCheck className="h-7 w-7 text-primary" />
            </div>
            <p className="leading-relaxed text-muted-foreground">
              Borivli Rubber Works adheres to established manufacturing standards to
              ensure product safety, durability, and compliance.
            </p>
          </div>

          <div className="mx-auto grid max-w-3xl gap-8 sm:grid-cols-2">
            {certifications.map((cert) => (
              <Card
                key={cert.title}
                className="border bg-card shadow-sm transition-shadow hover:shadow-md"
              >
                <CardContent className="flex flex-col items-center gap-4 p-8 text-center">
                  <div className="flex h-20 w-20 items-center justify-center rounded-full bg-secondary">
                    <Award className="h-10 w-10 text-primary" />
                  </div>
                  <h3 className="text-lg font-semibold text-foreground">{cert.title}</h3>
                  <p className="text-sm leading-relaxed text-muted-foreground">
                    {cert.description}
                  </p>
                </CardContent>
              </Card>
            ))}
          </div>

          <p className="mx-auto max-w-xl text-center text-sm text-muted-foreground">
            Each certification reflects adherence to defined safety and quality
            protocols, supporting both domestic and international market requirements.
          </p>
        </div>
      </section>

      {/* FINAL CTA */}
      <section className="py-20 md:py-28 text-white" style={{ backgroundColor: "#1e3a5f" }}>
        <div className="container mx-auto max-w-2xl space-y-6 text-center">
          <h2 className="text-2xl font-bold tracking-tight text-white md:text-3xl">
            Certified Quality You Can Trust
          </h2>
          <p className="text-white/80">
            Explore our certified product range or reach out for partnership inquiries.
          </p>
          <div className="flex flex-wrap justify-center gap-4 pt-2">
            <Button size="lg" variant="secondary" asChild>
              <Link to="/products">View Products</Link>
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

export default Certifications;
