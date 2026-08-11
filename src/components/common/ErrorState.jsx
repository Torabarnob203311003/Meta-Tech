// Friendly error state with retry, shown when the API request fails.
const ErrorState = ({ onRetry }) => {
  return (
    <div className="min-h-screen w-full flex flex-col items-center justify-center bg-white px-6 text-center">
      <p className="text-lg md:text-xl text-black/80 mb-6">
        Unable to load content. Please try again.
      </p>
      <button
        type="button"
        onClick={onRetry}
        className="bg-accent text-primary font-semibold px-6 py-3 rounded-full hover:opacity-90"
      >
        Retry
      </button>
    </div>
  );
};

export default ErrorState;
