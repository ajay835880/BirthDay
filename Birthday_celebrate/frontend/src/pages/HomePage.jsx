import { Link } from 'react-router-dom';
import AnimatedBackground from '../components/AnimatedBackground';
import FloatingBalloons from '../components/FloatingBalloons';
import Sparkles from '../components/Sparkles';
import FloatingHearts from '../components/FloatingHearts';

function HomePage() {
  return (
    <div className="min-h-screen relative overflow-hidden">
      <AnimatedBackground theme="purple" />
      <FloatingBalloons count={6} />
      <Sparkles count={15} />
      <FloatingHearts count={8} />

      {/* Hero Section */}
      <div className="relative z-10 min-h-screen flex flex-col">
        {/* Navigation */}
        <nav className="p-6 md:p-8">
          <div className="max-w-7xl mx-auto flex items-center justify-between">
            <div className="flex items-center gap-2">
              <span className="text-3xl">🎂</span>
              <span className="font-display text-xl md:text-2xl font-bold text-white text-shadow">
                Birthday Surprise
              </span>
            </div>
          </div>
        </nav>

        {/* Hero Content */}
        <div className="flex-1 flex items-center justify-center px-6 pb-20">
          <div className="max-w-4xl mx-auto text-center">
            <div className="animate-fade-in-up">
              <span className="inline-block px-4 py-2 rounded-full glass text-white/90 text-sm font-medium mb-6">
                ✨ Create Magical Moments ✨
              </span>
            </div>

            <h1
              className="font-display text-4xl sm:text-5xl md:text-7xl font-bold text-white text-shadow-lg mb-6 animate-fade-in-up leading-tight"
              style={{ animationDelay: '0.2s' }}
            >
              Surprise Someone
              <br />
              <span className="gradient-text">Special Today</span>
            </h1>

            <p
              className="text-lg md:text-xl text-white/80 max-w-2xl mx-auto mb-10 leading-relaxed animate-fade-in-up"
              style={{ animationDelay: '0.4s' }}
            >
              Create a beautiful, interactive birthday experience that will make
              your loved ones smile. Send a magical surprise they'll never forget.
            </p>

            <div
              className="animate-fade-in-up"
              style={{ animationDelay: '0.6s' }}
            >
              <Link to="/create" className="btn-primary text-lg md:text-xl px-10 py-5">
                🎁 Create Birthday Surprise
              </Link>
            </div>

            {/* Feature Cards */}
            <div
              className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-20 animate-fade-in-up"
              style={{ animationDelay: '0.8s' }}
            >
              {[
                { icon: '💌', title: 'Email Delivery', desc: 'Automatic email with a beautiful link' },
                { icon: '🎨', title: 'Custom Themes', desc: 'Choose from stunning color themes' },
                { icon: '✨', title: 'Magical Experience', desc: 'Interactive animations and surprises' },
              ].map((feature) => (
                <div
                  key={feature.title}
                  className="glass-card p-6 text-center hover:scale-105 transition-transform duration-300"
                >
                  <div className="text-4xl mb-3">{feature.icon}</div>
                  <h3 className="text-white font-semibold text-lg mb-2">{feature.title}</h3>
                  <p className="text-white/70 text-sm">{feature.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Footer */}
        <footer className="p-6 text-center text-white/50 text-sm">
          Made with ❤️ by Ajay
        </footer>
      </div>
    </div>
  );
}

export default HomePage;
