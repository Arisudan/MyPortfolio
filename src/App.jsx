import React, { useState, useEffect } from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import About from './components/About';
import Education from './components/Education';
import TechnicalSkills from './components/TechnicalSkills';
import Projects from './components/Projects';
import Writing from './components/Writing';
import WorkExperience from './components/WorkExperience';
import SoftSkills from './components/SoftSkills';
import Achievements from './components/Achievements';
import Contact from './components/Contact';
import Footer from './components/Footer';

function App() {
  const [mounted, setMounted] = useState(false);
  const [showScrollTop, setShowScrollTop] = useState(false);

  useEffect(() => {
    // Set mounted to trigger the 0.4s fade-in on mount
    setMounted(true);

    // Scroll to Top visibility
    const handleScroll = () => {
      setShowScrollTop(window.scrollY > 400);
    };
    window.addEventListener('scroll', handleScroll);

    // Scroll Reveal IntersectionObserver
    const revealElements = document.querySelectorAll('.reveal');
    const revealObserver = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('active');
          revealObserver.unobserve(entry.target);
        }
      });
    }, {
      threshold: 0.05,
      rootMargin: '0px 0px -50px 0px'
    });

    revealElements.forEach((el) => {
      revealObserver.observe(el);
    });

    return () => {
      window.removeEventListener('scroll', handleScroll);
      revealElements.forEach((el) => {
        revealObserver.unobserve(el);
      });
    };
  }, []);

  const scrollToTop = () => {
    window.scrollTo({
      top: 0,
      behavior: 'smooth'
    });
  };

  return (
    <div
      className={`bg-[#0A0A0A] min-h-screen text-[#F1F5F9] selection:bg-accent/30 selection:text-text font-body transition-opacity duration-400 ease-in-out ${
        mounted ? 'opacity-100' : 'opacity-0'
      }`}
    >
      <Navbar />
      <Hero />
      <About />
      <Education />
      <TechnicalSkills />
      <Projects />
      <Writing />
      <WorkExperience />
      <SoftSkills />
      <Achievements />
      <Contact />
      <Footer />

      {/* Scroll-to-Top Button */}
      <button
        onClick={scrollToTop}
        className={`fixed bottom-8 right-8 z-50 w-10 h-10 rounded-lg bg-[#1A1A1A] text-white border border-[#2D2D2D] hover:border-accent hover:text-accent flex items-center justify-center transition-all duration-300 focus:outline-none cursor-pointer ${
          showScrollTop ? 'opacity-100' : 'opacity-0 pointer-events-none'
        }`}
        aria-label="Scroll to top"
      >
        <span className="font-mono text-base">↑</span>
      </button>
    </div>
  );
}

export default App;
