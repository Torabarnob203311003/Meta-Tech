const ServiceCard = ({ title, description, id }) => {
  return (
    <div
      id={id}
      className="service-card group relative flex w-full h-auto flex-col items-start md:items-center justify-center rounded-[15px] border border-black/10 bg-white p-4 md:p-8 my-2 text-left md:text-center transition-colors duration-500 ease-in-out hover:bg-primary hover:justify-between"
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

      <p className="mt-3 text-sm md:text-base text-black/60 opacity-100 md:opacity-0 transition-all duration-500 ease-in-out group-hover:opacity-100">
        {description}
      </p>
    </div>
  );
};

export default ServiceCard;