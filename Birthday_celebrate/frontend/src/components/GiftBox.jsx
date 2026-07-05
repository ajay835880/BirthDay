import { useState } from 'react';

function GiftBox({ onOpen, isOpen = false }) {
  const [isAnimating, setIsAnimating] = useState(false);

  const handleOpen = () => {
    if (isOpen || isAnimating) return;
    setIsAnimating(true);
    setTimeout(() => {
      onOpen();
    }, 1000);
  };

  return (
    <div className="flex flex-col items-center gap-8">
      <div
        className={`relative cursor-pointer transition-transform duration-300 hover:scale-105 ${
          isAnimating ? 'animate-gift-open' : ''
        }`}
        onClick={handleOpen}
      >
        <div className={`relative ${!isAnimating ? 'animate-bounce-soft' : ''}`}>
          {/* Gift lid */}
          <div
            className={`w-48 h-12 md:w-56 md:h-14 rounded-t-lg mx-auto relative z-10 transition-all duration-700 ${
              isAnimating ? '-translate-y-16 rotate-[-15deg] opacity-80' : ''
            }`}
            style={{
              background: 'linear-gradient(135deg, #ff6b6b, #ee5a24)',
              boxShadow: '0 4px 15px rgba(238, 90, 36, 0.4)',
            }}
          >
            <div className="absolute inset-x-0 top-1/2 -translate-y-1/2 h-3 bg-yellow-400" />
            <div className="absolute left-1/2 -translate-x-1/2 -top-4 w-8 h-8">
              <div className="absolute inset-0 bg-yellow-400 rounded-full transform rotate-45" />
              <div className="absolute inset-0 bg-yellow-400 rounded-full transform -rotate-45" />
            </div>
          </div>

          {/* Gift box body */}
          <div
            className="w-48 h-40 md:w-56 md:h-48 rounded-b-lg relative"
            style={{
              background: 'linear-gradient(135deg, #ff9ff3, #f368e0)',
              boxShadow: '0 8px 30px rgba(243, 104, 224, 0.4)',
            }}
          >
            <div className="absolute inset-y-0 left-1/2 -translate-x-1/2 w-4 bg-yellow-400" />
            {!isAnimating && (
              <div className="absolute inset-0 flex items-center justify-center">
                <span className="text-4xl animate-pulse">✨</span>
              </div>
            )}
            {isAnimating && (
              <div className="absolute inset-0 flex items-center justify-center animate-zoom-in">
                <span className="text-6xl">🎉</span>
              </div>
            )}
          </div>
        </div>
      </div>

      {!isAnimating && (
        <button onClick={handleOpen} className="btn-primary text-lg animate-pulse-glow">
          🎁 Open Gift
        </button>
      )}
    </div>
  );
}

export default GiftBox;
