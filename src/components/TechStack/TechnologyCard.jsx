const TechnologyCard = ({ name, logo, scale = 1 }) => {
  return (
    <div
      className="flex items-center justify-center bg-white transition-colors hover:border-accent-secondary rounded-[15px] border border-[#16161640] p-3 w-full md:w-[250px] h-[110px] md:h-[150px]"
    >
      <img
        src={logo}
        alt={name}
        className="object-contain"
        style={{
          width: "138px",
          height: "34px",
          transform: `scale(${scale})`,
        }}
      />
    </div>
  );
};

export default TechnologyCard;