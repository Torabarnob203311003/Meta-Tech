import { useEffect } from "react";

const About = ({ about }) => {
  // Load Google Fonts once
  useEffect(() => {
    const link = document.createElement("link");
    link.href =
      "https://fonts.googleapis.com/css2?family=Bricolage+Grotesque:wght@400;800&family=Manrope:wght@600&display=swap";
    link.rel = "stylesheet";
    document.head.appendChild(link);
  }, []);

  if (!about) return null;

  return (
    <section className="bg-white py-10 md:py-16">
      <div className="container-max flex flex-col md:flex-row gap-4 md:gap-64">
        <p
          data-reveal="left"
          className="shrink-0 text-[#161616] md:w-32"
          style={{
            fontFamily: "Manrope",
            fontSize: "20px",
            lineHeight: "30px",
            letterSpacing: "-0.9px",
          }}
        >
          {about.label}
        </p>
        <p data-reveal="right" style={{ transitionDelay: "100ms" }} className="about-title max-w-2xl text-[#000000]">
          <span
            style={{
              fontFamily: "Bricolage Grotesque",
              fontWeight: 800,
              fontSize: "32px",
              lineHeight: "39px",
              letterSpacing: "-0.96px",
            }}
          >
            {about.headingIntro}{" "}
          </span>
          <span
            style={{
              fontFamily: "Bricolage Grotesque",
              fontWeight: 400,
              fontSize: "32px",
              lineHeight: "39px",
              letterSpacing: "-0.96px",
            }}
          >
            {about.headingRest}
          </span>
        </p>
      </div>
    </section>
  );
};

export default About;