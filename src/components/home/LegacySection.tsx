import { useScrollReveal } from "@/hooks/useScrollReveal";
import factoryImg from "@/assets/factory-manufacturing.jpg";
import { useEffect, useRef, useState } from "react";

const stats = [
  { number: 58, suffix: "+", label: "Years" },
  { number: 50, suffix: "+", label: "Countries" },
  { number: 0, suffix: "", label: "ISO Certified", isText: true },
];

function useCountUp(target: number, isVisible: boolean, duration = 1600) {
  const [count, setCount] = useState(0);
  const rafRef = useRef<number>();

  useEffect(() => {
    if (!isVisible || target === 0) return;
    let start = 0;
    const startTime = performance.now();
    const step = (now: number) => {
      const progress = Math.min((now - startTime) / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      start = Math.round(eased * target);
      setCount(start);
      if (progress < 1) rafRef.current = requestAnimationFrame(step);
    };
    rafRef.current = requestAnimationFrame(step);
    return () => { if (rafRef.current) cancelAnimationFrame(rafRef.current); };
  }, [isVisible, target, duration]);

  return count;
}

const StatItem = ({ stat, isVisible, index }: { stat: typeof stats[0]; isVisible: boolean; index: number }) => {
  const count = useCountUp(stat.isText ? 0 : stat.number, isVisible);

  return (
    <div className="flex items-center gap-0">
      {index > 0 && (
        <div className="mx-5 h-10 w-px" style={{ background: '#d1c9b8' }} />
      )}
      <div className="text-center">
        <div
          style={{ fontFamily: "'Cormorant Garamond', serif", color: '#c9a84c', fontSize: '36px', fontWeight: 700, lineHeight: 1.1 }}
        >
          {stat.isText ? 'ISO' : count}{stat.suffix}
        </div>
        <div
          style={{ fontFamily: "'DM Sans', sans-serif", color: '#718096', fontSize: '12px', letterSpacing: '0.15em', textTransform: 'uppercase', marginTop: '4px' }}
        >
          {stat.label}
        </div>
      </div>
    </div>
  );
};

const LegacySection = () => {
  const { ref: sectionRef, isVisible } = useScrollReveal({ threshold: 0.1 });
  const { ref: imgRef, isVisible: imgVisible } = useScrollReveal({ threshold: 0.15 });

  return (
    <section ref={sectionRef} style={{ background: '#fdf8f4', padding: '100px 0' }}>
      <div className="container">
        <div className="grid items-center gap-16" style={{ gridTemplateColumns: '45% 55%' }}>
          {/* Left — Text */}
          <div className="space-y-6">
            {/* OUR STORY label */}
            <div
              className="transition-all duration-500"
              style={{
                opacity: isVisible ? 1 : 0,
                transform: isVisible ? 'translateY(0)' : 'translateY(15px)',
              }}
            >
              <span style={{
                fontFamily: "'DM Sans', sans-serif",
                fontSize: '12px',
                letterSpacing: '0.15em',
                textTransform: 'uppercase',
                color: '#c9a84c',
                fontWeight: 600,
              }}>
                Our Story
              </span>
            </div>

            {/* Heading */}
            <h2
              className="transition-all duration-700"
              style={{
                fontFamily: "'Cormorant Garamond', serif",
                fontSize: '52px',
                lineHeight: 1.2,
                color: '#1a1f36',
                fontWeight: 700,
                opacity: isVisible ? 1 : 0,
                transform: isVisible ? 'translateY(0)' : 'translateY(30px)',
                transitionDelay: '0.3s',
              }}
            >
              A Legacy of Trust Since 1966
            </h2>

            {/* Gold line */}
            <div
              className="transition-all duration-500"
              style={{
                height: '2px',
                background: '#c9a84c',
                width: isVisible ? '60px' : '0px',
                transitionDelay: '0.5s',
              }}
            />

            {/* Body text */}
            <div
              className="space-y-4 transition-all duration-700"
              style={{
                opacity: isVisible ? 1 : 0,
                transform: isVisible ? 'translateY(0)' : 'translateY(20px)',
                transitionDelay: '0.4s',
              }}
            >
              <p style={{ fontFamily: "'DM Sans', sans-serif", fontSize: '16px', color: '#4a5568', lineHeight: 1.9 }}>
                Established in 1966, Borivli Rubber Works (BRW) has been a trusted
                manufacturer of infant feeding and baby care products for decades.
                Our journey began with specialized rubber dipping processes and has
                evolved into advanced compression and injection molding technologies.
              </p>
              <p style={{ fontFamily: "'DM Sans', sans-serif", fontSize: '16px', color: '#4a5568', lineHeight: 1.9 }}>
                With a deep commitment to quality, safety, and innovation, we
                continue to deliver products that meet the highest international
                standards.
              </p>
            </div>

            {/* Stats row */}
            <div
              className="flex items-center pt-4 transition-all duration-700"
              style={{
                opacity: isVisible ? 1 : 0,
                transform: isVisible ? 'translateY(0)' : 'translateY(20px)',
                transitionDelay: '0.6s',
              }}
            >
              {stats.map((stat, i) => (
                <StatItem key={stat.label} stat={stat} isVisible={isVisible} index={i} />
              ))}
            </div>
          </div>

          {/* Right — Image */}
          <div
            ref={imgRef}
            className="relative transition-all duration-700"
            style={{
              opacity: imgVisible ? 1 : 0,
              transform: imgVisible ? 'translateX(0)' : 'translateX(50px)',
              transitionDelay: '0.2s',
            }}
          >
            {/* Gold border frame offset */}
            <div
              className="absolute rounded-[20px] pointer-events-none"
              style={{
                inset: '15px -15px -15px 15px',
                border: '2px solid #c9a84c',
                zIndex: 0,
              }}
            />

            {/* Image */}
            <div
              className="relative overflow-hidden rounded-[20px] group"
              style={{
                boxShadow: '0 25px 60px rgba(0,0,0,0.12)',
                zIndex: 1,
                transition: 'box-shadow 0.4s ease',
              }}
              onMouseEnter={(e) => { e.currentTarget.style.boxShadow = '0 30px 70px rgba(0,0,0,0.18)'; }}
              onMouseLeave={(e) => { e.currentTarget.style.boxShadow = '0 25px 60px rgba(0,0,0,0.12)'; }}
            >
              <img
                src={factoryImg}
                alt="BRW manufacturing facility with modern production equipment"
                className="h-full w-full object-cover transition-transform duration-[400ms] group-hover:scale-[1.03]"
              />

              {/* Est. 1966 badge */}
              <div
                className="absolute bottom-4 left-4 z-10 rounded-full px-4 py-1.5"
                style={{
                  background: 'white',
                  boxShadow: '0 4px 20px rgba(0,0,0,0.10)',
                }}
              >
                <span style={{
                  fontFamily: "'Cormorant Garamond', serif",
                  fontSize: '14px',
                  fontWeight: 700,
                  color: '#c9a84c',
                  letterSpacing: '0.05em',
                }}>
                  Est. 1966
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default LegacySection;
