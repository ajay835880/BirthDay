import { useMemo } from 'react';

function Fireworks({ active = true, count = 6 }) {
  const fireworks = useMemo(() => {
    return Array.from({ length: count }, (_, i) => ({
      id: i,
      left: `${15 + Math.random() * 70}%`,
      top: `${15 + Math.random() * 50}%`,
      delay: `${i * 0.8 + Math.random() * 0.5}s`,
      color: ['#ff6b6b', '#feca57', '#48dbfb', '#ff9ff3', '#54a0ff', '#5f27cd'][
        Math.floor(Math.random() * 6)
      ],
    }));
  }, [count]);

  if (!active) return null;

  return (
    <div className="fixed inset-0 pointer-events-none overflow-hidden z-40">
      {fireworks.map((fw) => (
        <div
          key={fw.id}
          className="absolute"
          style={{ left: fw.left, top: fw.top }}
        >
          {Array.from({ length: 12 }, (_, i) => (
            <div
              key={i}
              className="absolute w-2 h-2 rounded-full animate-firework"
              style={{
                backgroundColor: fw.color,
                animationDelay: fw.delay,
                transform: `rotate(${i * 30}deg) translateY(-40px)`,
                boxShadow: `0 0 10px ${fw.color}`,
              }}
            />
          ))}
        </div>
      ))}
    </div>
  );
}

export default Fireworks;
