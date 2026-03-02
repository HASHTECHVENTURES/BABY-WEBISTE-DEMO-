import { CheckCircle } from "lucide-react";
import { useScrollReveal } from "@/hooks/useScrollReveal";

const certBadges = ["ISO 9001 : 2015", "BIS Certified", "CE Marking", "FDA Compliant"];

const CertBadge = ({ label, delay }: { label: string; delay: number }) => {
  const { ref, isVisible } = useScrollReveal();

  return (
    <div
      ref={ref}
      className="flex items-center gap-3 rounded-full bg-white px-8 py-4 transition-all duration-500"
      style={{
        boxShadow: '0 4px 20px rgba(0,0,0,0.06)',
        border: '1px solid transparent',
        opacity: isVisible ? 1 : 0,
        transform: isVisible ? 'scale(1)' : 'scale(0.8)',
        transitionDelay: `${delay}s`,
      }}
      onMouseEnter={(e) => {
        e.currentTarget.style.transform = 'scale(1.05)';
        e.currentTarget.style.borderColor = '#c9a84c';
      }}
      onMouseLeave={(e) => {
        e.currentTarget.style.transform = 'scale(1)';
        e.currentTarget.style.borderColor = 'transparent';
      }}
    >
      <CheckCircle className="h-5 w-5 flex-shrink-0" style={{ color: '#c9a84c' }} />
      <span
        className="text-sm font-semibold tracking-wide"
        style={{ color: '#1a1f36', fontFamily: "'DM Sans', sans-serif" }}
      >
        {label}
      </span>
    </div>
  );
};

const CertificationsSection = () => {
  const { ref: headRef, isVisible: headVisible } = useScrollReveal();

  return (
    <section className="py-20 md:py-28" style={{ background: '#fdf8f4' }}>
      <div className="container space-y-10 text-center">
        <div
          ref={headRef}
          className="mx-auto max-w-2xl space-y-4 transition-all duration-700"
          style={{
            opacity: headVisible ? 1 : 0,
            transform: headVisible ? 'translateY(0)' : 'translateY(40px)',
          }}
        >
          <h2
            className="font-display text-4xl font-bold tracking-tight md:text-[48px] md:leading-[1.15]"
            style={{ color: '#1a1f36' }}
          >
            Certified for Quality and Safety
          </h2>
          <div className="mx-auto mt-4 h-[2px] w-[80px]" style={{ background: '#c9a84c' }} />
          <p
            className="mt-4 text-[17px] leading-[1.9]"
            style={{ color: '#64748b', fontFamily: "'DM Sans', sans-serif" }}
          >
            Our manufacturing processes adhere to recognized national and
            international quality standards, including ISO and BIS
            certifications. Every product is developed with safety, durability,
            and compliance at its core.
          </p>
        </div>

        <div className="flex flex-wrap items-center justify-center gap-4">
          {certBadges.map((label, i) => (
            <CertBadge key={label} label={label} delay={i * 0.1} />
          ))}
        </div>
      </div>
    </section>
  );
};

export default CertificationsSection;
