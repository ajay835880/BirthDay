function Modal({ isOpen, onClose, message, emoji = '😂' }) {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center p-4">
      <div
        className="absolute inset-0 bg-black/50 backdrop-blur-sm animate-fade-in"
        onClick={onClose}
      />
      <div className="relative glass-card p-8 md:p-10 max-w-md w-full text-center animate-zoom-in">
        <div className="text-6xl mb-4 animate-bounce-soft">{emoji}</div>
        <p className="text-white text-xl md:text-2xl font-semibold text-shadow leading-relaxed">
          {message}
        </p>
        <button
          onClick={onClose}
          className="mt-6 btn-primary text-base px-6 py-3"
        >
          Okay 😄
        </button>
      </div>
    </div>
  );
}

export default Modal;
