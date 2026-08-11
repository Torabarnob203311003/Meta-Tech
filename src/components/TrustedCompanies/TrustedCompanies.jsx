const TrustedCompanies = ({ trustedCompanies }) => {
  if (!trustedCompanies) return null;

  return (
    <section className="bg-primary text-white pb-16 md:pb-20">
      <div className="container-max flex flex-col md:flex-row md:items-center gap-8 md:gap-16">
        <p className="text-white/70 text-lg md:text-xl max-w-xs whitespace-pre-line">
          {trustedCompanies.heading}
        </p>
        <div className="grid grid-cols-2 md:grid-cols-3 gap-4 md:gap-6 flex-1">
          {trustedCompanies.logos.map((logo) => (
            <div
              key={logo}
              className="border border-white/15 rounded-xl py-4 px-3 text-center text-sm md:text-base font-medium text-white/80"
            >
              {logo}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default TrustedCompanies;
