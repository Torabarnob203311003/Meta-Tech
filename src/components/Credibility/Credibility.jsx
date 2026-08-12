import Button from "../common/Button";
import LaptopDemo from "../../assets/images/laptop.png";
import Logo2 from "../../assets/images/Logo2.png";

const Credibility = ({ credibility }) => {
  if (!credibility) return null;

  return (
    <section
      id="credibility"
      className="overflow-hidden bg-[#3FA35E] px-4 sm:px-6 pt-8 text-white md:px-10 pb-12"
    >
      {/* Top logo */}
      <div className="mb-6 md:mb-10">
        <img src={Logo2} alt="AmICredible logo" className="h-10 md:h-11 w-auto mx-auto md:ml-0" />
      </div>

      <div className="container-max grid items-center gap-8 md:grid-cols-2 md:gap-12">
        {/* Left: text content */}
        <div className="flex flex-col justify-center">
          <h2 className="mb-3 max-w-md text-3xl font-extrabold leading-[1.15] md:text-[2.75rem]">
            {credibility.heading}
          </h2>
          <p className="mb-5 max-w-sm text-sm text-white/80 md:text-base">
            {credibility.description}
          </p>
      <Button href={credibility.cta.href} variant="ghost" className="w-fit rounded-xl">
  {credibility.cta.label} 
</Button>
        </div>

        {/* Right: laptop image, adaptively sized */}
        <div className="relative flex w-full items-end justify-center md:justify-end self-end md:pb-36">
          <img
            src={LaptopDemo}
            alt="Product preview"
            className="h-auto w-full max-w-xl md:max-w-2xl object-contain"
          />
        </div>
      </div>
    </section>
  );
};

export default Credibility;