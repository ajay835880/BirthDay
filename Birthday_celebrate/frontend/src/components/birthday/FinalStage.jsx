import { useEffect, useState } from 'react';
import BirthdayStageWrapper from '../BirthdayStageWrapper';
import { getPhotoUrl } from '../../services/api';

function FinalStage({ birthdayName, senderName, message, photo }) {
  const [showContent, setShowContent] = useState(false);
  const photoUrl = getPhotoUrl(photo);

  useEffect(() => {
    const timer = setTimeout(() => setShowContent(true), 300);
    return () => clearTimeout(timer);
  }, []);

  const defaultMessage = `Dear ${birthdayName},

On your special day,
I wish you endless happiness,
good health,
success,
peace,
love,
and beautiful memories.

May every dream come true.

Thank you for being an amazing friend.

Happy Birthday once again.`;

  const displayMessage = message || defaultMessage;

  return (
    <BirthdayStageWrapper>
      <div className={`space-y-6 transition-all duration-1000 ${showContent ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}>
        <div className="text-5xl md:text-6xl animate-bounce-soft">🎂</div>
        <h1 className="font-display text-3xl md:text-5xl font-bold gradient-text text-shadow-lg">
          Happy Birthday {birthdayName} ❤️
        </h1>

        {photoUrl && (
          <div className="mx-auto w-40 h-40 md:w-48 md:h-48 rounded-full overflow-hidden border-4 border-white/30 shadow-2xl animate-zoom-in">
            <img
              src={photoUrl}
              alt={birthdayName}
              className="w-full h-full object-cover"
            />
          </div>
        )}

        <div className="text-white/90 text-base md:text-lg leading-relaxed whitespace-pre-line max-w-lg mx-auto text-left bg-white/5 rounded-2xl p-6 backdrop-blur-sm">
          {displayMessage}
        </div>

        <div className="pt-4 space-y-2">
          <p className="text-white/70 text-lg">❤️ From</p>
          <p className="font-display text-2xl md:text-3xl font-bold gradient-text">
            {senderName}
          </p>
        </div>
      </div>
    </BirthdayStageWrapper>
  );
}

export default FinalStage;
