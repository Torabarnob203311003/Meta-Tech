// Circular play button overlapping the hero image.
const PlayButton = ({ size = "lg" }) => {
  const sizes = {
    lg: "w-24 h-24 md:w-28 md:h-28",
    sm: "w-16 h-16"
  };

  return (
    <button
      type="button"
      aria-label="Play showreel video"
      className={`${sizes[size]} rounded-full bg-primary/90 border-4 border-white/20 shadow-xl flex items-center justify-center hover:scale-105 transition-transform`}
    >
      <span className="w-12 h-12 md:w-14 md:h-14 rounded-full bg-accent flex items-center justify-center">
        <svg width="18" height="18" viewBox="0 0 24 24" fill="#002B22">
          <path d="M8 5v14l11-7z" />
        </svg>
      </span>
    </button>
  );
};

export default PlayButton;
