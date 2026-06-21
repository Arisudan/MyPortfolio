import React from 'react';
import { MapPin, GraduationCap, Briefcase, Mail } from 'lucide-react';
import { usePortfolio } from '../context/PortfolioContext';

// Custom resolver to match icons with info list items
const InfoIcon = ({ iconName, className = "" }) => {
  if (iconName === '📍') return <MapPin size={20} className={className} />;
  if (iconName === '🎓') return <GraduationCap size={20} className={className} />;
  if (iconName === '💼') return <Briefcase size={20} className={className} />;
  return <Mail size={20} className={className} />;
};

export default function About() {
  const { portfolioContent } = usePortfolio();
  const { personalInfo } = portfolioContent;
  const text = personalInfo.aboutText;
  const firstPeriod = text.indexOf('.');
  const firstSentence = text.substring(0, firstPeriod + 1);
  const restOfText = text.substring(firstPeriod + 1);

  // Filter out any phone numbers from quick info visually to protect privacy
  const filteredQuickInfo = personalInfo.quickInfo.filter(
    item => item.label !== 'Phone' && item.label !== 'WhatsApp'
  );

  return (
    <section id="about" className="py-20 bg-[#0A0A0A] relative border-b border-separator">
      <div className="max-w-[1200px] mx-auto px-4 md:px-8 grid grid-cols-1 md:grid-cols-12 gap-12 items-start relative">
        
        {/* LEFT COLUMN (40%): Heading and typographic list */}
        <div className="md:col-span-5 flex flex-col items-start">
          <h2 className="font-display text-4xl md:text-5xl font-bold tracking-tight text-text mb-8">
            Who I Am
          </h2>
          
          <div className="flex flex-col gap-6 items-start">
            {filteredQuickInfo.map((info, idx) => (
              <div key={idx} className="flex items-start gap-4">
                <div className="text-accent-2 mt-1">
                  <InfoIcon iconName={info.icon} className="text-[#06B6D4]" />
                </div>
                <div className="font-body text-sm">
                  <span className="text-text mt-0.5 block font-medium">
                    {info.value}
                  </span>
                </div>
              </div>
            ))}

            {/* Plain underlined LinkedIn link below email */}
            <div className="mt-4">
              <a
                href={personalInfo.contacts.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="font-body text-sm font-semibold text-[#7C3AED] hover:underline cursor-pointer"
              >
                Connect on LinkedIn →
              </a>
            </div>
          </div>
        </div>

        {/* RIGHT COLUMN (60%): Biographical text */}
        <div className="md:col-span-7 font-body text-[1.05rem] leading-[1.85]">
          <p className="text-text">
            <span className="text-[#6B7280] block mb-4 font-light leading-relaxed">
              {firstSentence}
            </span>
            <span className="text-[#F1F5F9] font-normal">
              {restOfText.trim()}
            </span>
          </p>
        </div>

      </div>
    </section>
  );
}
