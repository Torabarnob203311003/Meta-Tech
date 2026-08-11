import Button from "../common/Button";
import PlayButton from "../common/PlayButton";

const Hero = ({ hero }) => {
  if (!hero) return null;

  return (
    <section className="bg-[#032019] font-Bricolage Grotesque text-white -mt-20 pt-10 md:pt-60 pb-16 md:pb-24">
      <div className="container-max">
    <div className="grid md:grid-cols-2 gap-8 md:gap-12 items-start">
          <h1 className="font-['Bricolage_Grotesque'] font-[800] text-[78px] leading-[72px] tracking-[-0.05em] capitalize">
            {hero.heading.map((part, idx) => (
              <span key={idx} className={part.accent ? "text-accent" : "text-white"}>
                {part.text}
              </span>
            ))}
          </h1>

        <div className="flex flex-col gap-6 md:pt-4">
        <p className="font-['Manrope'] font-medium text-[#FFFFFF]/80 text-[21px] leading-[1.25] w-[390px] tracking-[2%]">
  {hero.subtext}
</p>
            <div>
              <Button className="rounded-xl"  href={hero.cta.href} variant="primary">
                {hero.cta.label}
              </Button>
            </div>
          </div> 
        </div>
        {/* Hero image with watermark and play button */}
        <div className="relative mt-12 md:mt-16 rounded-3xl overflow-hidden aspect-[16/8] md:aspect-[16/6] bg-gradient-to-br from-primary via-[#013d30] to-accent-secondary/30">
          <span
            className="watermark-text absolute inset-0 flex items-center justify-center text-[18vw] md:text-[9vw] font-bold tracking-tight select-none pointer-events-none"
            aria-hidden="true"
          >
            {hero.watermark}
          </span>
          <div className="absolute inset-0 flex items-center  justify-center">
            <PlayButton size="lg" />
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
