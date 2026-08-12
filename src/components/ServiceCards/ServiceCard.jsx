const ServiceCard = ({ title, description }) => {
  return (
    <div
      className="service-card group relative flex w-full max-w-[457px] h-[450px] flex-col items-center justify-center rounded-[15px] border border-black/10 bg-white p-[30px] mt-8 text-center transition-colors duration-500 ease-in-out hover:bg-primary hover:justify-between"
    >
      <h4
        className="text-black transition-colors duration-500 ease-in-out group-hover:text-accent"
        style={{
          fontFamily: "'Bricolage Grotesque', sans-serif",
          fontWeight: 800,
          fontSize: "32px",
          lineHeight: "36px",
          letterSpacing: "-1.6px",
          textAlign: "center",
        }}
      >
        {title}
      </h4>

      <p className="translate-y-4 text-sm text-black/60 opacity-0 transition-all duration-500 ease-in-out group-hover:translate-y-0 group-hover:text-white/70 group-hover:opacity-100 md:text-base">
        {description}
      </p>
    </div>
  );
};

export default ServiceCard;