import { useState } from "react";
import Button from "../common/Button";
import PlayButton from "../common/PlayButton";
import VideoModal from "./VideoModal";
import heroImage from "../../assets/images/banner_image.png";
import "./Hero.css";

const Hero = ({ hero }) => {
  const [isVideoOpen, setIsVideoOpen] = useState(false);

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

        {/* Single hero media component */}
        <div className="relative mt-10 md:mt-14">
          {/* Image container — concave top-center notch via .hero-image-container
              mask in Hero.css. The image carries the METATECH typography itself,
              so no extra text overlay is added. */}
          <div className="hero-image-container relative overflow-hidden rounded-3xl aspect-[16/9] md:aspect-[16/8] bg-[#032019]">
            <img
              src={heroImage}
              alt="MetaTech technology team"
              className="h-full w-full object-cover"
            />
          </div>

          {/* The one and only play button */}
          <PlayButton
            className="hero-play-button"
            size="lg"
            onClick={() => setIsVideoOpen(true)}
          />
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
