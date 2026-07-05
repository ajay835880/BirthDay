import BirthdayStageWrapper from '../BirthdayStageWrapper';

function WelcomeStage({ birthdayName, onNext }) {
  return (
    <BirthdayStageWrapper>
      <div className="space-y-6 animate-fade-in-up">
        <div className="text-6xl md:text-7xl mb-2 animate-bounce-soft">🎂</div>
        <h1 className="font-display text-3xl md:text-5xl font-bold gradient-text text-shadow-lg">
          Happy Birthday {birthdayName}
        </h1>
        <div className="space-y-4 text-white/90 text-lg md:text-xl leading-relaxed max-w-lg mx-auto">
          <p className="animate-fade-in-up" style={{ animationDelay: '0.3s' }}>
            Today is your special day.
          </p>
          <p className="animate-fade-in-up" style={{ animationDelay: '0.6s' }}>
            I have prepared something special just for you.
          </p>
          <p className="animate-fade-in-up" style={{ animationDelay: '0.9s' }}>
            I hope this surprise makes you smile.
          </p>
        </div>
        <div className="pt-6 animate-fade-in-up" style={{ animationDelay: '1.2s' }}>
          <button onClick={onNext} className="btn-primary text-lg">
            🎁 Open Your Surprise
          </button>
        </div>
      </div>
    </BirthdayStageWrapper>
  );
}

export default WelcomeStage;
