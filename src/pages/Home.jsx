import { useHomeData } from "../hooks/useHomeData";
import Loader from "../components/common/Loader";
import ErrorState from "../components/common/ErrorState";
import Navbar from "../components/Navbar/Navbar";
import Hero from "../components/Hero/Hero";
import TrustedCompanies from "../components/TrustedCompanies/TrustedCompanies";
import About from "../components/About/About";
import Services from "../components/Services/Services";
import Credibility from "../components/Credibility/Credibility";
import TechStack from "../components/TechStack/TechStack";
import Footer from "../components/Footer/Footer";

const Home = () => {
  const { data, status, retry } = useHomeData();

  if (status === "loading") return <Loader />;
  if (status === "error") return <ErrorState onRetry={retry} />;

  return (
    <>
      <Navbar navbar={data.navbar} />
      <Hero hero={data.hero} />
      <TrustedCompanies trustedCompanies={data.trustedCompanies} />
      <About about={data.about} />
      <Services services={data.services} serviceCards={data.serviceCards} />
      <Credibility credibility={data.credibility} />
      <TechStack technologies={data.technologies} />
      <Footer footer={data.footer} />
    </>
  );
};

export default Home;
