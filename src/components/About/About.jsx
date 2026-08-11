const About = ({ about }) => {
  if (!about) return null;

  return (
    <section className="bg-white py-16 md:py-24">
      <div className="container-max flex flex-col md:flex-row gap-6 md:gap-16">
        <p className="text-black/50 text-sm font-semibold tracking-wide md:w-1/4">
          {about.label}
        </p>
        <div className="md:w-3/4">
          <h2 className="text-2xl md:text-4xl font-semibold leading-snug mb-4">
            {about.heading}
          </h2>
          <p className="text-black/60 text-base md:text-lg max-w-2xl">
            {about.body}
          </p>
        </div>
      </div>
    </section>
  );
};

export default About;
