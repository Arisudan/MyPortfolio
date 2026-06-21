import React, { useState, useEffect } from 'react';
import { usePortfolio } from '../context/PortfolioContext';

// Custom Typewriter component with specific definitive intervals
function Typewriter({ words }) {
  const [currentWordIndex, setCurrentWordIndex] = useState(0);
  const [currentText, setCurrentText] = useState('');
  const [isDeleting, setIsDeleting] = useState(false);

  useEffect(() => {
    let timer;
    const fullWord = words[currentWordIndex];
    
    const nextAction = () => {
      if (!isDeleting) {
        if (currentText !== fullWord) {
          setCurrentText(fullWord.substring(0, currentText.length + 1));
        } else {
          // Pause at full word
          timer = setTimeout(() => {
            setIsDeleting(true);
          }, 2200);
          return;
        }
      } else {
        if (currentText !== '') {
          setCurrentText(fullWord.substring(0, currentText.length - 1));
        } else {
          setIsDeleting(false);
          setCurrentWordIndex((prev) => (prev + 1) % words.length);
          return;
        }
      }

      // Random speed: 45-90ms typing, 30-50ms deleting
      const speed = isDeleting
        ? Math.floor(Math.random() * 21) + 30
        : Math.floor(Math.random() * 46) + 45;

      timer = setTimeout(nextAction, speed);
    };

    const initialDelay = isDeleting ? 40 : 80;
    timer = setTimeout(nextAction, initialDelay);

    return () => clearTimeout(timer);
  }, [currentText, isDeleting, currentWordIndex, words]);

  return (
    <span className="font-mono text-accent text-lg md:text-2xl font-semibold tracking-wide flex items-center">
      {currentText || '\u00A0'}
      <span className="animate-blink font-light ml-0.5 text-accent">|</span>
    </span>
  );
}

export default function Hero() {
  const { portfolioContent } = usePortfolio();
  const { personalInfo } = portfolioContent;
  const [animate, setAnimate] = useState(false);

  useEffect(() => {
    setAnimate(true);
  }, []);

  const handleExplore = (e) => {
    e.preventDefault();
    const target = document.querySelector('#projects');
    if (target) {
      const offset = 80;
      const bodyRect = document.body.getBoundingClientRect().top;
      const elementRect = target.getBoundingClientRect().top;
      const elementPosition = elementRect - bodyRect;
      const offsetPosition = elementPosition - offset;

      window.scrollTo({
        top: offsetPosition,
        behavior: 'smooth'
      });
    }
  };

  return (
    <section 
      className="relative min-h-screen w-full flex items-center justify-center bg-[#0A0A0A] overflow-hidden pt-28 pb-16"
      style={{
        background: 'radial-gradient(ellipse 600px 500px at 68% 38%, rgba(124,58,237,0.06) 0%, transparent 70%)'
      }}
    >
      <style>{`
        @keyframes blink {
          0%, 100% { opacity: 1; }
          50% { opacity: 0; }
        }
        .animate-blink {
          animation: blink 1s step-start infinite;
        }
      `}</style>

      {/* Hero content layout - 60/40 Asymmetrical */}
      <div className="max-w-[1200px] w-full mx-auto px-4 md:px-8 grid grid-cols-1 md:grid-cols-12 gap-12 items-center z-10 relative">
        
        {/* Left Column: Text Content */}
        <div 
          className={`md:col-span-7 flex flex-col items-start text-left order-2 md:order-1 transition-all duration-500 ease-out transform ${
            animate ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'
          }`}
        >
          {/* Eyebrow Label */}
          <span className="font-mono text-accent-2 text-xs font-semibold tracking-widest uppercase">
            // EMBEDDED ENGINEER & AI ENTHUSIAST
          </span>

          {/* Mixed case Hero Headline */}
          <h1 className="font-display text-[3rem] md:text-[clamp(3.5rem,7vw,5.5rem)] font-bold tracking-tight text-text mt-4 mb-2 leading-[1.05]">
            Arisudan TH
          </h1>

          {/* Subtitle */}
          <p className="font-body font-light text-text-muted text-lg md:text-xl leading-relaxed mb-4">
            Embedded Engineer. AI Enthusiast.
          </p>

          {/* Typewriter Row */}
          <div className="h-8 md:h-10 mb-5">
            <Typewriter words={personalInfo.roles} />
          </div>

          {/* Shortened Bio Paragraph */}
          <p className="text-text-muted text-sm md:text-base leading-[1.8] max-w-[520px] mb-8 font-body">
            <span className="text-[#6B7280]">1+ years building real-time firmware using FreeRTOS, STM32, and ESP32. </span>
            <span className="text-[#F1F5F9]">I bridge hardware and software to deliver efficient, reliable embedded solutions — with a growing edge in AI-assisted engineering and prompt automation workflows.</span>
          </p>

          {/* CTA Button Row (Full-width stacked on mobile) */}
          <div className="flex flex-col sm:flex-row gap-4 mb-12 w-full sm:w-auto">
            {/* Primary CTA (Flat violet background) */}
            <a
              href="#projects"
              onClick={handleExplore}
              className="flex items-center justify-center gap-2 bg-accent hover:bg-[#6D28D9] text-text px-6 py-3 rounded-lg text-sm md:text-base font-semibold transition-colors duration-200 select-none cursor-pointer"
            >
              Explore My Work ↓
            </a>
            
            {/* Secondary CTA (Violet outline border) */}
            <a
              href={personalInfo.resumeUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center justify-center gap-2 border-[1.5px] border-accent text-accent hover:bg-accent hover:text-text px-6 py-3 rounded-lg text-sm md:text-base font-semibold transition-colors duration-200 select-none cursor-pointer bg-transparent"
            >
              Download Resume
            </a>
          </div>

          {/* Static Statistics */}
          <div className="flex items-center gap-6 md:gap-8 pt-6 border-t border-[#1F1F1F] w-full max-w-[500px]">
            {personalInfo.stats.map((stat, idx) => (
              <React.Fragment key={idx}>
                <div className="flex flex-col">
                  <span className="font-display text-2xl font-bold text-text">
                    {stat.value}
                  </span>
                  <span className="font-mono text-[10px] text-text-muted mt-1 uppercase tracking-wider">
                    {stat.label}
                  </span>
                </div>
                {idx < personalInfo.stats.length - 1 && (
                  <div className="h-8 w-[1px] bg-[#1F1F1F]" />
                )}
              </React.Fragment>
            ))}
          </div>
        </div>

        {/* Right Column: Profile Image */}
        <div 
          className={`md:col-span-5 flex justify-center md:justify-end order-1 md:order-2 transition-all duration-500 ease-out transform lg:translate-x-10 ${
            animate ? 'opacity-100 translate-x-0' : 'opacity-0 translate-x-4'
          }`}
        >
          {/* Profile Image (Circular crop, float, subtle border) */}
          <div 
            className="relative w-[200px] h-[200px] md:w-[260px] md:h-[260px] lg:w-[320px] lg:h-[320px] rounded-full overflow-hidden bg-surface flex items-center justify-center select-none animate-float"
            style={{ 
              border: '3px solid rgba(241,245,249,0.12)' 
            }}
          >
            <img
              src={personalInfo.profileImg}
              alt="Arisudan TH"
              className="w-full h-full object-cover"
              onError={(e) => {
                e.target.onerror = null;
                e.target.src = "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&q=80&w=320&h=320";
              }}
            />
          </div>
        </div>

      </div>
    </section>
  );
}
