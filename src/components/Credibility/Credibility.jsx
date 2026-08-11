import Button from "../common/Button";

const Credibility = ({ credibility }) => {
  if (!credibility) return null;

  return (
    <section id="credibility" className="bg-primary text-white py-16 md:py-24">
      <div className="container-max grid md:grid-cols-2 gap-10 md:gap-16 items-center">
        <div>
          <p className="text-accent font-semibold mb-4">{credibility.brand}</p>
          <h2 className="text-2xl md:text-4xl font-semibold leading-snug mb-6">
            {credibility.heading}
          </h2>
          <p className="text-white/70 text-base md:text-lg mb-8 max-w-md">
            {credibility.description}
          </p>
          <Button href={credibility.cta.href} variant="ghost">
            {credibility.cta.label}
          </Button>
        </div>

        <div className="rounded-3xl overflow-hidden bg-gradient-to-br from-accent-secondary/30 to-white/5 aspect-[4/3] flex items-center justify-center hover:scale-[1.02] transition-transform">
          <span className="text-white/40 text-sm">Product preview</span>
        </div>
      </div>
    </section>
  );
};

export default Credibility;
