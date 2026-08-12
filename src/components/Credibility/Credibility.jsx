import Button from "../common/Button";
import LaptopDemo from "../../assets/images/laptop.png";
import Logo2 from "../../assets/images/logo2.png";

const Credibility = ({ credibility }) => {
  if (!credibility) return null;

  return (
    <section
      id="credibility"
      className="overflow-hidden bg-[#3FA35E] px-6 py-10 text-white md:px-14 md:py-16"
    >
      {/* Top logo */}
      <div className="mb-10 md:mb-16 md:ml-52">
        <img src={Logo2} alt="AmICredible logo" className="h-11 w-auto" />
      </div>

      <div className="container-max grid items-center gap-10 md:grid-cols-2 md:gap-16">
        {/* Left: text content */}
        <div className="flex flex-col justify-center">
          <h2 className="mb-6 max-w-md text-3xl font-extrabold leading-[1.15] md:text-[2.75rem]">
            {credibility.heading}
          </h2>
          <p className="mb-8 max-w-sm text-sm text-white/80 md:text-base">
            {credibility.description}
          </p>
      <Button href={credibility.cta.href} variant="ghost" className="w-fit rounded-xl">
  {credibility.cta.label} 
</Button>
        </div>

        {/* Right: laptop image, bleeding to right/bottom edges */}
        <div className="relative flex w-full items-end justify-end self-end   md:pb-36">
          <img
            src={LaptopDemo}
            alt="Product preview"
            className="h-auto w-full max-w-2xl object-contain"
          />
        </div>
      </div>
    </section>
  );
};

export default Credibility;