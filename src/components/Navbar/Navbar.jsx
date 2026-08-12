import { useEffect, useRef, useState } from "react";
import Button from "../common/Button";
import Logo from "../../assets/logos/Logo.png";
import MegaMenu from "./MegaMenu";
import { solutionCategories } from "./menuData";
import "./navbar.css";

const Navbar = ({ navbar }) => {
  const [isOpen, setIsOpen] = useState(false); // mobile main menu
  const [megaOpen, setMegaOpen] = useState(false); // desktop mega menu
  const [mobileSolutionsOpen, setMobileSolutionsOpen] = useState(false); // mobile solutions submenu

  const renderIcon = (name) => {
    switch (name) {
      case "sparkle":
        return (
          <svg viewBox="0 0 24 24" className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
            <path d="M12 2l1.5 4 4 1.5-4 1.5L12 14l-1.5-4-4-1.5 4-1.5L12 2z" />
          </svg>
        );
      case "chart":
        return (
          <svg viewBox="0 0 24 24" className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
            <path d="M4 19v-7" />
            <path d="M9 19v-4" />
            <path d="M14 19v-10" />
            <path d="M19 19v-2" />
          </svg>
        );
      case "cpu":
        return (
          <svg viewBox="0 0 24 24" className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
            <rect x="7" y="7" width="10" height="10" rx="2" />
            <path d="M9 3v4" />
            <path d="M15 3v4" />
            <path d="M9 21v-4" />
            <path d="M15 21v-4" />
            <path d="M3 9h4" />
            <path d="M3 15h4" />
            <path d="M21 9h-4" />
            <path d="M21 15h-4" />
          </svg>
        );
      case "bolt":
        return (
          <svg viewBox="0 0 24 24" className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
            <path d="M13 2L3 14h7l-1 8 10-12h-7l1-8z" />
          </svg>
        );
      case "code":
        return (
          <svg viewBox="0 0 24 24" className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
            <path d="M9 18l-6-6 6-6" />
            <path d="M15 6l6 6-6 6" />
          </svg>
        );
      case "globe":
        return (
          <svg viewBox="0 0 24 24" className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
            <circle cx="12" cy="12" r="9" />
            <path d="M2 12h20" />
            <path d="M12 2a15 15 0 0 1 0 20" />
          </svg>
        );
      case "phone":
        return (
          <svg viewBox="0 0 24 24" className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
            <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.86 19.86 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.86 19.86 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2H7a2 2 0 0 1 2 1.72 12.91 12.91 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.91 12.91 0 0 0 2.81.7A2 2 0 0 1 22 16.92z" />
          </svg>
        );
      case "cloud":
        return (
          <svg viewBox="0 0 24 24" className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
            <path d="M20 17.58A5 5 0 0 0 16 9h-1.26A8 8 0 1 0 4 16.25" />
            <path d="M16 16h-1" />
          </svg>
        );
      case "users":
      case "team":
        return (
          <svg viewBox="0 0 24 24" className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
            <path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2" />
            <circle cx="9" cy="7" r="4" />
            <path d="M23 21v-2a4 4 0 0 0-3-3.87" />
            <path d="M16 3.13a4 4 0 0 1 0 7.75" />
          </svg>
        );
      case "person":
        return (
          <svg viewBox="0 0 24 24" className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
            <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2" />
            <circle cx="12" cy="7" r="4" />
          </svg>
        );
      case "compass":
        return (
          <svg viewBox="0 0 24 24" className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
            <circle cx="12" cy="12" r="10" />
            <polygon points="16.24 7.76 14.12 14.12 7.76 16.24 9.88 9.88 16.24 7.76" />
          </svg>
        );
      default:
        return (
          <svg viewBox="0 0 24 24" className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
            <circle cx="12" cy="12" r="4" />
          </svg>
        );
    }
  };

  const openTimer = useRef(null);
  const closeTimer = useRef(null);

  const openMega = () => {
    if (closeTimer.current) clearTimeout(closeTimer.current);
    setMegaOpen(true);
  };

  // Small delay so moving from "Solutions" into the panel never closes the menu.
  const closeMega = () => {
    if (openTimer.current) clearTimeout(openTimer.current);
    closeTimer.current = setTimeout(() => setMegaOpen(false), 150);
  };

  const closeMegaNow = () => {
    if (openTimer.current) clearTimeout(openTimer.current);
    if (closeTimer.current) clearTimeout(closeTimer.current);
    setMegaOpen(false);
  };

  const toggleMega = () => {
    if (megaOpen) {
      closeMegaNow();
    } else {
      openMega();
    }
  };

  // Close the desktop mega menu on Escape for keyboard users.
  useEffect(() => {
    if (!megaOpen) return undefined;
    const onKey = (e) => {
      if (e.key === "Escape") closeMegaNow();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [megaOpen]);

  if (!navbar) return null;

  return (
    <header
      className="fixed top-4 left-0 right-0 z-50 container-max"
      style={{ fontFamily: "'Manrope', sans-serif" }}
    >
      <div className="relative bg-[#FFFFFF40] backdrop-blur rounded-3xl px-4 py-4 flex items-center justify-between shadow-lg">
        <span className="font-bold text-lg md:text-xl tracking-tight">
          <img className="w-[140px] md:w-[155px] h-auto" src={Logo} alt="MetaTech logo" />
        </span>

        {/* Desktop nav */}
        <nav className="hidden md:flex items-center gap-8" aria-label="Primary">
          {navbar.links.map((link) =>
            link.label.toLowerCase() === "solutions" ? (
              <button
                key={link.label}
                type="button"
                className="flex items-center gap-1.5 text-white/80 hover:text-white text-base font-medium"
                aria-haspopup="true"
                aria-expanded={megaOpen}
                onClick={toggleMega}
                onMouseEnter={openMega}
                onMouseLeave={closeMega}
              >
                {link.label}
                <svg
                  className={`h-4 w-4 transition-transform duration-200 ${
                    megaOpen ? "rotate-180" : ""
                  }`}
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  aria-hidden="true"
                >
                  <path d="M6 9l6 6 6-6" />
                </svg>
              </button>
            ) : (
              
               <a key={link.label}
                href={link.href}
                className="text-white/90 hover:text-white text-md font-medium"
              >
                {link.label}
              </a>
            )
          )}
        </nav>

        <div className="hidden md:block">
          <Button
            href={navbar.cta.href}
            variant="primary"
            className="text-sm bg-[#FFFFFF40]/25 hover:bg-[#55e07f] text-white rounded-full"
          >
            {navbar.cta.label}
          </Button>
        </div>

        {/* Mobile menu toggle */}
        <button
          type="button"
          className="mobile-nav-toggle md:hidden text-white p-2"
          aria-label={isOpen ? "Close menu" : "Open menu"}
          aria-expanded={isOpen}
          onClick={() => {
            setIsOpen((prev) => !prev);
            setMobileSolutionsOpen(false);
          }}
        >
          {isOpen ? (
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <line x1="6" y1="6" x2="18" y2="18" />
              <line x1="18" y1="6" x2="6" y2="18" />
            </svg>
          ) : (
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <line x1="3" y1="6" x2="21" y2="6" />
              <line x1="3" y1="12" x2="21" y2="12" />
              <line x1="3" y1="18" x2="21" y2="18" />
            </svg>
          )}
        </button>

        {/* Desktop mega menu (full-width, below the pill) */}
        <MegaMenu
          open={megaOpen}
          categories={solutionCategories}
          onSelect={closeMegaNow}
          onMouseEnter={openMega}
          onMouseLeave={closeMega}
        />
      </div>

      {/* Mobile menu panel */}
      {isOpen && (
        <nav
          className="md:hidden mt-2 bg-[#4a5c52] rounded-3xl px-6 py-6 flex flex-col gap-4 shadow-lg max-h-[calc(100vh-6rem)] overflow-y-auto"
          aria-label="Mobile"
        >
          {navbar.links.map((link) =>
            link.label.toLowerCase() === "solutions" ? (
              <div key={link.label} className="flex flex-col">
                <button
                  type="button"
                  className="flex items-center justify-between text-white/90 text-base font-medium py-0.5"
                  aria-haspopup="true"
                  aria-expanded={mobileSolutionsOpen}
                  onClick={() => setMobileSolutionsOpen((prev) => !prev)}
                >
                  {link.label}
                  <svg
                    className={`h-4 w-4 transition-transform duration-200 ${
                      mobileSolutionsOpen ? "rotate-180" : ""
                    }`}
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    aria-hidden="true"
                  >
                    <path d="M6 9l6 6 6-6" />
                  </svg>
                </button>

                {mobileSolutionsOpen && (
                  <div className="mt-3 ml-1 border-l border-white/15 pl-4 flex flex-col gap-4">
                    {solutionCategories.map((category) => (
                      <div key={category.title}>
                        <p className="mb-3 text-xs font-semibold uppercase tracking-wider text-accent">
                          {category.title}
                        </p>
                        <div className="space-y-3">
                          {category.items.map((item) => (
                            <a
                              key={item.title}
                              href={item.href || "#"}
                              className="group flex items-start gap-3 rounded-3xl border border-white/10 bg-white/5 p-3 transition hover:bg-white/10"
                              onClick={() => setIsOpen(false)}
                            >
                              <span className="flex h-10 w-10 flex-none items-center justify-center rounded-2xl bg-white/10 text-white">
                                {renderIcon(item.icon)}
                              </span>
                              <span className="min-w-0">
                                <span className="block text-sm font-semibold text-white/90 group-hover:text-white">
                                  {item.title}
                                </span>
                                <span className="mt-1 block text-xs leading-5 text-white/60">
                                  {item.description}
                                </span>
                              </span>
                            </a>
                          ))}
                        </div>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            ) : (
              
               <a key={link.label}
                href={link.href}
                className="text-white/90 text-base font-medium"
                onClick={() => setIsOpen(false)}
              >
                {link.label}
              </a>
            )
          )}
          <Button
            href={navbar.cta.href}
            variant="primary"
            className="mt-2 w-full text-sm bg-[#8a9a8f] hover:bg-[#98a89d] text-white rounded-full"
          >
            {navbar.cta.label}
          </Button>
        </nav>
      )}
    </header>
  );
};

export default Navbar;