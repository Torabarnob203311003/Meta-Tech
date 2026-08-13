const ServiceCard = ({ title, description, id }) => {
  return (
    <div
      id={id}
      className="service-card group relative flex w-full h-auto md:min-h-[640px] flex-col items-start md:items-center justify-center rounded-[15px] overflow-hidden border border-black/10 bg-white p-4 md:p-8 my-2 text-left md:text-center transition-all duration-500 ease-in-out hover:bg-primary hover:justify-between"
      role="button"
      tabIndex={0}
      onKeyDown={(e) => {
        if (e.key === "Enter" || e.key === " ") {
          e.currentTarget.click();
        }
      }}
      onClick={() => {
        // default click behavior: if card has anchor, let it navigate; otherwise no-op
      }}
    >
      <h4
        className="text-black transition-colors duration-500 ease-in-out group-hover:text-accent font-[800] text-[20px] md:text-[32px] leading-[1.1]"
        style={{ fontFamily: "'Bricolage Grotesque', sans-serif" }}
      >
        {title}
      </h4>

      <p className="mt-3 md:mt-0 text-sm md:text-base text-white/60 max-h-none md:max-h-0 overflow-visible md:overflow-hidden opacity-100 md:opacity-0 transition-all duration-500 ease-in-out group-hover:mt-3 group-hover:opacity-100 group-hover:max-h-40">
        {description}
      </p>
    </div>
  );
};

export default ServiceCard;