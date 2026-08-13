import { useEffect, useRef, useState } from "react";
import Button from "../common/Button";
import Logo from "../../assets/logos/Logo.png";
import MegaMenu from "./MegaMenu";
import section1 from "../../assets/images/section1.png";
import section2 from "../../assets/images/section2.png";
import section3 from "../../assets/images/section3.png";
import hamburg from "../../assets/icons/hamburg.png";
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

  const solutionCategories = [
    {
      title: "Data & AI",
      image: section1,
      description:
        "Practical strategy and custom models to put AI and data to work across your business.",
      items: [
        {
          title: "AI Consulting",
          description: "Practical strategy to adopt AI where it creates real, measurable value.",
          icon: "sparkle",
          href: "#services",
        },
        {
          title: "Data Analytics",
          description: "Turn raw data into decisions with dashboards your team actually trusts.",
          icon: "chart",
          href: "#services",
        },
        {
          title: "Machine Learning",
          description: "Custom models trained on your data to predict, classify, and optimize.",
          icon: "cpu",
          href: "#services",
        },
        {
          title: "AI Automation",
          description: "Automate repetitive work end-to-end and free your team for bigger things.",
          icon: "bolt",
          href: "#services",
        },
      ],
    },
    {
      title: "Technology",
      image: section2,
      description:
        "Purpose-built software, web, mobile and cloud solutions engineered to scale with you.",
      items: [
        {
          title: "Custom Software",
          description: "Purpose-built applications engineered to be maintained, not just launched.",
          icon: "code",
          href: "#services",
        },
        {
          title: "Web Development",
          description: "Fast, accessible and scalable websites and web apps on modern stacks.",
          icon: "globe",
          href: "#services",
        },
        {
          title: "Mobile Development",
          description: "Native-quality iOS and Android apps your customers will love to use.",
          icon: "phone",
          href: "#services",
        },
        {
          title: "Cloud Solutions",
          description: "Cloud-native architecture that scales with you and stays secure.",
          icon: "cloud",
          href: "#services",
        },
      ],
    },
    {
      title: "Talent & Staffing",
      image: section3,
      description:
        "Senior engineers and specialists embedded into your team, ready to ship from day one.",
      items: [
        {
          title: "Tech Staffing",
          description: "Senior engineers and specialists embedded into your team on demand.",
          icon: "users",
          href: "#footer",
        },
        {
          title: "Dedicated Developers",
          description: "Full-time remote engineers aligned to your roadmap and your culture.",
          icon: "person",
          href: "#footer",
        },
        {
          title: "Engineering Teams",
          description: "Pre-assembled, cross-functional squads ready to ship from day one.",
          icon: "team",
          href: "#footer",
        },
        {
          title: "IT Consulting",
          description: "Expert guidance to modernize systems, cut cost and de-risk delivery.",
          icon: "compass",
          href: "#footer",
        },
      ],
    },
  ];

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
            className="text-sm bg-white hover:[#FFFFFF40]/25 text-#55e07f   rounded-full"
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
            <img src={hamburg} alt="Open menu" className="h-6 w-6 object-contain" />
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
                  <div className="mt-3 ml-1 pl-0 grid gap-4">
                    {solutionCategories.map((category) => {
                      const firstItem = category.items?.[0];
                      return (
                        <a
                          key={category.title}
                          href={firstItem?.href || "#services"}
                          onClick={() => setIsOpen(false)}
                          className="group relative block overflow-hidden rounded-2xl bg-black/30"
                        >
                          <img
                            src={category.image}
                            alt={category.title}
                            className="absolute inset-0 h-full w-full object-cover opacity-100"
                            loading="lazy"
                          />

                          <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/30 to-black/10 opacity-90" aria-hidden="true" />

                          <div className="relative flex h-full flex-col justify-start p-5">
                            <h3 className="max-w-[85%] text-lg font-bold leading-snug text-white">
                              {category.title === "Data & AI"
                                ? "Data+AI First Innovation"
                                : category.title === "Technology"
                                ? "Custom Software Development"
                                : "Tech Staff Augmentation"}
                            </h3>
                            <div className="mt-3 flex flex-wrap gap-2">
                              {category.items.slice(0, 3).map((item) => (
                                <span key={item.title} className="inline-flex items-center gap-2 rounded-md bg-white/10 px-2 py-1 text-xs text-white">
                                  <span className="h-4 w-4 flex-none text-white">{renderIcon(item.icon)}</span>
                                  <span className="truncate">{item.title}</span>
                                </span>
                              ))}
                            </div>
                          </div>
                        </a>
                      );
                    })}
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