function AnimatedBackground({ theme = 'purple' }) {
  const gradients = {
    blue: 'from-blue-900 via-indigo-900 to-purple-900',
    pink: 'from-pink-600 via-rose-600 to-red-700',
    purple: 'from-purple-700 via-violet-800 to-indigo-900',
    golden: 'from-amber-600 via-orange-600 to-yellow-700',
    dark: 'from-gray-950 via-slate-950 to-zinc-950',
  };

  const gradientClass = gradients[theme] || gradients.purple;

  return (
    <div className="fixed inset-0 -z-10 overflow-hidden">
      <div
        className={`absolute inset-0 bg-gradient-to-br ${gradientClass}`}
        style={{
          backgroundSize: '400% 400%',
          animation: 'gradientShift 15s ease infinite',
        }}
      />
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,_rgba(255,255,255,0.15)_0%,_transparent_50%)]" />
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_bottom_right,_rgba(255,255,255,0.1)_0%,_transparent_40%)]" />
      <div className="absolute top-1/4 -left-32 w-96 h-96 bg-purple-500/20 rounded-full blur-3xl animate-float" />
      <div className="absolute bottom-1/4 -right-32 w-96 h-96 bg-pink-500/20 rounded-full blur-3xl animate-float-slow" />
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-indigo-500/10 rounded-full blur-3xl" />
    </div>
  );
}

export default AnimatedBackground;
