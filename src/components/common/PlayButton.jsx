// The single circular play button overlapping the hero image's top-center edge.
const PlayButton = ({ size = "lg", onClick, className = "", ...rest }) => {
  const sizes = {
    lg: "h-20 w-20 md:h-24 md:w-24",
    sm: "h-14 w-14 md:h-16 md:w-16",
  };
  const accentSizes = {
    lg: "h-10 w-10 md:h-12 md:w-12",
    sm: "h-8 w-8 md:h-9 md:w-9",
  };

  return (
    <button
      type="button"
      aria-label="Play MetaTech video"
      onClick={onClick}
      className={`${sizes[size]} rounded-full bg-[#032019] shadow-[0_16px_40px_rgba(0,0,0,0.45)] flex items-center justify-center hover:scale-105 transition-transform ${className}`.trim()}
      {...rest}
    >
      <span
        className={`${accentSizes[size]} rounded-full bg-accent flex items-center justify-center`}
      >
        <svg width="16" height="16" viewBox="0 0 24 24" fill="#032019" aria-hidden="true">
          <path d="M8 5v14l11-7z" />
        </svg>
      </span>
    </button>
  );
};

export default PlayButton;
