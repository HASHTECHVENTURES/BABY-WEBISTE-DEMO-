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
    <footer className="border-t bg-primary text-primary-foreground">
      <div className="container py-12">
        <div className="grid gap-8 md:grid-cols-3">
          {/* Brand */}
          <div>
            <h3 className="text-lg font-bold">Borivli Rubber Works</h3>
            <p className="mt-1 text-sm opacity-80">Established 1966</p>
            <p className="mt-4 text-sm leading-relaxed opacity-70">
              Manufacturers of high-quality infant feeding and baby care products.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="mb-3 text-sm font-semibold uppercase tracking-wider opacity-80">
              Quick Links
            </h4>
            <nav className="flex flex-col gap-2">
              {quickLinks.map((link) => (
                <Link
                  key={link.to}
                  to={link.to}
                  className="text-sm opacity-70 transition-opacity hover:opacity-100"
                >
                  {link.label}
                </Link>
              ))}
            </nav>
          </div>

          {/* Contact Info */}
          <div>
            <h4 className="mb-3 text-sm font-semibold uppercase tracking-wider opacity-80">
              Contact
            </h4>
            <div className="space-y-2 text-sm opacity-70">
              <p>Borivli Rubber Works</p>
              <p>Mumbai, India</p>
              <p>info@brw.com</p>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="mt-10 border-t border-primary-foreground/20 pt-6 text-center text-xs opacity-60">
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
