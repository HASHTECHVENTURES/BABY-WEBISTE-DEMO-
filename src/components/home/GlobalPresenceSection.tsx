import { useScrollReveal } from "@/hooks/useScrollReveal";
import mapImg from "@/assets/global-map.jpg";

const GlobalPresenceSection = () => {
  const { ref: textRef, isVisible: textVisible } = useScrollReveal();
  const { ref: mapRef, isVisible: mapVisible } = useScrollReveal();

  return (
    <section className="py-20 md:py-28" style={{ background: '#ffffff' }}>
      <div className="container grid items-center gap-12 md:grid-cols-2">
        <div
          ref={textRef}
          className="space-y-6 transition-all duration-700"
          style={{
            opacity: textVisible ? 1 : 0,
            transform: textVisible ? 'translateX(0)' : 'translateX(-40px)',
          }}
        >
          <div>
            <h2
              className="font-display text-4xl font-bold tracking-tight md:text-[48px] md:leading-[1.15]"
              style={{ color: '#1a1f36' }}
            >
              Global Export Presence
            </h2>
            <div className="mt-4 h-[2px] w-[80px]" style={{ background: '#c9a84c' }} />
          </div>
          <p
            className="text-[17px] leading-[1.9]"
            style={{ color: '#64748b', fontFamily: "'DM Sans', sans-serif" }}
          >
            Borivli Rubber Works proudly exports infant feeding and baby care
            products to key international markets including the Middle East,
            USA, Israel, Russia, and South Africa.
          </p>
          <p
            className="text-[17px] leading-[1.9]"
            style={{ color: '#64748b', fontFamily: "'DM Sans', sans-serif" }}
          >
            We partner with distributors worldwide to deliver reliable,
            high-quality baby care solutions.
          </p>
        </div>

        <div
          ref={mapRef}
          className="relative overflow-hidden rounded-2xl transition-all duration-700"
          style={{
            opacity: mapVisible ? 1 : 0,
            transform: mapVisible ? 'translateX(0)' : 'translateX(40px)',
          }}
        >
          <img
            src={mapImg}
            alt="World map highlighting BRW export markets"
            className="h-full w-full object-contain"
          />
          {/* Gold tint overlay */}
          <div
            className="absolute inset-0 pointer-events-none"
            style={{ background: 'rgba(201,168,76,0.08)', mixBlendMode: 'multiply' }}
          />
          {/* Pulsing dots for export regions */}
          <div className="export-pulse-dot" style={{ top: '35%', left: '55%' }} />
          <div className="export-pulse-dot" style={{ top: '30%', left: '72%' }} />
          <div className="export-pulse-dot" style={{ top: '50%', left: '60%' }} />
          <div className="export-pulse-dot" style={{ top: '25%', left: '48%' }} />
          <div className="export-pulse-dot" style={{ top: '60%', left: '65%' }} />
        </div>
      </div>
    </section>
  );
};

export default GlobalPresenceSection;
