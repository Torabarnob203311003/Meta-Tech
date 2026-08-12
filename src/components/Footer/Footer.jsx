import FooterLogo from "../../assets/images/Footer.png";

const Footer = () => {
  return (
    <footer id="footer" className="relative bg-black text-white">
      {/* Decorative top edge */}
      <div className="h-[2px] w-full bg-gradient-to-r from-transparent via-accent/30 to-transparent" />

      <div className="container-max relative z-10 px-4 pb-4 pt-4">

        {/* Top row: copyright | legal links | social links */}
        <div className="mb-8 flex flex-col items-center justify-between gap-4 pb-6 text-[11px] uppercase tracking-[0.2em] md:flex-row md:text-xs">

          {/* Left */}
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

          {/* Center */}
          <nav className="flex gap-6" aria-label="Legal">
            <a href="/terms" className="text-white/60 underline transition-colors hover:text-white">Terms of Use</a>
            <a href="/privacy" className="text-white/60 underline transition-colors hover:text-white">Privacy Policy</a>
          </nav>

          {/* Right */}
          <nav className="flex gap-6" aria-label="Social">
            <a href="#facebook"   className="text-white/60 underline transition-colors hover:text-white">Facebook</a>
            <a href="#linkedin"  className="text-white/60 underline transition-colors hover:text-white">LinkedIn</a>
            <a href="#instagram" className="text-white/60 underline transition-colors hover:text-white">Instagram</a>
            <a href="#youtube"   className="text-white/60 underline transition-colors hover:text-white">Youtube</a>
          </nav>

        </div>

        {/* Footer logo image with bottom fade into the black background */}
        <div className="relative flex w-full justify-center overflow-hidden">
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
                      <div className="relative flex w-full justify-center overflow-hidden">
                        <img
                          src={FooterLogo}
                          alt="MetaTech"
                          className="h-auto w-full max-w-full md:max-w-[1440px] select-none object-contain"
                          style={{
                            maskImage: "linear-gradient(to bottom, black 55%, transparent 95%)",
                            WebkitMaskImage: "linear-gradient(to bottom, black 55%, transparent 95%)",
                          }}
                        />
                      </div>