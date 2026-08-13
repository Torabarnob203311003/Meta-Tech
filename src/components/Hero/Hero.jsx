import { useState } from "react";
import Button from "../common/Button";
import VideoModal from "./VideoModal";
import heroImage from "../../assets/images/banner_image.png";
import mobileHeroImage from "../../assets/images/mobilehome.png";
import heroMobileBottom from "../../assets/images/heromobile.png";
import playIcon from "../../assets/icons/play.png";
import "./Hero.css";

const Hero = ({ hero }) => {
  const [isVideoOpen, setIsVideoOpen] = useState(false);

  if (!hero) return null;

  return (
    <section className="hero-section bg-[#032019] font-['Bricolage_Grotesque'] text-white pt-24 sm:pt-28 md:pt-36 lg:pt-44 xl:pt-56 pb-6 sm:pb-12 md:pb-14 lg:pb-16">
      <div className="max-w-[1440px] w-full mx-auto px-4 sm:px-6 md:px-6 lg:px-8">
        <div className="hero-grid grid grid-cols-1 md:grid-cols-2 gap-6 sm:gap-8 md:gap-12 lg:gap-16 items-start">
          <h1 className="hero-title font-['Bricolage_Grotesque'] font-[800] text-[32px] sm:text-[40px] md:text-[56px] lg:text-[68px] xl:text-[78px] leading-[36px] sm:leading-[44px] md:leading-[58px] lg:leading-[68px] xl:leading-[72px] tracking-[-0.05em] capitalize text-left">
            {hero.heading.map((part, idx) => (
              <span
                key={idx}
                className={`${part.accent ? "text-accent" : "text-white"} block md:inline`}
              >
                {part.text}
              </span>
            ))}
          </h1>

          <div className="hero-sub-block flex flex-col gap-4 sm:gap-6 md:pt-2 lg:pt-4">
            <p className="hero-sub font-['Manrope'] font-medium text-[#FFFFFF]/80 text-[15px] sm:text-[16px] md:text-[18px] lg:text-[20px] xl:text-[21px] leading-[1.4] w-full md:w-[320px] lg:w-[360px] xl:w-[390px] tracking-[0.02em]">
              {hero.subtext}
            </p>
            <div className="hero-cta">
              <Button
                className="w-full sm:w-auto rounded-xl"
                href={hero.cta.href}
                variant="primary"
              >
                {hero.cta.label}
              </Button>
            </div>
              {/* Mobile-only: play button left, hero image centered below */}
              <div className="md:hidden mt-4 w-full flex flex-col items-start gap-4">
                <button
                  type="button"
                  onClick={() => setIsVideoOpen(true)}
                  aria-label="Play video"
                  className="flex h-16 w-16 items-center justify-center rounded-full bg-accent/90 flex-none"
                >
                  <img src={playIcon} alt="Play" className="h-8 w-8 object-contain" />
                </button>

                <div className="w-full flex justify-center">
                  <img
                    src={heroMobileBottom}
                    alt="MetaTech mobile"
                    className="rounded-xl object-cover shadow-2xl w-[90%] max-w-[92%] mx-auto"
                    loading="lazy"
                  />
                </div>
              </div>
          </div>
        </div>

        {/* Single hero media component */}
        <div className="hero-media relative mt-2 sm:mt-8 md:mt-20 lg:mt-28 xl:mt-36">
          <div className="hero-image-container hero-media-card relative overflow-hidden rounded-2xl sm:rounded-3xl aspect-[16/9] md:aspect-[16/8] bg-[#032019] hidden md:block">
            <img
              src={heroImage}
              alt="MetaTech technology team"
              className="hidden md:block h-full w-full rounded-lg object-cover"
            />
            {/* mobile image is shown in the mobile CTA area; hide this on small screens */}
          </div>

          <button
            type="button"
            onClick={() => setIsVideoOpen(true)}
            aria-label="Play video"
            className="hidden md:flex hero-play-btn absolute top-2 left-1/2 -translate-x-1/2 flex h-16 w-16 sm:h-20 sm:w-20 md:h-28 md:w-28 lg:h-32 lg:w-40 xl:h-34 xl:w-44 items-center justify-center rounded-full"
          >
            <img src={playIcon} alt="" className="h-full w-full object-contain" />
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