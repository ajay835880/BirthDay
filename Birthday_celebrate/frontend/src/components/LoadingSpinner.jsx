function LoadingSpinner({ message = 'Loading...' }) {
  return (
    <div className="flex flex-col items-center justify-center min-h-screen gap-4">
      <div className="relative w-16 h-16">
        <div className="absolute inset-0 rounded-full border-4 border-white/20" />
        <div className="absolute inset-0 rounded-full border-4 border-transparent border-t-white animate-spin" />
      </div>
      <p className="text-white/80 text-lg animate-pulse">{message}</p>
    </div>
  );
}

export default LoadingSpinner;
