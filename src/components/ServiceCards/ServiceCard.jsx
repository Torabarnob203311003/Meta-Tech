const ServiceCard = ({ title, description }) => {
  return (
    <div
      className="group relative flex w-full max-w-[457px] h-[450px] flex-col items-center justify-center gap-[10px] rounded-[15px] border border-black/10 bg-white p-[30px] mt-8 text-center transition-colors duration-500 ease-in-out hover:bg-primary"
    >
      <h4 className="mb-3 text-lg font-semibold text-black transition-colors duration-500 ease-in-out group-hover:text-accent md:text-xl">
        {title}
      </h4>
      <p className="translate-y-4 text-sm text-black/60 opacity-0 transition-all duration-500 ease-in-out group-hover:translate-y-0 group-hover:text-white/70 group-hover:opacity-100 md:text-base">
        {description}
      </p>
    </div>
  );
};

export default ServiceCard;