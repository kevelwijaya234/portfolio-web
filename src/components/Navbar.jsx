import { useState } from "react";
import { Link, NavLink, useLocation } from "react-router-dom";
import { Download, Menu, X } from "lucide-react";

const NAV_ITEMS = [
  { label: "Home", to: "/" },
  { label: "Projects", to: "/projects" },
  { label: "Experience", to: "/about#experience", isHash: true },
  { label: "About", to: "/about" },
  { label: "Contact", to: "/contact" },
];

export default function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const location = useLocation();

  const isExperienceActive = location.pathname === "/about" && location.hash === "#experience";

  const isItemActive = (item, isActive) => (item.isHash ? isExperienceActive : item.to === "/about" ? isActive && !isExperienceActive : isActive);

  const getLinkClasses = (active) => ["group relative inline-flex items-center pb-1 text-sm font-medium transition-colors duration-300 ease-out", active ? "text-burgundy" : "text-burgundy/75 hover:text-burgundy"].join(" ");

  const getUnderlineClasses = (active) =>
    [
      "pointer-events-none absolute left-0 right-0 bottom-0 h-[2px] bg-[#6A2931] origin-left transition-transform duration-300 ease-out motion-reduce:transition-none",
      active ? "scale-x-100" : "scale-x-0 group-hover:scale-x-100 group-focus-visible:scale-x-100",
    ].join(" ");

  return (
    <header className="sticky top-0 z-50 w-full bg-cream/95 backdrop-blur-sm border-b border-taupe/60">
      <div className="max-w-7xl mx-auto px-6 sm:px-8 lg:px-12 h-20 flex items-center justify-between gap-6">
        {/* Monogram */}
        <Link to="/" onClick={() => setMobileOpen(false)} className="editorial-enter font-serif text-2xl font-bold tracking-tight text-burgundy hover:text-maroon transition-colors duration-300 ease-out shrink-0" aria-label="Kevel Home">
          Vel.
        </Link>

        {/* Desktop Navigation */}
        <nav className="hidden md:flex items-center gap-8" aria-label="Primary navigation">
          {NAV_ITEMS.map((item, index) => (
            <NavLink key={item.label} to={item.to} end={item.to === "/"} style={{ animationDelay: `${100 + index * 60}ms` }} className={({ isActive }) => `editorial-enter ${getLinkClasses(isItemActive(item, isActive))}`}>
              {({ isActive }) => {
                const active = isItemActive(item, isActive);
                return (
                  <>
                    <span>{item.label}</span>
                    <span className={getUnderlineClasses(active)} aria-hidden="true" />
                  </>
                );
              }}
            </NavLink>
          ))}
        </nav>

        {/* Desktop CTA + Mobile Toggle */}
        <div className="editorial-enter flex items-center gap-3" style={{ animationDelay: "300ms" }}>
          <a
            href="/Kevel Apriansyah Wijaya-CV.pdf"
            download
            className="hidden sm:inline-flex items-center gap-2 rounded-lg border border-taupe bg-cream/80 px-4 py-2 text-xs font-semibold text-burgundy hover:bg-champagne hover:border-[#6A2931] hover:shadow-[0_6px_16px_-10px_rgba(83,27,36,0.28)] transition-all duration-300 ease-out"
          >
            <Download className="w-3.5 h-3.5" />
            Download CV
          </a>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            className="md:hidden inline-flex items-center justify-center rounded-lg border border-taupe p-2 text-burgundy hover:bg-champagne/70 hover:border-[#6A2931] transition-colors duration-300 ease-out"
            aria-label={mobileOpen ? "Close menu" : "Open menu"}
            aria-expanded={mobileOpen}
          >
            {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      {mobileOpen && (
        <div className="md:hidden border-t border-taupe/60 bg-cream px-6 pb-6 pt-4">
          <nav className="flex flex-col gap-4" aria-label="Mobile navigation">
            {NAV_ITEMS.map((item, index) => (
              <NavLink
                key={item.label}
                to={item.to}
                end={item.to === "/"}
                onClick={() => setMobileOpen(false)}
                style={{ animationDelay: `${index * 60}ms` }}
                className={({ isActive }) => `editorial-enter ${getLinkClasses(isItemActive(item, isActive))} w-fit text-base`}
              >
                {({ isActive }) => {
                  const active = isItemActive(item, isActive);
                  return (
                    <>
                      <span>{item.label}</span>
                      <span className={getUnderlineClasses(active)} aria-hidden="true" />
                    </>
                  );
                }}
              </NavLink>
            ))}
            <a
              href="/Kevel Apriansyah Wijaya-CV.pdf"
              download
              onClick={() => setMobileOpen(false)}
              className="mt-2 inline-flex items-center justify-center gap-2 rounded-lg border border-taupe bg-champagne/50 px-4 py-2.5 text-sm font-semibold text-burgundy hover:bg-champagne hover:border-[#6A2931] transition-all duration-300 ease-out"
            >
              <Download className="w-4 h-4" />
              Download CV
            </a>
          </nav>
        </div>
      )}
    </header>
  );
}
