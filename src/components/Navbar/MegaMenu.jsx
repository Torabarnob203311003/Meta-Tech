// Reusable "Solutions" mega menu for the desktop navbar.
import { solutionCategories } from "./menuData";

// Demo images — replace these with your real category images.
// (Tip: move this into menuData.js as an `image` field per category
// so content + assets live in one place.)
const demoImages = {
  "Data & AI":
    "https://images.unsplash.com/photo-1451187580459-43490279c0fa?q=80&w=800&auto=format&fit=crop",
  Technology:
    "https://images.unsplash.com/photo-1517694712202-14dd9538aa97?q=80&w=800&auto=format&fit=crop",
  "Talent & Staffing":
    "https://images.unsplash.com/photo-1522071820081-009f0129c71c?q=80&w=800&auto=format&fit=crop",
};

const MegaMenu = ({
  open = false,
  categories = solutionCategories,
  onSelect = () => {},
  onMouseEnter,
  onMouseLeave,
}) => {
  return (
    <div
      className={`navbar-mega absolute left-[18px] top-[86px] z-50 hidden md:block md:inset-x-0 md:top-[calc(100%+0.6rem)] ${
        open ? "is-open" : ""
      }`}
      aria-hidden={!open}
      onMouseEnter={onMouseEnter}
      onMouseLeave={onMouseLeave}
    >
      <div className="mx-auto w-full max-w-[450px] md:max-w-5xl overflow-hidden rounded-[20px] border border-white/10 bg-primary/95 p-4 text-white shadow-2xl shadow-black/40 backdrop-blur-xl lg:p-5">
        {/* Image cards, one per category */}
        <div className="grid gap-4 md:grid-cols-3">
          {categories.map((category) => {
            const firstItem = category.items?.[0];
            const image = category.image || demoImages[category.title];

            return (
              
               <a key={category.title}
                href={firstItem?.href || "#services"}
                onClick={() => onSelect()}
                className="group relative block h-56 overflow-hidden rounded-2xl bg-black/40"
              >
                {/* Background image */}
                <img
                  src={image}
                  alt={category.title}
                  className="absolute inset-0 h-full w-full object-cover opacity-0 transition duration-300 ease-out group-hover:opacity-100 group-hover:scale-105"
                  loading="lazy"
                />

                {/* Dark gradient for text legibility */}
                <div
                  className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/20 to-black/10 opacity-0 transition duration-300 ease-out group-hover:opacity-100"
                  aria-hidden="true"
                />

                {/* Title, top-left aligned to match the reference layout */}
                <div className="relative flex h-full flex-col justify-start p-5">
                  <h3 className="max-w-[85%] text-lg font-bold leading-snug text-white">
                    {category.title === "Data & AI"
                      ? "Data+AI First Innovation"
                      : category.title === "Technology"
                      ? "Custom Software Development"
                      : "Tech Staff Augmentation"}
                  </h3>
                </div>

                {/* Sub-links, bottom aligned */}
                <div className="relative mt-auto flex flex-wrap gap-x-3 gap-y-1 p-5 pt-0">
                  {category.items.map((item) => (
                    <span
                      key={item.title}
                      className="text-[12px] font-medium text-white/70 underline-offset-2 group-hover:text-white/90"
                    >
                      {item.title}
                    </span>
                  ))}
                </div>
              </a>
            );
          })}
        </div>

        {/* Footer row */}
        <div className="mt-4 flex flex-wrap items-center justify-between gap-3 border-t border-white/10 px-2 pt-4">
          <p className="text-sm text-white/60">
            Not sure where to start? <span className="text-white">We’ll map it with you.</span>
          </p>
          
          <a  href="#book"
            onClick={() => onSelect()}
            className="inline-flex items-center gap-1.5 text-sm font-semibold text-accent transition-colors hover:text-white"
          >
            Explore all solutions
            <svg
              className="h-4 w-4"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
              aria-hidden="true"
            >
              <path d="M5 12h14M13 6l6 6-6 6" />
            </svg>
          </a>
        </div>
      </div>
    </div>
  );
};

export default MegaMenu;