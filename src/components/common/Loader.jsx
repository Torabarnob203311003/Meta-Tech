// Full-page skeleton loader shown while the home data request is in flight.
const Loader = () => {
  return (
    <div className="min-h-screen w-full bg-white" role="status" aria-label="Loading content">
      <div className="container-max py-6">
        <div className="h-14 w-full rounded-full bg-primary/10 animate-pulse" />
      </div>
      <div className="container-max py-16 space-y-6">
        <div className="h-6 w-40 rounded-full bg-gray-200 animate-pulse" />
        <div className="h-16 w-3/4 rounded-lg bg-gray-200 animate-pulse" />
        <div className="h-16 w-1/2 rounded-lg bg-gray-200 animate-pulse" />
        <div className="h-80 w-full rounded-3xl bg-gray-200 animate-pulse mt-10" />
      </div>
    </div>
  );
};

export default Loader;
