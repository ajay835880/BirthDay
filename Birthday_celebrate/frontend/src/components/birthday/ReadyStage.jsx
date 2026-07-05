import { useState } from 'react';
import BirthdayStageWrapper from '../BirthdayStageWrapper';
import Modal from '../Modal';

function ReadyStage({ birthdayName, onYes }) {
  const [showModal, setShowModal] = useState(false);

  const handleNotYet = () => {
    setShowModal(true);
  };

  return (
    <>
      <BirthdayStageWrapper>
        <div className="space-y-8 animate-fade-in-up">
          <h2 className="font-display text-3xl md:text-4xl font-bold gradient-text text-shadow-lg">
            Hey {birthdayName} ❤️
          </h2>
          <p className="text-white/90 text-lg md:text-xl leading-relaxed">
            Are you ready to see your birthday surprise?
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4 pt-4">
            <button onClick={onYes} className="btn-yes">
              Yes 😍
            </button>
            <button onClick={handleNotYet} className="btn-secondary">
              Not Yet 😅
            </button>
          </div>
        </div>
      </BirthdayStageWrapper>

      <Modal
        isOpen={showModal}
        onClose={() => setShowModal(false)}
        message="No excuses 😂 Today is your Birthday."
        emoji="🎂"
      />
    </>
  );
}

export default ReadyStage;
