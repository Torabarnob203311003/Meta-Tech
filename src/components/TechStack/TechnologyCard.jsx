const TechnologyCard = ({ name }) => {
  return (
    <div className="flex items-center justify-center gap-2 bg-white border border-black/10 rounded-2xl h-20 md:h-24 px-3 hover:border-accent-secondary transition-colors">
      <span className="text-sm md:text-base font-medium text-black/80 text-center">
        {name}
      </span>
    </div>
  );
};

export default TechnologyCard;
