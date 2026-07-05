import BirthdayStageWrapper from '../BirthdayStageWrapper';
import GiftBox from '../GiftBox';

function GiftStage({ onOpen }) {
  return (
    <BirthdayStageWrapper>
      <div className="space-y-8 animate-fade-in-up">
        <h2 className="font-display text-3xl md:text-4xl font-bold gradient-text text-shadow-lg">
          🎁 Your Special Gift 🎁
        </h2>
        <p className="text-white/90 text-lg md:text-xl">
          Something amazing is waiting for you...
        </p>
        <div className="pt-4">
          <GiftBox onOpen={onOpen} />
        </div>
      </div>
    </BirthdayStageWrapper>
  );
}

export default GiftStage;
