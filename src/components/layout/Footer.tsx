import { Link } from "react-router-dom";

const quickLinks = [
  { label: "About BRW", to: "/about" },
  { label: "Products", to: "/products" },
  { label: "Manufacturing", to: "/manufacturing" },
  { label: "Certifications", to: "/certifications" },
  { label: "Export", to: "/export" },
  { label: "Contact", to: "/contact" },
];

const Footer = () => {
  return (
    <footer style={{ background: '#0f1428' }}>
      <div className="container py-14">
        <div className="grid gap-10 md:grid-cols-3">
          {/* Brand */}
          <div>
            <h3 className="font-display text-xl font-bold text-white">
              Borivli Rubber Works
            </h3>
            <p
              className="mt-1 text-sm font-semibold"
              style={{ color: '#c9a84c', fontFamily: "'DM Sans', sans-serif" }}
            >
              Since 1966
            </p>
            <p
              className="mt-4 text-sm leading-relaxed"
              style={{ color: 'rgba(255,255,255,0.55)', fontFamily: "'DM Sans', sans-serif" }}
            >
              Manufacturers of high-quality infant feeding and baby care products.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h4
              className="mb-4 text-xs font-semibold uppercase"
              style={{
                color: '#c9a84c',
                letterSpacing: '0.1em',
                fontFamily: "'DM Sans', sans-serif",
              }}
            >
              Quick Links
            </h4>
            <nav className="flex flex-col gap-2.5">
              {quickLinks.map((link) => (
                <Link
                  key={link.to}
                  to={link.to}
                  className="footer-link text-sm transition-colors duration-200"
                  style={{
                    color: 'rgba(255,255,255,0.65)',
                    fontFamily: "'DM Sans', sans-serif",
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
              className="mb-4 text-xs font-semibold uppercase"
              style={{
                color: '#c9a84c',
                letterSpacing: '0.1em',
                fontFamily: "'DM Sans', sans-serif",
              }}
            >
              Contact
            </h4>
            <div
              className="space-y-2 text-sm"
              style={{ color: 'rgba(255,255,255,0.55)', fontFamily: "'DM Sans', sans-serif" }}
            >
              <p>Borivli Rubber Works</p>
              <p>Mumbai, India</p>
              <p>info@brw.com</p>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div
          className="mt-12 pt-6 text-center"
          style={{ borderTop: '1px solid #c9a84c' }}
        >
          <p
            className="text-xs"
            style={{ color: 'rgba(255,255,255,0.45)', fontFamily: "'DM Sans', sans-serif" }}
          >
            MA & PA is a brand of Borivli Rubber Works (BRW), Established 1966.
          </p>
          <p
            className="mt-1 text-xs"
            style={{ color: 'rgba(255,255,255,0.45)', fontFamily: "'DM Sans', sans-serif" }}
          >
            © {new Date().getFullYear()} Borivli Rubber Works. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
