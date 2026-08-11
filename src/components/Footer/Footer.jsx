const Footer = ({ footer }) => {
  if (!footer) return null;

  return (
    <footer id="footer" className="bg-black text-white pt-16 pb-8">
      <div className="container-max">
        <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-6 pb-10 border-b border-white/10">
          <nav className="flex flex-wrap gap-6" aria-label="Legal">
            {footer.links.map((link) => (
              <a key={link.label} href={link.href} className="text-white/60 text-sm hover:text-white">
                {link.label}
              </a>
            ))}
          </nav>
          <nav className="flex flex-wrap gap-6" aria-label="Social media">
            {footer.social.map((link) => (
              <a key={link.label} href={link.href} className="text-white/60 text-sm hover:text-white">
                {link.label}
              </a>
            ))}
          </nav>
        </div>

        <p className="text-white/40 text-xs mt-6">{footer.copyright}</p>

        <div
          className="watermark-text font-bold leading-none mt-8 select-none"
          style={{ fontSize: "clamp(3rem, 14vw, 11rem)" }}
        >
          {footer.watermark}
        </div>
      </div>
    </footer>
  );
};

export default Footer;
