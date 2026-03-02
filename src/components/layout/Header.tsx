import { useState, useEffect } from "react";
import { Link, useLocation } from "react-router-dom";
import { Menu, X } from "lucide-react";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

const navLinks = [
  { label: "Home", to: "/" },
  { label: "About BRW", to: "/about" },
  { label: "Our Brand – MA & PA", to: "/brand" },
  { label: "Products", to: "/products" },
  { label: "Oral Hygiene", to: "/oral-hygiene" },
  { label: "Manufacturing", to: "/manufacturing" },
  { label: "Certifications", to: "/certifications" },
  { label: "Export", to: "/export" },
  { label: "Parenting Guide", to: "/parenting-guide" },
  { label: "Contact", to: "/contact" },
];

const Header = () => {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const { pathname } = useLocation();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={cn(
        "fixed top-0 z-50 w-full transition-all duration-500 animate-nav-fade-down",
        scrolled
          ? "bg-white/88 shadow-[0_1px_20px_rgba(0,0,0,0.06)] backdrop-blur-[12px]"
          : "bg-white shadow-[0_1px_20px_rgba(0,0,0,0.06)]"
      )}
    >
      <div className="container flex h-[72px] items-center justify-between">
        {/* Logo */}
        <Link to="/" className="flex items-center gap-2">
          <div className="flex flex-col leading-tight">
            <span className="font-display text-xl font-bold tracking-tight" style={{ color: '#1a1f36' }}>
              Borivli Rubber Works
            </span>
            <span
              className="text-[9px] font-medium uppercase"
              style={{ letterSpacing: '0.2em', color: '#c9a84c' }}
            >
              Since 1966
            </span>
          </div>
        </Link>

        {/* Desktop Nav */}
        <nav className="hidden items-center gap-1 lg:flex">
          {navLinks.map((link) => (
            <Link
              key={link.to}
              to={link.to}
              className={cn(
                "nav-link-underline relative px-3 py-2 font-body text-[13px] font-medium transition-colors",
                pathname === link.to
                  ? "nav-link-active text-[#1a1f36]"
                  : "text-[#1a1f36]/60 hover:text-[#1a1f36]"
              )}
              style={{ letterSpacing: '0.04em' }}
            >
              {link.label}
            </Link>
          ))}
        </nav>

        {/* Mobile Toggle */}
        <Button
          variant="ghost"
          size="icon"
          className="lg:hidden"
          onClick={() => setOpen(!open)}
        >
          {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          <span className="sr-only">Toggle menu</span>
        </Button>
      </div>

      {/* Mobile Drawer */}
      <div
        className={cn(
          "overflow-hidden transition-all duration-400 ease-in-out lg:hidden",
          open ? "max-h-[600px] opacity-100" : "max-h-0 opacity-0"
        )}
      >
        <nav className="container flex flex-col gap-1 pb-6">
          {navLinks.map((link) => (
            <Link
              key={link.to}
              to={link.to}
              onClick={() => setOpen(false)}
              className={cn(
                "nav-link-underline relative rounded-md px-3 py-2.5 font-body text-sm font-medium transition-colors",
                pathname === link.to
                  ? "nav-link-active text-[#1a1f36]"
                  : "text-[#1a1f36]/60 hover:text-[#1a1f36]"
              )}
              style={{ letterSpacing: '0.04em' }}
            >
              {link.label}
            </Link>
          ))}
        </nav>
      </div>
    </header>
  );
};

export default Header;
