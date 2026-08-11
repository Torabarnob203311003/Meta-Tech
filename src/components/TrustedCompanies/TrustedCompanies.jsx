import amazonLogo from "../../assets/images/amazon-web.png";
import alteryxLogo from "../../assets/images/AYX_BIG.png";
import databricksLogo from "../../assets/images/databricks-logo-white.png";
import googleCloudLogo from "../../assets/images/Google-Cloud-Logo.png";
import uipathLogo from "../../assets/images/UiPath.png.png";

const logos = [
  { src: amazonLogo, alt: "Amazon Web Services" },
  { src: alteryxLogo, alt: "Alteryx" },
  { src: databricksLogo, alt: "Databricks" },
  { src: googleCloudLogo, alt: "Google Cloud" },
  { src: uipathLogo, alt: "UiPath" },{ src: uipathLogo, alt: "UiPath" },
  { src: uipathLogo, alt: "UiPath" },
  { src: uipathLogo, alt: "UiPath" },
];

const TrustedCompanies = ({ trustedCompanies }) => {
  const heading = trustedCompanies?.heading;

  return (
    <section className="bg-[#032019] text-white pb-16 md:pb-20">
      <div className="container-max flex flex-col md:flex-row md:items-center gap-8 md:gap-16">
        <p className="text-white/70 text-lg md:text-xl max-w-xs whitespace-pre-line">
          {heading}
        </p>
        <div className="flex-1 border border-white/15 rounded-xl overflow-hidden">
          <div className="grid grid-cols-2 md:grid-cols-4 divide-x divide-y divide-white/15">
            {logos.map((logo) => (
              <div
                key={logo.alt}
                className="py-8 px-6 flex items-center justify-center min-h-[110px] md:min-h-[130px]"
              >
                <img
                  src={logo.src}
                  alt={logo.alt}
                  className="max-h-9 md:max-h-11 w-auto object-contain"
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