import FooterLogo from "../../assets/images/Footer.png";

const Footer = () => {
  return (
    <footer id="footer" className="relative bg-black text-white">
      {/* Decorative top edge */}
      <div className="h-[2px] w-full bg-gradient-to-r from-transparent via-accent/30 to-transparent" />

      <div className="container-max relative z-10 px-4 pb-[20px] pt-4">

        {/* Mobile stacked footer (only on small screens) */}
        <div className="md:hidden flex flex-col gap-6 text-left text-sm text-white/80">
          <nav className="flex flex-col gap-3">
            <a href="/terms" className="underline">Terms of Use</a>
            <a href="/privacy" className="underline">Privacy Policy</a>
          </nav>

          <div className="border-t border-white/10 pt-3" />

          <nav className="flex flex-col gap-3">
            <a
              href="https://www.linkedin.com/posts/datacruncher_our-team-came-together-for-a-wonderful-iftar-activity-7438856523478622208-rBF6?utm_source=share&utm_medium=member_desktop&rcm=ACoAADPDjWIBH9NCchdQY5uRLy-46y9SKUd79TE"
              target="_blank"
              rel="noopener noreferrer"
            >
              Linkedin
            </a>
            <a href="#youtube">Youtube</a>
            <a href="#instagram">Instagram</a>
            <a href="#facebook">Facebook</a>
          </nav>

          <div className="border-t border-white/10 pt-3" />

          <div className="text-white/70">
            <p className="mb-1">©2022-2026 <span className="text-accent">MetaTech LLC</span></p>
            <p className="mb-2">All Rights Reserved</p>
          </div>

          <div className="flex justify-center">
            <img
              src={FooterLogo}
              alt="MetaTech"
              className="select-none object-contain"
              style={{ width: "90vw", maxWidth: "391px", height: "auto", opacity: 1, transform: "rotate(0deg)" }}
            />
          </div>
        </div>

        {/* Desktop: three-column row */}
        <div className="hidden md:flex mb-8 items-center justify-between gap-4 pb-6 text-[11px] uppercase tracking-[0.2em] md:text-xs">
          <p
            className="text-white/60"
            style={{
              fontFamily: "Manrope",
              fontWeight: 700,
              fontSize: "14px",
              lineHeight: "24px",
              letterSpacing: "-0.7px",
              textTransform: "none",
            }}
          >
            &copy;2022-2026 <span className="text-accent">MetaTech LLC</span>. All Rights Reserved
          </p>

          <nav className="flex gap-6" aria-label="Legal">
            <a href="/terms" className="text-white/60 underline transition-colors hover:text-white">Terms of Use</a>
            <a href="/privacy" className="text-white/60 underline transition-colors hover:text-white">Privacy Policy</a>
          </nav>

          <nav className="flex gap-6" aria-label="Social">
            <a href="#facebook" className="text-white/60 underline transition-colors hover:text-white">Facebook</a>
            <a
              href="https://www.linkedin.com/posts/datacruncher_our-team-came-together-for-a-wonderful-iftar-activity-7438856523478622208-rBF6?utm_source=share&utm_medium=member_desktop&rcm=ACoAADPDjWIBH9NCchdQY5uRLy-46y9SKUd79TE"
              target="_blank"
              rel="noopener noreferrer"
              className="text-white/60 underline transition-colors hover:text-white"
            >
              LinkedIn
            </a>
            <a href="#instagram" className="text-white/60 underline transition-colors hover:text-white">Instagram</a>
            <a href="#youtube" className="text-white/60 underline transition-colors hover:text-white">Youtube</a>
          </nav>
        </div>

        {/* Decorative footer image (desktop only) */}
        <div className="hidden md:flex relative w-full justify-center overflow-hidden">
          <img
            src={FooterLogo}
            alt="MetaTech"
            className="h-auto w-full max-w-[1440px] select-none object-contain"
            style={{
              maskImage: "linear-gradient(to bottom, black 55%, transparent 95%)",
              WebkitMaskImage: "linear-gradient(to bottom, black 55%, transparent 95%)",
            }}
          />
        </div>
      </div>
    </footer>
  );
};

export default Footer;
