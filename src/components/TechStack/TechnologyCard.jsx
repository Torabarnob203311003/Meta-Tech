const TechnologyCard = ({ name, logo, scale = 1 }) => {
  return (
    <div
      className="flex items-center justify-center bg-white transition-colors hover:border-accent-secondary rounded-[12px] sm:rounded-[13px] md:rounded-[15px] border border-[#16161640] p-2 sm:p-3 md:p-3 lg:p-4 w-[150px] h-[85px] sm:w-[190px] sm:h-[100px] md:w-[220px] md:h-[130px] lg:w-[240px] lg:h-[145px] xl:w-[250px] xl:h-[150px]"
    >
      <img
        src={logo}
        alt={name}
        className="object-contain w-[80px] h-[20px] sm:w-[105px] sm:h-[26px] md:w-[125px] md:h-[31px] lg:w-[132px] lg:h-[33px] xl:w-[138px] xl:h-[34px]"
        style={{
          transform: `scale(${scale})`,
        }}
      />
    </div>
  );
};

export default TechnologyCard;