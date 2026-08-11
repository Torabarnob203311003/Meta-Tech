const ServiceCard = ({ title, description, highlight = false }) => {
  return (
    <div
      className={`rounded-3xl p-8 h-full transition-transform hover:-translate-y-1 ${
        highlight
          ? "bg-primary text-white"
          : "bg-white text-black shadow-sm"
      }`}
    >
      <h4 className="text-lg md:text-xl font-semibold mb-3">{title}</h4>
      <p className={`text-sm md:text-base ${highlight ? "text-white/70" : "text-black/60"}`}>
        {description}
      </p>
    </div>
  );
};

export default ServiceCard;
