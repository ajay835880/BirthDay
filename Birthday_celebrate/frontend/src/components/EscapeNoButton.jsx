import useEscapeButton from '../hooks/useEscapeButton';

function EscapeNoButton({ label = 'No 😅', enabled = true }) {
  const { buttonRef, position, isInitialized } = useEscapeButton(enabled);

  if (!enabled) return null;

  return (
    <button
      ref={buttonRef}
      className="btn-no-escape fixed z-50"
      style={{
        left: isInitialized ? `${position.left}px` : '50%',
        top: isInitialized ? `${position.top}px` : '50%',
        transform: isInitialized ? 'none' : 'translate(-50%, -50%)',
      }}
      tabIndex={-1}
      aria-hidden="true"
      onClick={(e) => {
        e.preventDefault();
        e.stopPropagation();
      }}
      onMouseDown={(e) => {
        e.preventDefault();
        e.stopPropagation();
      }}
    >
      {label}
    </button>
  );
}

export default EscapeNoButton;
