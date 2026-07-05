function BirthdayStageWrapper({ children, theme = 'purple' }) {
  return (
    <div className="min-h-screen flex items-center justify-center p-4 md:p-8 relative overflow-hidden">
      <div className="w-full max-w-2xl mx-auto">
        <div className="glass-card p-8 md:p-12 text-center page-transition">
          {children}
        </div>
      </div>
    </div>
  );
}

export default BirthdayStageWrapper;
