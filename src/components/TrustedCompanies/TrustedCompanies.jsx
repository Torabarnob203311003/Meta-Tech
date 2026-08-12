import databricksLogo from "../../assets/images/databricks.png";
import googleCloudLogo from "../../assets/images/Google-Cloud-Logo.png";
import uipathLogo from "../../assets/images/UiPath.png.png";
import alteryxLogo from "../../assets/images/AYX_BIG.png";
import figmaLogo from "../../assets/images/figma.png";
import awsLogo from "../../assets/images/amazon-web.png";

const logos = [
  { src: databricksLogo, alt: "Databricks" },
  { src: googleCloudLogo, alt: "Google Cloud" },
  { src: uipathLogo, alt: "UiPath" },
  { src: alteryxLogo, alt: "Alteryx" },
  { src: alteryxLogo, alt: "Alteryx" },
  { src: figmaLogo, alt: "Figma" },
  { src: awsLogo, alt: "Amazon Web Services" },
  { src: googleCloudLogo, alt: "Google Cloud" },
];

const TrustedCompanies = ({ trustedCompanies }) => {
  const headingParts = trustedCompanies?.headingParts;

  return (
    <section className="bg-[#032019] text-white py-16 md:py-12">
      <div className="container-max flex flex-col md:flex-row md:items-start gap-8 md:gap-96">
        <p
          className="shrink-0 md:w-62"
          style={{
            fontFamily: "Manrope",
            fontWeight: 600,
            fontSize: "22px",
            lineHeight: "22px",
            letterSpacing: "-0.10px",
          }}
        >
          {headingParts?.map((part, i) => (
            <span key={i}>
              <span className={part.color === "accent" ? "text-accent" : "text-white"}>
                {part.text}
              </span>
              {part.break && <br />}
            </span>
          ))}
        </p>

        <div className="flex-1 border border-white/15 rounded-xl overflow-hidden">
          <div className="grid grid-cols-2 md:grid-cols-4 divide-x divide-y divide-white/15">
            {logos.map((logo, i) => (
              <div
                key={`${logo.alt}-${i}`}
                className="flex items-center justify-center min-h-[110px] px-6 py-8 md:min-h-[120px]"
              >
                <img
                  src={logo.src}
                  alt={logo.alt}
                  className="max-h-11 w-auto object-contain md:max-h-11"
                />
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default TrustedCompanies;