import { useState, useEffect } from "react";
import { Link, useLocation } from "react-router-dom";
import { Menu, X } from "lucide-react";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import mapaLogoTransparent from "@/assets/brw-mapa-logo-transparent.png";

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
  const isBrandPage = pathname === "/brand";

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={cn(
        "fixed top-0 z-50 w-full transition-all duration-500 animate-nav-fade-down",
        isBrandPage
          ? scrolled
            ? "bg-[#fdf8f4]/95 shadow-[0_1px_20px_rgba(0,0,0,0.06)] backdrop-blur-[12px] border-t-[3px] border-t-[#c9a84c]"
            : "bg-[#fdf8f4] shadow-[0_1px_20px_rgba(0,0,0,0.06)] border-t-[3px] border-t-[#c9a84c]"
          : scrolled
            ? "bg-white/88 shadow-[0_1px_20px_rgba(0,0,0,0.06)] backdrop-blur-[12px] border-t-[3px] border-t-[#c9a84c]"
            : "bg-white shadow-[0_1px_20px_rgba(0,0,0,0.06)] border-t-[3px] border-t-transparent"
      )}
    >
      <div className={cn("container flex items-center justify-between gap-2 transition-all duration-500 min-h-0", scrolled ? "h-[70px]" : "h-[72px] sm:h-[80px] md:h-[85px]")}>
        {/* Logo */}
        <Link to={isBrandPage ? "/brand" : "/"} className={cn("flex items-center gap-2 transition-transform duration-500 origin-left min-w-0 shrink-0", scrolled && "scale-90")}>
          {isBrandPage ? (
            <img
              src={mapaLogoTransparent}
              alt="MA & PA Logo"
              className={cn("object-contain transition-all duration-500", scrolled ? "h-10 sm:h-12 md:h-14" : "h-12 sm:h-14 md:h-16")}
              style={{ filter: "brightness(0) saturate(100%)", opacity: 0.95 }}
              decoding="async"
            />
          ) : (
            <div className="flex flex-col leading-tight min-w-0">
              <span className="font-display text-base sm:text-lg md:text-xl font-bold tracking-tight truncate" style={{ color: '#1a1f36' }}>
                Borivli Rubber Works
              </span>
              <span
                className="text-[8px] sm:text-[9px] font-medium uppercase"
                style={{ letterSpacing: '0.2em', color: '#c9a84c' }}
              >
                Since 1966
              </span>
            </div>
          )}
        </Link>

        {/* Desktop Nav */}
        <nav className="hidden items-center gap-1 lg:flex">
          {navLinks.map((link) => (
            <Link
              key={link.to}
              to={link.to}
              className={cn(
                "nav-link-underline relative px-3 py-2 font-body font-medium transition-all duration-500",
                scrolled ? "text-[12px]" : "text-[13px]",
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
          open ? "max-h-[min(85vh,600px)] opacity-100" : "max-h-0 opacity-0"
        )}
      >
        <nav className="container flex flex-col gap-0.5 pb-6 pt-1 overflow-y-auto max-h-[min(85vh,600px)]">
          {navLinks.map((link) => (
            <Link
              key={link.to}
              to={link.to}
              onClick={() => setOpen(false)}
              className={cn(
                "nav-link-underline relative rounded-md px-3 py-3.5 min-h-[44px] flex items-center font-body text-sm font-medium transition-colors touch-manipulation",
                pathname === link.to
                  ? "nav-link-active text-[#1a1f36]"
                  : "text-[#1a1f36]/60 hover:text-[#1a1f36] active:bg-black/5"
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
