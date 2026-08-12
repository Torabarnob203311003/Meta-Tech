import { useState } from "react";
import Button from "../common/Button";
import VideoModal from "./VideoModal";
import heroImage from "../../assets/images/banner_image.png";
import mobileHeroImage from "../../assets/images/mobilehome.png";
import playIcon from "../../assets/icons/play.png";
import "./Hero.css";

const Hero = ({ hero }) => {
  const [isVideoOpen, setIsVideoOpen] = useState(false);

  if (!hero) return null;

  return (
    <section className="hero-section bg-[#032019] font-['Bricolage_Grotesque'] text-white -mt-20 pt-10 md:pt-64 pb-12 md:pb-16">
      <div className="max-w-[1440px] w-full mx-auto px-4 md:px-6">
        <div className="hero-grid grid md:grid-cols-2 gap-8 md:gap-16 items-start">
          <h1 className="hero-title font-['Bricolage_Grotesque'] font-[800] text-[78px] leading-[72px] tracking-[-0.05em] capitalize">
            {hero.heading.map((part, idx) => (
              <span key={idx} className={part.accent ? "text-accent" : "text-white"}>
                {part.text}
              </span>
            ))}
          </h1>

          <div className="hero-sub-block flex flex-col gap-6 md:pt-4">
            <p className="hero-sub font-['Manrope'] font-medium text-[#FFFFFF]/80 text-[21px] leading-[1.25] w-[390px] tracking-[0.02em]">
              {hero.subtext}
            </p>
            <div className="hero-cta">
              <Button className="rounded-xl" href={hero.cta.href} variant="primary">
                {hero.cta.label}
              </Button>
            </div>
          </div>
        </div>

        {/* Single hero media component */}
        <div className="hero-media relative mt-8 md:mt-36">
          <div className="hero-image-container hero-media-card relative overflow-hidden rounded-3xl aspect-[16/9] md:aspect-[16/8] bg-[#032019]">
            <img
              src={heroImage}
              alt="MetaTech technology team"
              className="hidden md:block h-full w-full rounded-lg object-cover"
            />
            {/* Dedicated mobile hero visual — edge-to-edge on small screens */}
            <img
              src={mobileHeroImage}
              alt="MetaTech technology team"
              className="block h-full w-full object-cover md:hidden"
            />
          </div>

          {/* Play button, using icon asset, sized to fully cover the underlying notch circle */}
 {/* Play button, using icon asset, sized to fully cover the underlying notch circle */}
<button
  type="button"
  onClick={() => setIsVideoOpen(true)}
  aria-label="Play video"
  className="hero-play-btn absolute top-2   left-1/2 -translate-x-1/2 flex h-28 w-28 items-center justify-center rounded-full md:h-34 md:w-44"
>
  <img
    src={playIcon}
    alt=""
    className="h-full w-full object-contain"
  />
</button>
        </div>
      </div>

      <VideoModal
        open={isVideoOpen}
        onClose={() => setIsVideoOpen(false)}
        videoUrl={hero.videoUrl}
      />
    </section>
  );
};

export default Hero;