import { Link } from "react-router-dom";
import {
  Heart,
  Baby,
  Sparkles,
  Syringe,
  TrendingUp,
  ShieldCheck,
} from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import parentingGuideHeroBg from "@/assets/parenting-guide-hero-bg.png";

const articles = [
  {
    icon: Heart,
    title: "Benefits of Breastfeeding",
    description: "Overview of nutritional and bonding benefits.",
  },
  {
    icon: Baby,
    title: "Bottle Feeding Overview",
    description: "Key considerations and safe feeding practices.",
  },
  {
    icon: Sparkles,
    title: "Cleaning & Sterilization Guide",
    description: "Guidelines for maintaining hygiene of feeding products.",
  },
  {
    icon: Syringe,
    title: "Immunization Chart",
    description: "General awareness of infant immunization schedules.",
  },
  {
    icon: TrendingUp,
    title: "Baby Growth Milestones",
    description: "Understanding early developmental stages.",
  },
  {
    icon: ShieldCheck,
    title: "Post-Delivery Care for Mothers",
    description: "Supporting maternal recovery and wellness.",
  },
];

const ParentingGuide = () => {
  return (
    <>
      {/* HERO — text on left */}
      <section className="relative min-h-[420px] md:min-h-[500px] overflow-hidden flex items-center">
        <div className="absolute inset-0 overflow-hidden">
          <img src={parentingGuideHeroBg} alt="" className="page-hero-img" />
        </div>
        <div className="relative z-10 w-full max-w-md px-6 py-20 text-left md:px-10 md:py-28 lg:pl-[80px] lg:pr-0">
          <h1 className="font-display text-3xl font-bold tracking-tight text-primary md:text-5xl drop-shadow-md">
            Parenting Guide
          </h1>
          <p className="mt-4 text-lg text-primary/70 drop-shadow-sm">
            Informative resources supporting infant care and early development.
          </p>
        </div>
      </section>

      {/* INTRO */}
      <section className="py-20 md:py-28">
        <div className="container mx-auto max-w-2xl space-y-4 text-center">
          <p className="leading-relaxed text-muted-foreground">
            The Parenting Guide section provides educational resources for parents
            seeking balanced and practical information on infant care. The content is
            designed to be informative, supportive, and neutral.
          </p>
        </div>
      </section>

      {/* ARTICLE CARDS */}
      <section className="bg-secondary py-20 md:py-28">
        <div className="container space-y-12">
          <h2 className="text-center text-2xl font-bold tracking-tight text-foreground md:text-3xl">
            Resources &amp; Articles
          </h2>
          <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
            {articles.map((article) => (
              <Card
                key={article.title}
                className="border-none bg-card shadow-md transition-shadow hover:shadow-lg"
              >
                <CardContent className="flex flex-col items-center gap-4 p-8 text-center">
                  <div className="flex h-14 w-14 items-center justify-center rounded-full bg-accent">
                    <article.icon className="h-7 w-7 text-primary" />
                  </div>
                  <h3 className="text-lg font-semibold text-foreground">
                    {article.title}
                  </h3>
                  <p className="text-sm leading-relaxed text-muted-foreground">
                    {article.description}
                  </p>
                  <Button variant="outline" size="sm" className="mt-2">
                    Coming Soon
                  </Button>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>
    </>
  );
};

export default ParentingGuide;
