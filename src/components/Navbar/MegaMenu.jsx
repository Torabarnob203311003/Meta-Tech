// Reusable "Solutions" mega menu for the desktop navbar.
import { solutionCategories } from "./menuData";

// --- Small inline icon set (single-stroke, consistent with the brand) ---
const icons = {
  sparkle: <path d="M12 5l1.6 4.4L18 11l-4.4 1.6L12 17l-1.6-4.4L6 11l4.4-1.6L12 5z" />,
  chart: (
    <>
      <path d="M3 21h18" />
      <path d="M6 21V9m6 12V4m6 17v-7" />
    </>
  ),
  cpu: (
    <>
      <rect x="6" y="6" width="12" height="12" rx="2" />
      <path d="M9 9h6v6H9zM9 2v3M15 2v3M9 19v3M15 19v3M2 9h3M2 15h3M19 9h3M19 15h3" />
    </>
  ),
  bolt: <path d="M13 2 3 14h7l-1 8 10-12h-7l1-8z" />,
  code: (
    <>
      <path d="M8 6l-6 6 6 6" />
      <path d="M16 6l6 6-6 6" />
    </>
  ),
  globe: (
    <>
      <circle cx="12" cy="12" r="9" />
      <path d="M3 12h18M12 3a15 15 0 0 1 0 18M12 3a15 15 0 0 0 0 18" />
    </>
  ),
  phone: (
    <>
      <rect x="7" y="2.5" width="10" height="19" rx="2" />
      <path d="M11 18.5h2" />
    </>
  ),
  cloud: <path d="M17.5 19H7a4 4 0 0 1-.5-7.97A6 6 0 0 1 18 9.2 4.5 4.5 0 0 1 17.5 19z" />,
  users: (
    <>
      <path d="M17 21v-2a4 4 0 0 0-4-4H7a4 4 0 0 0-4 4v2" />
      <circle cx="10" cy="11" r="4" />
      <path d="M21 21v-2a4 4 0 0 0-3-3.87M15 3.13a4 4 0 0 1 0 7.75" />
    </>
  ),
  person: (
    <>
      <circle cx="12" cy="8" r="4" />
      <path d="M4 21a8 8 0 0 1 16 0" />
    </>
  ),
  team: (
    <>
      <circle cx="9" cy="8" r="3.5" />
      <path d="M2 20a7 7 0 0 1 14 0M16 5.2a3.5 3.5 0 0 1 0 6.9M22 20a6 6 0 0 0-4.5-5.8" />
    </>
  ),
  compass: (
    <>
      <circle cx="12" cy="12" r="9" />
      <path d="M15.5 8.5 14 14l-5.5 1.5L10 10z" />
    </>
  )
};

const Icon = ({ name, className = "h-5 w-5" }) => (
  <svg
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="1.8"
    strokeLinecap="round"
    strokeLinejoin="round"
    className={className}
    aria-hidden="true"
  >
    {icons[name] || icons.sparkle}
  </svg>
);

const MegaMenu = ({ open = false, categories = solutionCategories, onSelect = () => {}, onMouseEnter, onMouseLeave }) => {
  return (
    <div
      className={`navbar-mega absolute inset-x-0 top-[calc(100%+0.6rem)] z-50 hidden md:block ${
        open ? "is-open" : ""
      }`}
      aria-hidden={!open}
      onMouseEnter={onMouseEnter}
      onMouseLeave={onMouseLeave}
    >
      <div className="mx-auto w-full max-w-5xl overflow-hidden rounded-3xl border border-white/10 bg-primary/95 text-white shadow-2xl shadow-black/40 backdrop-blur-xl">
        {/* Category columns */}
        <div className="grid gap-6 p-6 sm:grid-cols-3 md:gap-x-8 lg:p-7">
          {categories.map((category) => (
            <div key={category.title}>
              <h3 className="mb-4 flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.18em] text-accent">
                <span className="h-px w-4 bg-accent/50" aria-hidden="true" />
                {category.title}
              </h3>
              <ul className="space-y-1">
                {category.items.map((item) => (
                  <li key={item.title}>
                    <a
                      href={item.href || "#"}
                      onClick={() => onSelect()}
                      className="group flex items-start gap-3 rounded-xl p-2.5 transition-colors hover:bg-white/5"
                    >
                      <span className="mt-0.5 flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-accent/10 text-accent transition-colors group-hover:bg-accent group-hover:text-primary">
                        <Icon name={item.icon} />
                      </span>
                      <span className="min-w-0">
                        <span className="block text-[15px] font-semibold leading-snug text-white transition-colors group-hover:text-accent">
                          {item.title}
                        </span>
                        <span className="mt-0.5 block text-[13px] leading-snug text-white/60">
                          {item.description}
                        </span>
                      </span>
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Footer row */}
        <div className="flex flex-wrap items-center justify-between gap-3 border-t border-white/10 bg-black/20 px-6 py-4">
          <p className="text-sm text-white/60">
            Not sure where to start? <span className="text-white">We’ll map it with you.</span>
          </p>
          <a
            href="#book"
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
