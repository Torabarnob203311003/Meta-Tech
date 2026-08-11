import { useEffect, useState } from "react";
import Button from "../common/Button";

const Logo = () => (
  <div className="flex items-center gap-2">
    <svg
      viewBox="0 0 24 24"
      className="h-6 w-6 shrink-0 fill-none stroke-white"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d="M4 15a8 8 0 1 1 8 7" />
      <path d="M12 8v4l2.5 2.5" />
      <path d="M4 15 2 17" />
      <path d="M4 15l2 2" />
    </svg>
    <span className="text-xl font-bold text-white">AmICredible</span>
  </div>
);

const Credibility = ({ credibility }) => {
  if (!credibility) return null;

  const images =
    credibility.images && credibility.images.length > 0
      ? credibility.images
      : [credibility.image].filter(Boolean);

  const [activeIndex, setActiveIndex] = useState(0);

  useEffect(() => {
    if (images.length <= 1) return;
    const interval = setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % images.length);
    }, 3000);
    return () => clearInterval(interval);
  }, [images.length]);

  return (
    <section
      id="credibility"
      className="bg-[#3FA35E] px-6 py-10 text-white md:px-14 md:py-14"
    >
      {/* Top logo */}
      <div className="mb-10 md:mb-14">
        <Logo />
      </div>

      <div className="container-max grid items-center gap-10 md:grid-cols-2 md:gap-16">
        {/* Left: text content */}
        <div>
          <h2 className="mb-6 max-w-md text-3xl font-extrabold leading-[1.15] md:text-[2.75rem]">
            {credibility.heading}
          </h2>
          <p className="mb-8 max-w-sm text-sm text-white/80 md:text-base">
            {credibility.description}
          </p>
          <Button href={credibility.cta.href} variant="ghost">
            {credibility.cta.label} →
          </Button>
        </div>

        {/* Right: rotating product preview */}
        <div className="relative aspect-[4/3.1] w-full overflow-hidden rounded-2xl md:rounded-3xl">
          {images.length > 0 ? (
            images.map((src, i) => (
              <img
                key={src + i}
                src={src}
                alt={`${credibility.brand || "Product"} preview ${i + 1}`}
                className={`absolute inset-0 h-full w-full object-cover transition-opacity duration-700 ease-in-out ${
                  i === activeIndex ? "opacity-100" : "opacity-0"
                }`}
              />
            ))
          ) : (
            <div className="flex h-full w-full items-center justify-center bg-gradient-to-br from-accent-secondary/30 to-white/5">
              <span className="text-sm text-white/40">Product preview</span>
            </div>
          )}
        </div>
      </div>
    </section>
  );
};

export default Credibility;