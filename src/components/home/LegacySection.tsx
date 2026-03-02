import { useScrollReveal } from "@/hooks/useScrollReveal";
import factoryImg from "@/assets/factory-manufacturing.jpg";

const LegacySection = () => {
  const { ref: textRef, isVisible: textVisible } = useScrollReveal();
  const { ref: imgRef, isVisible: imgVisible } = useScrollReveal();

  return (
    <section style={{ background: '#fdf8f4' }} className="py-20 md:py-28">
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
              A Legacy of Trust Since 1966
            </h2>
            <div className="mt-4 h-[2px] w-[80px]" style={{ background: '#c9a84c' }} />
          </div>
          <p
            className="leading-[1.9] text-[17px]"
            style={{ color: '#64748b', fontFamily: "'DM Sans', sans-serif" }}
          >
            Established in 1966, Borivli Rubber Works (BRW) has been a trusted
            manufacturer of infant feeding and baby care products for decades.
            Our journey began with specialized rubber dipping processes and has
            evolved into advanced compression and injection molding technologies.
          </p>
          <p
            className="leading-[1.9] text-[17px]"
            style={{ color: '#64748b', fontFamily: "'DM Sans', sans-serif" }}
          >
            With a deep commitment to quality, safety, and innovation, we
            continue to deliver products that meet the highest international
            standards.
          </p>
        </div>

        <div
          ref={imgRef}
          className="overflow-hidden rounded-2xl shadow-lg transition-all duration-700"
          style={{
            opacity: imgVisible ? 1 : 0,
            transform: imgVisible ? 'translateX(0)' : 'translateX(40px)',
          }}
        >
          <img
            src={factoryImg}
            alt="BRW manufacturing facility with modern production equipment"
            className="h-full w-full object-cover transition-transform duration-[400ms] hover:scale-[1.02]"
          />
        </div>
      </div>
    </section>
  );
};

export default LegacySection;
