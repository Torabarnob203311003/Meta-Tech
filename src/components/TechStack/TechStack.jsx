import { motion } from "framer-motion";
import TechnologyCard from "./TechnologyCard";

import ReactLogo from "../../assets/icons/react.png";
import NextLogo from "../../assets/icons/next-js.png";
import TailwindLogo from "../../assets/icons/tailwind.png";
import TypescriptLogo from "../../assets/icons/TypeScript.png";
import AngularLogo from "../../assets/icons/Angular.png";
import VueLogo from "../../assets/icons/vuejs.png";
import GoLogo from "../../assets/icons/go.png";
import PythonLogo from "../../assets/icons/python.png";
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
        className="flex w-max gap-4"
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
    <section className="overflow-hidden bg-white py-16 md:py-20">
      <div className="container-max mb-10 flex flex-col gap-6 md:flex-row md:gap-72">
        {/* Div 1: label */}
        <div className="shrink-0 md:w-32">
          <p
            className="text-[#161616]"
            style={{
              fontFamily: "Manrope",
              fontWeight: 600,
              fontSize: "18px",
              lineHeight: "24px",
              letterSpacing: "-0.9px",
            }}
          >
            {technologies?.label || "Tech Stacks /"}
          </p>
        </div>

        {/* Div 2: heading + description */}
        <div className="md:flex-1">
          <h2
            className="mb-4 text-[#161616]"
            style={{
              fontFamily: "Bricolage Grotesque",
              fontWeight: 800,
              fontSize: "32px",
              lineHeight: "36px",
              letterSpacing: "-1.6px",
            }}
          >
            {technologies?.heading || "Built With Modern Technologies"}
          </h2>
          <p
            className="max-w-2xl text-[#464545]"
            style={{
              fontFamily: "Manrope",
              fontWeight: 200,
              fontSize: "20px",
              lineHeight: "27px",
              letterSpacing: "-0.54px",
            }}
          >
            {technologies?.description ||
              "We use modern, reliable technologies to design, build, and scale high-performance software systems. Our team works with proven tools to deliver secure, scalable, production-ready solutions."}
          </p>
        </div>
      </div>

      <div className="flex flex-col gap-4 mt-16">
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