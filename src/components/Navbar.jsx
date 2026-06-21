import React, { useState, useEffect } from 'react';
import { Menu, X } from 'lucide-react';
import { usePortfolio } from '../context/PortfolioContext';

const navLinks = [
  { label: 'About', href: '#about' },
  { label: 'Skills', href: '#skills' },
  { label: 'Projects', href: '#projects' },
  { label: 'Writing', href: '#writing' },
  { label: 'Experience', href: '#experience' },
  { label: 'Achievements', href: '#achievements' },
  { label: 'Contact', href: '#contact' },
];

export default function Navbar() {
  const { portfolioContent } = usePortfolio();
  const { personalInfo } = portfolioContent;
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState('');

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 60);

      // Scroll tracker
      const scrollPosition = window.scrollY + 100;
      const sections = navLinks.map(link => document.querySelector(link.href));
      
      for (let i = 0; i < sections.length; i++) {
        const section = sections[i];
        if (section) {
          const sectionTop = section.offsetTop;
          const sectionHeight = section.offsetHeight;
          if (scrollPosition >= sectionTop && scrollPosition < sectionTop + sectionHeight) {
            setActiveSection(navLinks[i].href);
            break;
          }
        }
      }
    };

    window.addEventListener('scroll', handleScroll);
    handleScroll();

    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleLinkClick = (e, href) => {
    e.preventDefault();
    setIsMobileMenuOpen(false);

    if (href === '#') {
      window.scrollTo({ top: 0, behavior: 'smooth' });
      return;
    }

    const target = document.querySelector(href);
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
    <>
      <nav
        className={`fixed top-0 left-0 w-full z-50 transition-all duration-300 ${
          isScrolled
            ? 'h-[56px] bg-[#0A0A0A]/88 backdrop-blur-lg border-b border-separator shadow-md'
            : 'h-[70px] bg-transparent'
        }`}
      >
        <div className="max-w-[1200px] h-full mx-auto px-4 md:px-8 flex items-center justify-between">
          
          {/* Logo - static text */}
          <a
            href="#"
            onClick={(e) => handleLinkClick(e, '#')}
            className="font-display text-xl font-bold tracking-tight text-text flex items-center gap-1.5 cursor-pointer select-none"
          >
            <span className="text-[#7C3AED] font-mono">
              &lt;/&gt;
            </span>
            ARISUDAN TH
          </a>

          {/* Desktop Nav Links */}
          <div className="hidden md:flex items-center gap-6 lg:gap-8 h-full">
            <ul className="flex items-center gap-5 lg:gap-7">
              {navLinks.map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    onClick={(e) => handleLinkClick(e, link.href)}
                    className={`text-xs lg:text-sm font-medium font-body transition-colors py-1 cursor-pointer select-none ${
                      activeSection === link.href
                        ? 'text-[#F1F5F9]'
                        : 'text-[#6B7280] hover:text-[#F1F5F9]'
                    }`}
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>

            {/* LinkedIn Solid White Button */}
            <a
              href={personalInfo.contacts.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="bg-[#F1F5F9] text-[#0A0A0A] px-4 py-1.5 rounded-[6px] text-xs font-semibold hover:bg-[#E2E8F0] transition-colors duration-200 select-none cursor-pointer"
            >
              LinkedIn ↗
            </a>
          </div>

          {/* Hamburger Menu Toggle (Mobile) */}
          <button
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            className="md:hidden p-2 text-text hover:text-accent transition-colors focus:outline-none cursor-pointer"
            aria-label="Toggle navigation menu"
          >
            {isMobileMenuOpen ? <X size={22} /> : <Menu size={22} />}
          </button>
        </div>
      </nav>

      {/* Full screen Drawer overlay */}
      <div
        className={`fixed inset-0 z-40 bg-[#0A0A0A] flex flex-col justify-start pt-24 px-8 md:hidden transition-all duration-300 ${
          isMobileMenuOpen ? 'opacity-100 pointer-events-auto' : 'opacity-0 pointer-events-none'
        }`}
      >
        <ul className="flex flex-col gap-8 text-left mb-10">
          {navLinks.map((link, idx) => (
            <li
              key={link.href}
              className="transition-all duration-300"
              style={{
                transform: isMobileMenuOpen ? 'translateX(0)' : 'translateX(30px)',
                opacity: isMobileMenuOpen ? 1 : 0,
                transitionDelay: isMobileMenuOpen ? `${idx * 60}ms` : '0ms'
              }}
            >
              <a
                href={link.href}
                onClick={(e) => handleLinkClick(e, link.href)}
                className={`text-2.5xl font-display font-medium cursor-pointer transition-colors ${
                  activeSection === link.href
                    ? 'text-[#F1F5F9]'
                    : 'text-[#6B7280] hover:text-[#F1F5F9]'
                }`}
              >
                {link.label}
              </a>
            </li>
          ))}
        </ul>

        <div
          className="transition-all duration-300 w-full"
          style={{
            transform: isMobileMenuOpen ? 'translateY(0)' : 'translateY(20px)',
            opacity: isMobileMenuOpen ? 1 : 0,
            transitionDelay: isMobileMenuOpen ? `${navLinks.length * 60}ms` : '0ms'
          }}
        >
          <a
            href={personalInfo.contacts.linkedin}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center justify-center bg-[#F1F5F9] text-[#0A0A0A] py-3 rounded-lg text-base font-semibold hover:bg-[#E2E8F0] transition-colors duration-200 select-none cursor-pointer w-full text-center"
          >
            LinkedIn ↗
          </a>
        </div>
      </div>
    </>
  );
}
