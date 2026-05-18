import { Outlet } from "react-router-dom";
import Header from "./Header";
import Footer from "./Footer";

const Layout = () => {
  return (
    <div className="relative min-h-screen w-full overflow-hidden bg-[#0b1020] text-white">
      {/* Animated gradient background */}
      <div className="absolute inset-0 launching-gradient" />
      {/* Grain overlay */}
      <div className="absolute inset-0 hero-grain" />
      {/* Soft glowing orbs */}
      <div className="pointer-events-none absolute -top-32 -left-32 h-[420px] w-[420px] rounded-full bg-[#c9a84c]/30 blur-3xl animate-pulse" />
      <div className="pointer-events-none absolute -bottom-40 -right-32 h-[520px] w-[520px] rounded-full bg-[#1a1f36]/60 blur-3xl" />

      <main className="relative z-10 flex min-h-screen flex-col items-center justify-center px-6 text-center">
        <span className="mb-6 inline-flex items-center gap-2 rounded-full border border-[#c9a84c]/40 bg-white/5 px-4 py-1.5 text-xs font-medium uppercase tracking-[0.25em] text-[#c9a84c] backdrop-blur-md">
          <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-[#c9a84c]" />
          Coming Soon
        </span>

        <h1
          className="bg-gradient-to-r from-white via-[#f5e6b8] to-[#c9a84c] bg-clip-text text-transparent font-serif text-5xl font-semibold leading-tight sm:text-6xl md:text-7xl lg:text-8xl"
          style={{ fontFamily: "'Cormorant Garamond', serif" }}
        >
          Launching Soon
        </h1>

        <p className="mt-6 max-w-xl text-base text-white/70 sm:text-lg">
          Borivli Rubber Works is crafting something special.
          Trusted since 1966 — a new digital home is on its way.
        </p>

        <div className="mt-10 flex items-center gap-3 text-xs uppercase tracking-[0.3em] text-white/50">
          <span className="h-px w-10 bg-white/30" />
          Est. 1966
          <span className="h-px w-10 bg-white/30" />
        </div>
      </main>

      <div className="hidden">
        <Header />
        <Outlet />
        <Footer />
      </div>
    </div>
  );
};

export default Layout;
