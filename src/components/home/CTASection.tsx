import { Link } from "react-router-dom";
import { useScrollReveal } from "@/hooks/useScrollReveal";

const CTASection = () => {
  const { ref, isVisible } = useScrollReveal();

  return (
    <section
      className="relative py-20 md:py-28 overflow-hidden"
      style={{ background: '#1a1f36' }}
    >
      {/* Diagonal line pattern overlay */}
      <div
        className="absolute inset-0 pointer-events-none opacity-[0.04]"
        style={{
          backgroundImage: `repeating-linear-gradient(
            45deg,
            transparent,
            transparent 20px,
            rgba(255,255,255,0.5) 20px,
            rgba(255,255,255,0.5) 21px
          )`,
        }}
      />
      {/* Warm glow behind heading */}
      <div
        className="absolute pointer-events-none"
        style={{
          top: '20%',
          left: '50%',
          transform: 'translateX(-50%)',
          width: '600px',
          height: '400px',
          background: 'radial-gradient(ellipse, rgba(201,168,76,0.08) 0%, transparent 70%)',
        }}
      />

      <div
        ref={ref}
        className="container relative z-10 mx-auto max-w-2xl space-y-6 text-center transition-all duration-700"
        style={{
          opacity: isVisible ? 1 : 0,
          transform: isVisible ? 'scale(1) translateY(0)' : 'scale(0.95) translateY(20px)',
        }}
      >
        <h2 className="font-display text-4xl font-bold tracking-tight text-white md:text-[52px] md:leading-[1.1]">
          Partner With a Trusted Manufacturer
        </h2>
        <p
          className="text-[17px] leading-[1.9]"
          style={{ color: 'rgba(255,255,255,0.75)', fontFamily: "'DM Sans', sans-serif" }}
        >
          Whether you are a distributor, retailer, or international partner,
          Borivli Rubber Works is ready to collaborate with you.
        </p>
        <div className="flex flex-wrap justify-center gap-4 pt-2">
          <Link
            to="/export"
            className="inline-block rounded-lg px-8 py-3.5 text-sm font-semibold transition-all duration-300"
            style={{
              background: '#c9a84c',
              color: '#1a1f36',
              fontFamily: "'DM Sans', sans-serif",
            }}
            onMouseEnter={(e) => {
              e.currentTarget.style.background = '#b8973f';
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.background = '#c9a84c';
            }}
          >
            Become a Distributor
          </Link>
          <Link
            to="/contact"
            className="inline-block rounded-lg px-8 py-3.5 text-sm font-semibold transition-all duration-300"
            style={{
              background: 'transparent',
              color: '#ffffff',
              border: '1.5px solid rgba(255,255,255,0.3)',
              fontFamily: "'DM Sans', sans-serif",
            }}
            onMouseEnter={(e) => {
              e.currentTarget.style.background = '#ffffff';
              e.currentTarget.style.color = '#1a1f36';
              e.currentTarget.style.borderColor = '#ffffff';
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.background = 'transparent';
              e.currentTarget.style.color = '#ffffff';
              e.currentTarget.style.borderColor = 'rgba(255,255,255,0.3)';
            }}
          >
            Contact Us
          </Link>
        </div>
      </div>
    </section>
  );
};

export default CTASection;
