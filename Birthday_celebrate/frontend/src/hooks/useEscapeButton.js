import { useEffect, useRef, useCallback, useState } from 'react';
import { ESCAPE_DISTANCE } from '../utils/constants';

/**
 * Hook for the impossible-to-click "No" button
 * Uses mousemove to continuously calculate distance and escape
 */
export function useEscapeButton(enabled = true) {
  const buttonRef = useRef(null);
  const [position, setPosition] = useState({ left: 0, top: 0 });
  const [isInitialized, setIsInitialized] = useState(false);

  const getRandomPosition = useCallback(() => {
    const button = buttonRef.current;
    if (!button) return { left: 100, top: 100 };

    const rect = button.getBoundingClientRect();
    const btnWidth = rect.width || 160;
    const btnHeight = rect.height || 56;
    const padding = 20;

    const maxLeft = window.innerWidth - btnWidth - padding;
    const maxTop = window.innerHeight - btnHeight - padding;

    const left = padding + Math.random() * Math.max(maxLeft - padding, 100);
    const top = padding + Math.random() * Math.max(maxTop - padding, 100);

    return {
      left: Math.min(Math.max(left, padding), maxLeft),
      top: Math.min(Math.max(top, padding), maxTop),
    };
  }, []);

  const moveButtonAway = useCallback(() => {
    const newPos = getRandomPosition();
    setPosition(newPos);
  }, [getRandomPosition]);

  const handleMouseMove = useCallback(
    (e) => {
      if (!enabled || !buttonRef.current) return;

      const button = buttonRef.current;
      const rect = button.getBoundingClientRect();

      const buttonCenterX = rect.left + rect.width / 2;
      const buttonCenterY = rect.top + rect.height / 2;

      const distance = Math.sqrt(
        Math.pow(e.clientX - buttonCenterX, 2) +
        Math.pow(e.clientY - buttonCenterY, 2)
      );

      if (distance < ESCAPE_DISTANCE) {
        moveButtonAway();
      }
    },
    [enabled, moveButtonAway]
  );

  useEffect(() => {
    if (!enabled) return;

    const initialPos = getRandomPosition();
    setPosition(initialPos);
    setIsInitialized(true);

    window.addEventListener('mousemove', handleMouseMove);

    const handleResize = () => {
      moveButtonAway();
    };
    window.addEventListener('resize', handleResize);

    return () => {
      window.removeEventListener('mousemove', handleMouseMove);
      window.removeEventListener('resize', handleResize);
    };
  }, [enabled, handleMouseMove, getRandomPosition, moveButtonAway]);

  return {
    buttonRef,
    position,
    isInitialized,
    moveButtonAway,
  };
}

export default useEscapeButton;
