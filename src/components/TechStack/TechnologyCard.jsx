const TechnologyCard = ({ name, logo, scale = 1 }) => {
  return (
    <div
      className="flex items-center justify-center bg-white transition-colors hover:border-accent-secondary"
      style={{
        width: "250px",
        height: "150px",
        borderRadius: "15px",
        border: "0.5px solid #16161640",
      }}
    >
      <img
        src={logo}
        alt={name}
        style={{
          width: "138px",
          height: "34px",
          objectFit: "contain",
          transform: `scale(${scale})`,
        }}
      />
    </div>
  );
};

export default TechnologyCard;