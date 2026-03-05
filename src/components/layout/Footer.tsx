import { Link, useLocation } from "react-router-dom";

const quickLinks = [
  { label: "Home", to: "/" },
  { label: "About Us", to: "/about" },
  { label: "MA & PA", to: "/brand" },
  { label: "Products", to: "/products" },
  { label: "Manufacturing", to: "/manufacturing" },
  { label: "Certifications", to: "/certifications" },
  { label: "Export", to: "/export" },
  { label: "Contact", to: "/contact" },
];

const PLUM = "#2d1b1e";
const GOLD = "#c9a84c";
const FOOTER_BG = "#1e293b"; /* dark slate – distinct from navy */

const Footer = () => {
  const { pathname } = useLocation();
  const isBrand = pathname === "/brand";

  return (
    <footer
      style={
        isBrand
          ? { background: PLUM }
          : { background: FOOTER_BG }
      }
      className={isBrand ? "" : "text-primary-foreground"}
    >
      <div className="container py-8 sm:py-10 md:py-12">
        <div className="grid gap-6 sm:gap-8 md:grid-cols-3">
          {/* Brand */}
          <div>
            <h3
              className="text-base sm:text-lg font-bold"
              style={isBrand ? { fontFamily: "'Playfair Display', serif", color: "#fff" } : undefined}
            >
              Borivli Rubber Works
            </h3>
            <p
              className="mt-1 text-xs sm:text-sm"
              style={isBrand ? { color: GOLD, fontFamily: "'Nunito Sans', sans-serif" } : { opacity: 0.8 }}
            >
              Established 1966
            </p>
            <p
              className="mt-3 sm:mt-4 text-xs sm:text-sm leading-relaxed max-w-sm"
              style={isBrand ? { color: "rgba(255,255,255,0.6)", fontFamily: "'Nunito Sans', sans-serif" } : { opacity: 0.7 }}
            >
              Because your baby isn't just a customer — they are our inspiration.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h4
              className="mb-3 text-sm font-semibold uppercase tracking-wider"
              style={
                isBrand
                  ? { color: GOLD, fontFamily: "'Nunito Sans', sans-serif", fontSize: 11, letterSpacing: "0.15em" }
                  : { opacity: 0.8 }
              }
            >
              Quick Links
            </h4>
            <nav className="flex flex-col gap-2">
              {quickLinks.map((link) => (
                <Link
                  key={link.to}
                  to={link.to}
                  className="text-sm transition-colors duration-200"
                  style={
                    isBrand
                      ? { color: "rgba(255,255,255,0.6)", fontFamily: "'Nunito Sans', sans-serif" }
                      : { opacity: 0.7 }
                  }
                  onMouseEnter={(e) => {
                    if (isBrand) (e.currentTarget as HTMLElement).style.color = GOLD;
                  }}
                  onMouseLeave={(e) => {
                    if (isBrand) (e.currentTarget as HTMLElement).style.color = "rgba(255,255,255,0.6)";
                  }}
                >
                  {link.label}
                </Link>
              ))}
            </nav>
          </div>

          {/* Contact Info */}
          <div>
            <h4
              className="mb-3 text-sm font-semibold uppercase tracking-wider"
              style={
                isBrand
                  ? { color: GOLD, fontFamily: "'Nunito Sans', sans-serif", fontSize: 11, letterSpacing: "0.15em" }
                  : { opacity: 0.8 }
              }
            >
              Contact
            </h4>
            <div
              className="space-y-2 text-sm"
              style={
                isBrand
                  ? { color: "rgba(255,255,255,0.6)", fontFamily: "'Nunito Sans', sans-serif" }
                  : { opacity: 0.7 }
              }
            >
              <p>Borivli Rubber Works</p>
              <p>102, Matrupriya CHS Ltd, Near Satva Hotel,</p>
              <p>Link Road, Chikoowadi, Borivali West,</p>
              <p>Mumbai — 400 092, India</p>
              <p className="mt-2">info@brw.co.in</p>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div
          className="mt-8 sm:mt-10 pt-4 sm:pt-6 text-center text-[11px] sm:text-xs"
          style={
            isBrand
              ? {
                  borderTop: "1px solid rgba(255,255,255,0.10)",
                  color: "rgba(255,255,255,0.40)",
                  fontFamily: "'Nunito Sans', sans-serif",
                  fontSize: 12,
                }
              : { borderTop: undefined, opacity: 0.6 }
          }
          {...(!isBrand ? { className: "mt-10 border-t border-primary-foreground/20 pt-6 text-center text-xs opacity-60" } : {})}
        >
          <p>MA & PA is a brand of Borivli Rubber Works (BRW), Established 1966.</p>
          <p className="mt-1">
            © {new Date().getFullYear()} Borivli Rubber Works. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
