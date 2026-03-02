import { Award, Factory, ShieldCheck, Globe } from "lucide-react";
import { useScrollReveal } from "@/hooks/useScrollReveal";

const strengths = [
  {
    icon: Award,
    title: "Established 1966",
    description: "Decades of manufacturing excellence and industry expertise.",
  },
  {
    icon: Factory,
    title: "Advanced Manufacturing",
    description: "From dipping to compression and injection molding technologies.",
  },
  {
    icon: ShieldCheck,
    title: "Quality & Compliance",
    description: "Products manufactured under strict quality control systems aligned with international standards.",
  },
  {
    icon: Globe,
    title: "Global Reach",
    description: "Exporting to multiple international markets with trusted partnerships.",
  },
];

const StrengthCard = ({
  item,
  delay,
}: {
  item: (typeof strengths)[0];
  delay: number;
}) => {
  const { ref, isVisible } = useScrollReveal();

  return (
    <div
      ref={ref}
      className="group flex flex-col items-center gap-4 rounded-xl p-8 text-center transition-all duration-500"
      style={{
        border: '1px solid rgba(255,255,255,0.1)',
        borderTop: '3px solid #c9a84c',
        background: 'rgba(255,255,255,0.03)',
        opacity: isVisible ? 1 : 0,
        transform: isVisible ? 'translateY(0)' : 'translateY(40px)',
        transitionDelay: `${delay}s`,
      }}
      onMouseEnter={(e) => {
        e.currentTarget.style.borderColor = '#c9a84c';
        e.currentTarget.style.boxShadow = '0 0 30px rgba(201,168,76,0.15)';
      }}
      onMouseLeave={(e) => {
        e.currentTarget.style.borderColor = 'rgba(255,255,255,0.1)';
        e.currentTarget.style.borderTopColor = '#c9a84c';
        e.currentTarget.style.boxShadow = 'none';
      }}
    >
      <item.icon className="h-10 w-10" style={{ color: '#c9a84c' }} />
      <h3
        className="text-lg font-bold"
        style={{ color: '#ffffff', fontFamily: "'DM Sans', sans-serif" }}
      >
        {item.title}
      </h3>
      <p
        className="text-sm leading-relaxed"
        style={{ color: 'rgba(255,255,255,0.70)', fontFamily: "'DM Sans', sans-serif" }}
      >
        {item.description}
      </p>
    </div>
  );
};

const WhyChooseSection = () => {
  const { ref: headRef, isVisible: headVisible } = useScrollReveal();

  return (
    <section className="py-20 md:py-28" style={{ background: '#1a1f36' }}>
      <div className="container space-y-12 text-center">
        <div
          ref={headRef}
          className="transition-all duration-700"
          style={{
            opacity: headVisible ? 1 : 0,
            transform: headVisible ? 'translateY(0)' : 'translateY(40px)',
          }}
        >
          <h2 className="font-display text-4xl font-bold tracking-tight text-white md:text-[48px] md:leading-[1.15]">
            Why Choose Borivli Rubber Works
          </h2>
          <div className="mx-auto mt-4 h-[2px] w-[80px]" style={{ background: '#c9a84c' }} />
        </div>

        <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
          {strengths.map((s, i) => (
            <StrengthCard key={s.title} item={s} delay={i * 0.1} />
          ))}
        </div>
      </div>
    </section>
  );
};

export default WhyChooseSection;
