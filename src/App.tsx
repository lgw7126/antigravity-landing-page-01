import { useState, useMemo } from 'react';
import { Menu, X, ArrowUpRight } from 'lucide-react';

interface Star {
  id: number;
  x: number;
  y: number;
  size: number;
  delay: number;
  duration: number;
}

interface ShootingStar {
  id: number;
  left: number;
  top: number;
  delay: number;
  duration: number;
}

function App() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [activeLink, setActiveLink] = useState('Home');

  const stars = useMemo(() => {
    return Array.from({ length: 80 }).map((_, i) => ({
      id: i,
      x: Math.random() * 100, // percentage
      y: Math.random() * 100, // percentage
      size: Math.random() * 2 + 0.8, // size in px
      delay: Math.random() * 6, // animation delay in seconds
      duration: Math.random() * 4 + 2, // animation duration in seconds
    }));
  }, []);

  const shootingStars = useMemo(() => {
    return Array.from({ length: 5 }).map((_, i) => ({
      id: i,
      left: Math.random() * 70, // percentage
      top: Math.random() * 50,  // percentage
      delay: Math.random() * 15, // delay up to 15s to spread them out
      duration: Math.random() * 3 + 4, // duration in seconds
    }));
  }, []);

  const navLinks = ['Home', 'Studio', 'About', 'Journal', 'Reach Us'];

  const displayFont = { fontFamily: "'Instrument Serif', serif" };

  return (
    <div className="relative min-h-screen w-full flex flex-col bg-background text-foreground overflow-x-hidden">
      {/* Background Video */}
      <video
        autoPlay
        loop
        muted
        playsInline
        className="absolute inset-0 w-full h-full object-cover z-0 pointer-events-none select-none"
      >
        <source
          src="https://d8j0ntlcm91z4.cloudfront.net/user_38xzZboKViGWJOttwIXH07lWA1P/hf_20260314_131748_f2ca2a28-fed7-44c8-b9a9-bd9acdd5ec31.mp4"
          type="video/mp4"
        />
      </video>

      {/* Twinkling Stars Overlay */}
      <div className="absolute inset-0 pointer-events-none select-none z-[1] overflow-hidden">
        {stars.map((star) => (
          <div
            key={star.id}
            className="absolute bg-white rounded-full animate-twinkle"
            style={{
              left: `${star.x}%`,
              top: `${star.y}%`,
              width: `${star.size}px`,
              height: `${star.size}px`,
              animationDelay: `${star.delay}s`,
              animationDuration: `${star.duration}s`,
              boxShadow: star.size > 2 ? '0 0 6px rgba(255, 255, 255, 0.7)' : 'none',
            }}
          />
        ))}
      </div>

      {/* Shooting Stars Overlay */}
      <div className="absolute inset-0 pointer-events-none select-none z-[1] overflow-hidden">
        {shootingStars.map((star) => (
          <div
            key={star.id}
            className="animate-shooting-star"
            style={{
              left: `${star.left}%`,
              top: `${star.top}%`,
              animationDelay: `${star.delay}s`,
              animationDuration: `${star.duration}s`,
            }}
          />
        ))}
      </div>

      {/* Navigation Bar */}
      <header className="relative z-20 w-full">
        <nav className="relative flex items-center justify-between px-8 py-6 max-w-7xl mx-auto w-full">
          {/* Logo */}
          <a
            href="#"
            style={displayFont}
            className="text-3xl tracking-tight text-foreground font-normal transition-opacity hover:opacity-90 select-none"
          >
            Velorah<sup className="text-xs font-sans align-super ml-0.5">®</sup>
          </a>

          {/* Desktop Nav Links */}
          <div className="hidden md:flex items-center gap-8">
            {navLinks.map((link) => (
              <a
                key={link}
                href={`#${link.toLowerCase().replace(' ', '-')}`}
                onClick={() => setActiveLink(link)}
                className={`text-sm font-medium transition-colors duration-200 hover:text-foreground ${
                  activeLink === link ? 'text-foreground' : 'text-muted-foreground'
                }`}
              >
                {link}
              </a>
            ))}
          </div>

          {/* Action Button & Mobile Menu Toggle */}
          <div className="flex items-center gap-4">
            <button className="liquid-glass rounded-full px-6 py-2.5 text-sm font-medium text-foreground transition-transform duration-300 ease-out hover:scale-[1.03] active:scale-[0.98] cursor-pointer">
              Begin Journey
            </button>

            {/* Mobile Menu Button */}
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="md:hidden p-2 text-foreground/80 hover:text-foreground transition-colors liquid-glass rounded-full cursor-pointer flex items-center justify-center w-10 h-10"
              aria-label="Toggle menu"
            >
              {mobileMenuOpen ? <X size={20} /> : <Menu size={20} />}
            </button>
          </div>
        </nav>

        {/* Mobile Navigation Dropdown */}
        {mobileMenuOpen && (
          <div className="absolute top-full left-0 right-0 mx-4 mt-2 p-6 rounded-2xl liquid-glass border border-white/5 md:hidden z-30 flex flex-col gap-4 animate-fade-rise">
            {navLinks.map((link) => (
              <a
                key={link}
                href={`#${link.toLowerCase().replace(' ', '-')}`}
                onClick={() => {
                  setActiveLink(link);
                  setMobileMenuOpen(false);
                }}
                className={`text-lg py-2 transition-colors border-b border-white/5 last:border-0 ${
                  activeLink === link ? 'text-foreground' : 'text-muted-foreground'
                }`}
              >
                {link}
              </a>
            ))}
          </div>
        )}
      </header>

      {/* Hero Section */}
      <main className="relative z-10 flex flex-col justify-center items-center text-center px-6 pt-32 pb-40 py-[90px] flex-grow w-full max-w-7xl mx-auto select-none">
        <h1
          style={displayFont}
          className="text-5xl sm:text-7xl md:text-8xl font-normal leading-[0.95] tracking-[-2.46px] max-w-7xl animate-fade-rise text-foreground"
        >
          Where <em className="not-italic text-muted-foreground">dreams</em> rise <em className="not-italic text-muted-foreground">through the silence.</em>
        </h1>

        <p className="text-muted-foreground text-base sm:text-lg max-w-2xl mt-8 leading-relaxed animate-fade-rise-delay font-normal">
          We're designing tools for deep thinkers, bold creators, and quiet rebels.
          Amid the chaos, we build digital spaces for sharp focus and inspired work.
        </p>

        <button className="group liquid-glass rounded-full px-14 py-5 text-base font-medium text-foreground mt-12 hover:scale-[1.03] active:scale-[0.98] transition-transform duration-300 ease-out cursor-pointer flex items-center gap-2 animate-fade-rise-delay-2">
          <span>Begin Journey</span>
          <ArrowUpRight size={18} className="opacity-60 group-hover:opacity-100 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-all duration-300" />
        </button>
      </main>
    </div>
  );
}

export default App;
