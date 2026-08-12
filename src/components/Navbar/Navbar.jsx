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
                  <div className="mt-3 ml-1 border-l border-white/15 pl-4 flex flex-col gap-3">
                    {solutionCategories.map((category) => (
                      <div key={category.title}>
                        <p className="mb-1.5 text-xs font-semibold uppercase tracking-wider text-accent">
                          {category.title}
                        </p>
                        {category.items.map((item) => (
                          
                           <a key={item.title}
                            href={item.href || "#"}
                            className="block py-1.5 text-sm text-white/80 font-medium hover:text-white"
                            onClick={() => setIsOpen(false)}
                          >
                            {item.title}
                          </a>
                        ))}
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