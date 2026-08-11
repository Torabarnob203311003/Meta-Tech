import TechnologyCard from "./TechnologyCard";

const TechStack = ({ technologies }) => {
  if (!technologies) return null;

  return (
    <section className="bg-white py-16 md:py-24">
      <div className="container-max">
        <p className="text-black/50 text-sm font-semibold tracking-wide mb-3">
          {technologies.label}
        </p>
        <h2 className="text-2xl md:text-4xl font-semibold mb-4">
          {technologies.heading}
        </h2>
        <p className="text-black/60 text-base md:text-lg mb-10 max-w-2xl">
          {technologies.description}
        </p>

        <div className="grid grid-cols-2 md:grid-cols-6 gap-4">
          {technologies.stack.map((tech) => (
            <TechnologyCard key={tech} name={tech} />
          ))}
        </div>
      </div>
    </section>
  );
};

export default TechStack;
