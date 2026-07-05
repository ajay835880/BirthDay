import BirthdayStageWrapper from '../BirthdayStageWrapper';
import EscapeNoButton from '../EscapeNoButton';

function CelebrateStage({ onYes }) {
  return (
    <>
      <BirthdayStageWrapper>
        <div className="space-y-8 animate-fade-in-up">
          <h2 className="font-display text-3xl md:text-4xl font-bold gradient-text text-shadow-lg">
            🎉 Birthday Celebration 🎉
          </h2>
          <p className="text-white/90 text-lg md:text-xl leading-relaxed">
            Will you celebrate your birthday with me?
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4 pt-4 relative min-h-[60px]">
            <button onClick={onYes} className="btn-yes relative z-10">
              Yes 🎉
            </button>
          </div>
        </div>
      </BirthdayStageWrapper>

      <EscapeNoButton label="No 😅" enabled={true} />
    </>
  );
}

export default CelebrateStage;
