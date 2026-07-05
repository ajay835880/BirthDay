import { useMemo } from 'react';
import { BALLOON_EMOJIS } from '../utils/constants';

function FloatingBalloons({ count = 8 }) {
  const balloons = useMemo(() => {
    return Array.from({ length: count }, (_, i) => ({
      id: i,
      emoji: BALLOON_EMOJIS[i % BALLOON_EMOJIS.length],
      left: `${5 + Math.random() * 90}%`,
      delay: `${Math.random() * 5}s`,
      duration: `${6 + Math.random() * 4}s`,
      size: `${1.5 + Math.random() * 1.5}rem`,
    }));
  }, [count]);

  return (
    <div className="fixed inset-0 pointer-events-none overflow-hidden -z-5">
      {balloons.map((balloon) => (
        <span
          key={balloon.id}
          className="absolute animate-balloon-float opacity-60"
          style={{
            left: balloon.left,
            bottom: '-50px',
            fontSize: balloon.size,
            animationDelay: balloon.delay,
            animationDuration: balloon.duration,
          }}
        >
          {balloon.emoji}
        </span>
      ))}
    </div>
  );
}

export default FloatingBalloons;
