import { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import AnimatedBackground from '../components/AnimatedBackground';
import FloatingBalloons from '../components/FloatingBalloons';
import FloatingHearts from '../components/FloatingHearts';
import Sparkles from '../components/Sparkles';
import Confetti from '../components/Confetti';
import Fireworks from '../components/Fireworks';
import LoadingSpinner from '../components/LoadingSpinner';
import WelcomeStage from '../components/birthday/WelcomeStage';
import ReadyStage from '../components/birthday/ReadyStage';
import CelebrateStage from '../components/birthday/CelebrateStage';
import GiftStage from '../components/birthday/GiftStage';
import FinalStage from '../components/birthday/FinalStage';
import { getBirthdaySurprise } from '../services/api';

const STAGES = {
  WELCOME: 1,
  READY: 2,
  CELEBRATE: 3,
  GIFT: 4,
  FINAL: 5,
};

function BirthdayPage() {
  const { slug } = useParams();
  const navigate = useNavigate();
  const [surprise, setSurprise] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [stage, setStage] = useState(STAGES.WELCOME);
  const [showConfetti, setShowConfetti] = useState(false);
  const [showFireworks, setShowFireworks] = useState(false);

  useEffect(() => {
    async function fetchSurprise() {
      try {
        const response = await getBirthdaySurprise(slug);
        if (response.success) {
          setSurprise(response.data);
        } else {
          setError('Birthday surprise not found');
        }
      } catch (err) {
        setError('Birthday surprise not found');
      } finally {
        setLoading(false);
      }
    }

    if (slug) {
      fetchSurprise();
    }
  }, [slug]);

  useEffect(() => {
    if (stage === STAGES.FINAL) {
      setShowConfetti(true);
      setShowFireworks(true);
      const timer = setTimeout(() => setShowConfetti(false), 5000);
      return () => clearTimeout(timer);
    }
  }, [stage]);

  if (loading) {
    return (
      <div className="min-h-screen relative">
        <AnimatedBackground theme="purple" />
        <LoadingSpinner message="Preparing your surprise..." />
      </div>
    );
  }

  if (error || !surprise) {
    navigate('/not-found');
    return null;
  }

  const theme = surprise.theme || 'purple';

  const renderStage = () => {
    switch (stage) {
      case STAGES.WELCOME:
        return (
          <WelcomeStage
            birthdayName={surprise.birthday_name}
            onNext={() => setStage(STAGES.READY)}
          />
        );
      case STAGES.READY:
        return (
          <ReadyStage
            birthdayName={surprise.birthday_name}
            onYes={() => setStage(STAGES.CELEBRATE)}
          />
        );
      case STAGES.CELEBRATE:
        return (
          <CelebrateStage
            onYes={() => setStage(STAGES.GIFT)}
          />
        );
      case STAGES.GIFT:
        return (
          <GiftStage
            onOpen={() => setStage(STAGES.FINAL)}
          />
        );
      case STAGES.FINAL:
        return (
          <FinalStage
            birthdayName={surprise.birthday_name}
            senderName={surprise.sender_name}
            message={surprise.message}
            photo={surprise.photo}
          />
        );
      default:
        return null;
    }
  };

  return (
    <div className="min-h-screen relative">
      <AnimatedBackground theme={theme} />
      <FloatingBalloons count={stage >= STAGES.GIFT ? 10 : 5} />
      <FloatingHearts count={stage >= STAGES.READY ? 10 : 5} />
      <Sparkles count={15} />
      <Confetti active={showConfetti} count={60} />
      <Fireworks active={showFireworks} count={8} />

      <div className="relative z-10">
        {renderStage()}
      </div>
    </div>
  );
}

export default BirthdayPage;
