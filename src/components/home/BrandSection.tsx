import { Link } from "react-router-dom";
import { useScrollReveal } from "@/hooks/useScrollReveal";
import brandImg from "@/assets/brand-mapa.jpg";

const BrandSection = () => {
  const { ref: imgRef, isVisible: imgVisible } = useScrollReveal();
  const { ref: textRef, isVisible: textVisible } = useScrollReveal();

  return (
    <section
      className="py-20 md:py-28"
      style={{ background: 'linear-gradient(180deg, #fdf8f4, #fef3ef)' }}
    >
      <div className="container grid items-center gap-12 md:grid-cols-2">
        <div
          ref={imgRef}
          className="order-2 overflow-hidden rounded-2xl transition-all duration-700 md:order-1"
          style={{
            boxShadow: '0 8px 40px rgba(120,50,70,0.1)',
            opacity: imgVisible ? 1 : 0,
            transform: imgVisible ? 'translateX(0)' : 'translateX(-40px)',
          }}
        >
          <img
            src={brandImg}
            alt="MA & PA baby care product range display"
            className="h-full w-full object-cover"
          />
        </div>

        <div
          ref={textRef}
          className="order-1 space-y-6 md:order-2 transition-all duration-700"
          style={{
            opacity: textVisible ? 1 : 0,
            transform: textVisible ? 'translateX(0)' : 'translateX(40px)',
          }}
        >
          <h2
            className="font-display text-[42px] font-bold leading-[1.15] tracking-tight"
            style={{ color: '#1a1f36' }}
          >
            Our Brand – MA &amp; PA
          </h2>
          <p
            className="text-[17px] leading-[1.9]"
            style={{ color: '#64748b', fontFamily: "'DM Sans', sans-serif" }}
          >
            MA &amp; PA is our dedicated baby care brand focused on delivering
            comfort, safety, and reliability for parents and infants alike.
            Designed with care and manufactured with precision, MA &amp; PA
            products combine emotional warmth with technical excellence.
          </p>
          <p
            className="text-[17px] leading-[1.9]"
            style={{ color: '#64748b', fontFamily: "'DM Sans', sans-serif" }}
          >
            Every product under MA &amp; PA reflects our legacy of quality and
            our commitment to supporting parents at every stage of early
            childhood.
          </p>
          <Link
            to="/brand"
            className="inline-block rounded-lg px-7 py-3 text-sm font-semibold transition-all duration-300"
            style={{
              background: '#1a1f36',
              color: '#ffffff',
              border: '1.5px solid #c9a84c',
              fontFamily: "'DM Sans', sans-serif",
            }}
            onMouseEnter={(e) => {
              e.currentTarget.style.background = '#c9a84c';
              e.currentTarget.style.color = '#ffffff';
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.background = '#1a1f36';
              e.currentTarget.style.color = '#ffffff';
            }}
          >
            Discover MA &amp; PA
          </Link>
        </div>
      </div>
    </section>
  );
};

export default BrandSection;
