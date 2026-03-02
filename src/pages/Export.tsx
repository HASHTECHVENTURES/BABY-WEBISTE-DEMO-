import { Link } from "react-router-dom";
import { Globe, Handshake, MapPin } from "lucide-react";
import { Button } from "@/components/ui/button";

import exportHeroBg from "@/assets/export-hero-bg.png";
import mapImg from "@/assets/global-map.jpg";

const markets = [
  "Middle East",
  "United States of America",
  "Israel",
  "Russia",
  "South Africa",
];

const Export = () => {
  return (
    <>
      {/* HERO — text on left */}
      <section className="relative min-h-[420px] md:min-h-[500px] overflow-hidden flex items-center">
        <div className="absolute inset-0 overflow-hidden">
          <img src={exportHeroBg} alt="" className="page-hero-img" fetchPriority="high" decoding="async" />
        </div>
        <div className="relative z-10 w-full max-w-md px-6 py-20 text-left md:px-10 md:py-28 lg:pl-[80px] lg:pr-0">
          <h1 className="font-display text-3xl font-bold tracking-tight text-white md:text-5xl drop-shadow-md">
            Global Export Network
          </h1>
          <p className="mt-4 text-lg text-white/80 drop-shadow-sm">
            Delivering trusted infant care products to international markets.
          </p>
        </div>
      </section>

      {/* MARKETS WE SERVE */}
      <section className="py-20 md:py-28">
        <div className="container grid items-center gap-12 md:grid-cols-2">
          <div className="space-y-6">
            <div className="flex h-14 w-14 items-center justify-center rounded-full bg-accent">
              <Globe className="h-7 w-7 text-primary" />
            </div>
            <h2 className="text-2xl font-bold tracking-tight text-foreground md:text-3xl">
              Serving Markets Worldwide
            </h2>
            <p className="leading-relaxed text-muted-foreground">
              Borivli Rubber Works exports infant feeding and baby care products to
              multiple international markets. Our export operations focus on
              maintaining consistent quality, timely delivery, and long-term
              distributor relationships.
            </p>
            <ul className="space-y-2">
              {markets.map((m) => (
                <li key={m} className="flex items-center gap-2 text-sm text-muted-foreground">
                  <MapPin className="h-4 w-4 shrink-0 text-primary" />
                  {m}
                </li>
              ))}
            </ul>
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

      {/* PARTNERSHIP MODEL */}
      <section className="bg-secondary py-20 md:py-28">
        <div className="container grid items-center gap-12 md:grid-cols-2">
          <div className="flex items-center justify-center">
            <div className="flex h-40 w-40 items-center justify-center rounded-full bg-accent">
              <Handshake className="h-20 w-20 text-primary" />
            </div>
          </div>
          <div className="space-y-6">
            <h2 className="text-2xl font-bold tracking-tight text-foreground md:text-3xl">
              Distributor Partnerships
            </h2>
            <p className="leading-relaxed text-muted-foreground">
              We collaborate with distributors and partners who value reliability and
              quality assurance. Our structured export support ensures smooth
              coordination and consistent supply.
            </p>
            <Button asChild>
              <Link to="/contact">Become a Distributor</Link>
            </Button>
          </div>
        </div>
      </section>
    </>
  );
};

export default Export;
