import { motion } from "framer-motion";
import TechnologyCard from "./TechnologyCard";

import ReactLogo from "../../assets/icons/React.png";
import NextLogo from "../../assets/icons/next-js.png";
import TailwindLogo from "../../assets/icons/tailwind.png";
import TypescriptLogo from "../../assets/icons/TypeScript.png";
import AngularLogo from "../../assets/icons/Angular.png";
import VueLogo from "../../assets/icons/vuejs.png";
import GoLogo from "../../assets/icons/go.png";
import PythonLogo from "../../assets/icons/Python.png";
import NodeLogo from "../../assets/icons/Node.png";
import DotnetLogo from "../../assets/icons/NET.png";
import RubyLogo from "../../assets/icons/ruby.png";
import PhpLogo from "../../assets/icons/PHP.png";
import DjangoLogo from "../../assets/icons/django.png";
import LaravelLogo from "../../assets/icons/Laravel.png";
import FlutterLogo from "../../assets/icons/flutter.png";
import MysqlLogo from "../../assets/icons/MySQL-Logo.png";
import MongodbLogo from "../../assets/icons/MongoDB.png";
import Html5Logo from "../../assets/icons/HTML5.png";

// Hardcoded stack — no backend dependency. 18 unique logos total.
// "scale" compensates for logos whose source PNG has extra transparent padding —
// bump it up/down for any logo that still looks smaller/bigger than the rest once rendered.
const TECH_STACK = [
  { name: "React", logo: ReactLogo, scale: 2.3 },
  { name: "Next.js", logo: NextLogo, scale: 3.7 },
  { name: "Tailwind CSS", logo: TailwindLogo, scale: 3.9 },
  { name: "TypeScript", logo: TypescriptLogo, scale: 1.2 },
  { name: "Angular", logo: AngularLogo, scale: 1.5 },
  { name: "Vue.js", logo: VueLogo, scale: 2.3 },
  { name: "Go", logo: GoLogo, scale: 1.5 },
  { name: "Python", logo: PythonLogo, scale: 1.8 },
  { name: "Node.js", logo: NodeLogo, scale: 1.5 },
  { name: ".NET", logo: DotnetLogo, scale: 2.7 },
  { name: "Ruby", logo: RubyLogo, scale: 2.7 },
  { name: "PHP", logo: PhpLogo, scale: 1.8 },
  { name: "Django", logo: DjangoLogo, scale: 1.8 },
  { name: "Laravel", logo: LaravelLogo, scale: 1.5 },
  { name: "Flutter", logo: FlutterLogo, scale: 1.5 },
  { name: "MySQL", logo: MysqlLogo, scale: 2.7 },
  { name: "MongoDB", logo: MongodbLogo, scale: 1.8 },
  { name: "HTML5", logo: Html5Logo, scale: 1.9 },
];

// Split into 3 rows of 6 unique icons each (no repeats within a row or across rows)
const ROW_1 = TECH_STACK.slice(0, 6);
const ROW_2 = TECH_STACK.slice(6, 12);
const ROW_3 = TECH_STACK.slice(12, 18);

const MarqueeRow = ({ items, direction = "left", speed = 30 }) => {
  // duplicated once so the infinite scroll loop has no visible gap
  const track = [...items, ...items];

  return (
    <div className="relative overflow-hidden">
      <motion.div
        className="flex w-max gap-3 sm:gap-4 md:gap-4 lg:gap-5"
        animate={{
          x: direction === "left" ? ["0%", "-50%"] : ["-50%", "0%"],
        }}
        transition={{
          x: { ease: "linear", duration: speed, repeat: Infinity },
        }}
      >
        {track.map((tech, i) => (
          <div key={`${tech.name}-${i}`} className="shrink-0">
            <TechnologyCard name={tech.name} logo={tech.logo} scale={tech.scale} />
          </div>
        ))}
      </motion.div>
    </div>
  );
};

const TechStack = ({ technologies }) => {
  return (
    <section className="overflow-hidden bg-white py-10 sm:py-12 md:py-16 lg:py-18 xl:py-20">
      <div className="container-max mb-8 sm:mb-9 md:mb-10 flex flex-col gap-4 sm:gap-5 md:flex-row md:gap-8 lg:gap-10 xl:gap-12">
        {/* Div 1: label */}
        <div className="shrink-0 md:w-24 lg:w-28 xl:w-32">
          <p
            className="text-[#161616] font-['Manrope'] font-semibold text-[15px] leading-[20px] sm:text-[16px] sm:leading-[22px] md:text-[17px] md:leading-[23px] lg:text-[18px] lg:leading-[24px] tracking-[-0.9px]"
          >
            {technologies?.label || "Tech Stacks /"}
          </p>
        </div>

        {/* Div 2: heading + description */}
        <div className="md:flex-1">
          <h2
            className="mb-3 sm:mb-4 text-[#161616] font-['Bricolage_Grotesque'] font-extrabold text-[22px] leading-[26px] sm:text-[24px] sm:leading-[28px] md:text-[27px] md:leading-[30px] lg:text-[30px] lg:leading-[34px] xl:text-[32px] xl:leading-[36px] tracking-[-1.6px]"
          >
            {technologies?.heading || "Built With Modern Technologies"}
          </h2>
          <p
            className="max-w-2xl text-[#464545] font-['Manrope'] font-light text-[14px] leading-[20px] sm:text-[16px] sm:leading-[22px] md:text-[17px] md:leading-[23px] lg:text-[18px] lg:leading-[25px] xl:text-[20px] xl:leading-[27px] tracking-[-0.54px]"
          >
            {technologies?.description ||
              "We use modern, reliable technologies to design, build, and scale high-performance software systems. Our team works with proven tools to deliver secure, scalable, production-ready solutions."}
          </p>
        </div>
      </div>

      <div className="flex flex-col gap-3 sm:gap-4 mt-10 sm:mt-12 md:mt-14 lg:mt-16">
        {/* top row: 6 unique icons, scrolls left */}
        <MarqueeRow items={ROW_1} direction="left" speed={28} />
        {/* middle row: 6 unique icons, scrolls right — opposite direction from top/bottom */}
        <MarqueeRow items={ROW_2} direction="right" speed={32} />
        {/* bottom row: 6 unique icons, scrolls left — same direction as top */}
        <MarqueeRow items={ROW_3} direction="left" speed={26} />
      </div>
    </section>
  );
};

export default TechStack;