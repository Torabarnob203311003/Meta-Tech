import Button from "../common/Button";
import PlayButton from "../common/PlayButton";

const Hero = ({ hero }) => {
  if (!hero) return null;

  return (
    <section className="bg-[#032019] font-['Bricolage_Grotesque'] text-white -mt-20 pt-10 md:pt-60 pb-16 md:pb-24">
      <div className="max-w-[1440px] w-full mx-auto px-4 md:px-6">
        <div className="grid md:grid-cols-2 gap-8 md:gap-24 items-start">
          <h1 className="font-['Bricolage_Grotesque'] font-[800] text-[78px] leading-[72px] tracking-[-0.05em] capitalize">
            {hero.heading.map((part, idx) => (
              <span key={idx} className={part.accent ? "text-accent" : "text-white"}>
                {part.text}
              </span>
            ))}
          </h1>

          <div className="flex flex-col gap-6 md:pt-4">
            <p className="font-['Manrope'] font-medium text-[#FFFFFF]/80 text-[21px] leading-[1.25] w-[390px] tracking-[0.02em]">
              {hero.subtext}
            </p>
            <div>
              <Button className="rounded-xl" href={hero.cta.href} variant="primary">
                {hero.cta.label}
              </Button>
            </div>
          </div>
        </div>

     {/* Hero image with watermark and play button */}
<div className="relative mt-12 md:mt-16">
  {/* SVG Definition for the top notch cutout */}
  <svg className="absolute w-0 h-0" aria-hidden="true">
    <defs>
      <clipPath id="hero-notch-clip" clipPathUnits="objectBoundingBox">
        <path d="M 0,0 L 0.41,0 C 0.43,0 0.44,0.06 0.45,0.14 C 0.46,0.24 0.47,0.30 0.50,0.30 C 0.53,0.30 0.54,0.24 0.55,0.14 C 0.56,0.06 0.57,0 0.59,0 L 1,0 L 1,1 L 0,1 Z" />
      </clipPath>
    </defs>
  </svg>

  {/* Main image container with clip path */}
  <div 
    className="relative rounded-3xl overflow-hidden aspect-[16/8] md:aspect-[16/6] bg-gradient-to-br from-primary via-[#013d30] to-accent-secondary/30"
    style={{ clipPath: "url(#hero-notch-clip)" }}
  >
    <span
      className="watermark-text absolute bottom-4 left-1/2 -translate-x-1/2 text-[16vw] md:text-[8vw] font-bold tracking-wider text-white/40 select-none pointer-events-none uppercase z-10"
      aria-hidden="true"
    >
      {hero.watermark}
    </span>
  </div>

  {/* Top Notch Play Button */}
  <div className="absolute -top-7 left-1/2 -translate-x-1/2 z-20 flex items-center justify-center">
    <div className="bg-[#032019] p-3 rounded-full shadow-lg">
      <PlayButton size="lg" />
    </div>
  </div>
</div>
      </div>
    </section>
  );
};

export default Hero;