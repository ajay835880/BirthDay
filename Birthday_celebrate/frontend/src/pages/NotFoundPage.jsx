import { Link } from 'react-router-dom';
import AnimatedBackground from '../components/AnimatedBackground';

function NotFoundPage() {
  return (
    <div className="min-h-screen relative">
      <AnimatedBackground theme="dark" />
      <div className="relative z-10 min-h-screen flex items-center justify-center p-6">
        <div className="glass-card p-8 md:p-12 max-w-lg w-full text-center animate-fade-in-up">
          <div className="text-8xl mb-6">🎈</div>
          <h1 className="font-display text-5xl md:text-6xl font-bold gradient-text mb-4">
            404
          </h1>
          <p className="text-white/80 text-lg mb-8">
            Oops! This birthday surprise doesn't exist or has expired.
          </p>
          <Link to="/" className="btn-primary">
            🏠 Go Home
          </Link>
        </div>
      </div>
    </div>
  );
}

export default NotFoundPage;
