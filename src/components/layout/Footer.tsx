import { Link, useLocation } from "react-router-dom";

const DARKEST_NAVY = "#0F1428";
const PLUM = "#2d1b1e";
const GOLD = "#c9a84c";

const QUICK_LINKS = [
  { label: "Home", to: "/" },
  { label: "About BRW", to: "/about" },
  { label: "MA & PA", to: "/brand" },
  { label: "Products", to: "/products" },
  { label: "Manufacturing", to: "/manufacturing" },
  { label: "Certifications", to: "/certifications" },
  { label: "Export", to: "/export" },
  { label: "Contact", to: "/contact" },
];

const PRODUCTS = [
  "Feeding Bottles",
  "Sipper Cups",
  "Breast Pumps",
  "Teethers",
  "Oral Hygiene",
  "Baby Care & Safety",
];

const Footer = () => {
  const { pathname } = useLocation();
  const isBrand = pathname === "/brand";
  const bg = isBrand ? PLUM : DARKEST_NAVY;

  return (
    <footer style={{ background: bg }} className="relative overflow-hidden">
      {/* Gold gradient top border */}
      <div
        className="absolute left-0 right-0 top-0 h-1"
        style={{ background: `linear-gradient(90deg, transparent, ${GOLD} 30%, ${GOLD} 70%, transparent)` }}
      />

      {/* BRW watermark */}
      <div
        className="pointer-events-none absolute left-[-40px] top-1/2 -translate-y-1/2 select-none"
        style={{
          fontFamily: "'Cormorant Garamond', serif",
          fontSize: "300px",
          fontWeight: 700,
          color: "rgba(201,168,76,0.03)",
          lineHeight: 1,
        }}
      >
        BRW
      </div>

      <div className="container relative z-10" style={{ padding: "80px 40px 40px" }}>
        <div className="grid gap-10 sm:grid-cols-2 lg:grid-cols-4">
          {/* COL 1 — Brand */}
          <div>
            <h3
              className="text-base font-bold text-white"
              style={{ fontFamily: isBrand ? "'Playfair Display', serif" : "'Cormorant Garamond', serif" }}
            >
              Borivli Rubber Works
            </h3>
            <p className="mt-1" style={{ fontFamily: "'DM Sans', sans-serif", fontSize: "11px", color: GOLD }}>
              Established 1966
            </p>
            <p
              className="mt-4 max-w-[220px] font-serif italic"
              style={{ fontFamily: "'Cormorant Garamond', serif", fontSize: "15px", color: "rgba(255,255,255,0.60)" }}
            >
              Because your baby isn't just a customer — they are our inspiration.
            </p>
            <div className="mt-4 h-[90px] w-full max-w-[180px] overflow-hidden rounded-xl" style={{ opacity: 0.55 }}>
              <img
                src="https://images.unsplash.com/photo-1555252333-9f8e92e65df9?w=200"
                alt="Baby lifestyle"
                className="h-full w-full object-cover"
                loading="lazy"
              />
            </div>
          </div>

          {/* COL 2 — Quick Links */}
          <div>
            <h4
              className="mb-4 text-[11px] font-semibold uppercase tracking-[0.15em]"
              style={{ fontFamily: "'DM Sans', sans-serif", color: GOLD }}
            >
              Quick Links
            </h4>
            <ul className="space-y-2">
              {QUICK_LINKS.map((link) => (
                <li key={link.to}>
                  <Link
                    to={link.to}
                    className="footer-link relative text-sm"
                    style={{ fontFamily: "'DM Sans', sans-serif", color: "rgba(255,255,255,0.55)" }}
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* COL 3 — Products */}
          <div>
            <h4
              className="mb-4 text-[11px] font-semibold uppercase tracking-[0.15em]"
              style={{ fontFamily: "'DM Sans', sans-serif", color: GOLD }}
            >
              Our Products
            </h4>
            <ul className="space-y-2">
              {PRODUCTS.map((p) => (
                <li key={p}>
                  <Link
                    to="/products"
                    className="footer-link relative text-sm"
                    style={{ fontFamily: "'DM Sans', sans-serif", color: "rgba(255,255,255,0.55)" }}
                  >
                    {p}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* COL 4 — Contact */}
          <div>
            <h4
              className="mb-4 text-[11px] font-semibold uppercase tracking-[0.15em]"
              style={{ fontFamily: "'DM Sans', sans-serif", color: GOLD }}
            >
              Contact Us
            </h4>
            <div className="space-y-2 text-sm" style={{ fontFamily: "'DM Sans', sans-serif", color: "rgba(255,255,255,0.55)" }}>
              <p>📍 102, Matrupriya CHS Ltd,</p>
              <p className="pl-5">Borivali West, Mumbai 400 092</p>
              <p className="mt-3">📧 info@brw.co.in</p>
              <p>📞 +91 XXXXXXXXXX</p>
              <p>💬 WhatsApp Us</p>
            </div>
          </div>
        </div>

        {/* Bottom bar */}
        <div
          className="mt-12 pt-6 text-center"
          style={{
            borderTop: "1px solid rgba(255,255,255,0.10)",
            fontFamily: "'DM Sans', sans-serif",
            fontSize: "11px",
            color: "rgba(255,255,255,0.35)",
          }}
        >
          <p>© {new Date().getFullYear()} Borivli Rubber Works. All Rights Reserved.</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
