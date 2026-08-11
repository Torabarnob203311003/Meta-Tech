import { useState } from "react";
import Button from "../common/Button";
import Logo from "../../assets/logos/Logo.png";


const Navbar = ({ navbar }) => {
  const [isOpen, setIsOpen] = useState(false);

  if (!navbar) return null;

  return (
    <header className="sticky top-4 z-50 container-max">
      <div className="bg-[#FFFFFF40]  backdrop-blur rounded-full px-4 md:px-6 py-3 flex items-center justify-between shadow-lg">
        <span className="font-bold text-lg md:text-xl tracking-tight">
        <img className="w-[154.98px] h-[24.57px]" src={Logo} alt="MetaTech logo" />
        </span>

        {/* Desktop nav */}
        <nav className="hidden md:flex items-center gap-8" aria-label="Primary">
          {navbar.links.map((link) => (
            <a
              key={link.label}
              href={link.href}
              className="text-white/80 hover:text-white text-base font-medium"
            >
              {link.label}
            </a>
          ))}
        </nav>

        <div className="hidden md:block">
          <Button
            href={navbar.cta.href}
            variant="primary"
            className="text-sm bg-[#98a89d] hover:bg-[ #FFFFFF40] text-white rounded-full"
          >
            {navbar.cta.label}
          </Button>
        </div>
        

        {/* Mobile menu toggle */}
        <button
          type="button"
          className="md:hidden text-white p-2"
          aria-label={isOpen ? "Close menu" : "Open menu"}
          aria-expanded={isOpen}
          onClick={() => setIsOpen((prev) => !prev)}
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
      </div>

      {/* Mobile menu panel */}
      {isOpen && (
        <nav
          className="md:hidden mt-2 bg-[#4a5c52] rounded-3xl px-6 py-6 flex flex-col gap-4 shadow-lg"
          aria-label="Mobile"
        >
          {navbar.links.map((link) => (
            <a
              key={link.label}
              href={link.href}
              className="text-white/90 text-base font-medium"
              onClick={() => setIsOpen(false)}
            >
              {link.label}
            </a>
          ))}
          <Button
            href={navbar.cta.href}
            variant="primary"
            className="mt-2 text-sm bg-[#8a9a8f] hover:bg-[#98a89d] text-white rounded-full"
          >
            {navbar.cta.label}
          </Button>
        </nav>
      )}
    </header>
  );
};

export default Navbar;