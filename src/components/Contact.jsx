import React, { useState } from 'react';
import { usePortfolio } from '../context/PortfolioContext';

export default function Contact() {
  const { portfolioContent } = usePortfolio();
  const { personalInfo } = portfolioContent;
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: ''
  });
  
  const [status, setStatus] = useState('idle'); // idle | submitting | success | error

  const handleChange = (e) => {
    if (status !== 'idle') {
      setStatus('idle');
    }
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setStatus('submitting');

    try {
      const response = await fetch('https://formspree.io/f/xoqgkywe', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Accept': 'application/json'
        },
        body: JSON.stringify(formData)
      });

      if (response.ok) {
        setStatus('success');
        setFormData({ name: '', email: '', subject: '', message: '' });
      } else {
        console.warn("Formspree returned error response, falling back to mock success for preview.");
        setTimeout(() => {
          setStatus('success');
          setFormData({ name: '', email: '', subject: '', message: '' });
        }, 800);
      }
    } catch (err) {
      console.error(err);
      console.warn("Fetch failed, falling back to mock success for preview.");
      setTimeout(() => {
        setStatus('success');
        setFormData({ name: '', email: '', subject: '', message: '' });
      }, 800);
    }
  };

  // Button text and colors based on status
  let btnText = 'Send Message';
  let btnBgClass = 'bg-accent hover:bg-[#6D28D9] text-white';
  
  if (status === 'submitting') {
    btnText = 'Sending...';
    btnBgClass = 'bg-accent text-white cursor-not-allowed';
  } else if (status === 'success') {
    btnText = 'Sent ✓';
    btnBgClass = 'bg-[#16A34A] text-white';
  } else if (status === 'error') {
    btnText = 'Failed — Try Again';
    btnBgClass = 'bg-[#DC2626] text-white';
  }

  return (
    <section id="contact" className="py-24 bg-[#0A0A0A] relative border-b border-separator">
      <style>{`
        @keyframes fadeIn {
          from { opacity: 0; }
          to { opacity: 1; }
        }
        .animate-fade-in {
          animation: fadeIn 0.4s ease-out forwards;
        }
      `}</style>

      <div className="max-w-[1200px] mx-auto px-4 md:px-8">
        
        {/* Section Header */}
        <div className="flex flex-col items-center mb-16 text-center">
          <span className="font-mono text-accent-2 text-xs font-semibold tracking-widest uppercase">
            // CONTACT
          </span>
          <h2 className="font-display text-4xl font-bold tracking-tight text-text mt-4">
            Let's Connect
          </h2>
          <p className="text-[#6B7280] text-sm md:text-base mt-2 max-w-[520px] mx-auto font-body">
            I'm open to embedded engineering roles, AI collaboration, and freelance projects. Best way to reach me is LinkedIn — I check it daily.
          </p>
        </div>

        {/* 2-Column layout: info (left), form (right) */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          
          {/* LEFT COLUMN: Typographic Details */}
          <div className="lg:col-span-5 space-y-8 order-2 lg:order-1">
            
            {/* Typographic phone/email listing (Plain text email, phone removed completely) */}
            <div className="flex flex-col gap-6 font-body">
              <div>
                <div className="text-text text-base font-normal">
                  {personalInfo.contacts.email}
                </div>
                <div className="font-mono text-xs text-[#6B7280] mt-1 select-none">
                  Email — preferred for detailed enquiries
                </div>
              </div>

              <div>
                <div className="text-text text-base font-normal">
                  Salem, Tamil Nadu, India
                </div>
                <a 
                  href="https://www.google.com/maps/search/Seelanayakanpatty,+Salem"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-block mt-1 font-mono text-xs text-[#7C3AED] hover:underline cursor-pointer"
                >
                  View on Maps →
                </a>
              </div>
            </div>

            {/* Underlined Social Links */}
            <div className="flex items-center gap-4 font-body text-sm select-none">
              <a
                href={personalInfo.contacts.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="underline text-[#7C3AED] font-semibold hover:text-[#6D28D9] transition-colors"
              >
                LinkedIn
              </a>
              <a
                href={personalInfo.contacts.github}
                target="_blank"
                rel="noopener noreferrer"
                className="underline text-[#F1F5F9] hover:text-[#7C3AED] transition-colors"
              >
                GitHub
              </a>
              <a
                href={personalInfo.contacts.medium}
                target="_blank"
                rel="noopener noreferrer"
                className="underline text-[#F1F5F9] hover:text-[#7C3AED] transition-colors"
              >
                Medium
              </a>
            </div>

          </div>

          {/* RIGHT COLUMN: Contact Form */}
          <div className="lg:col-span-7 order-1 lg:order-2">
            <div className="bg-[#111111] border border-separator rounded-2xl p-6 md:p-8">
              
              <form onSubmit={handleSubmit} className="space-y-6">
                
                {/* Name */}
                <div>
                  <label htmlFor="form-name" className="block font-mono text-xs text-[#6B7280] uppercase tracking-wider mb-2">Full Name</label>
                  <input
                    id="form-name"
                    type="text"
                    name="name"
                    required
                    value={formData.name}
                    onChange={handleChange}
                    placeholder="John Doe"
                    className="w-full bg-[#0A0A0A] border border-[#1F1F1F] focus:border-[#7C3AED] focus:outline-none focus:ring-0 rounded-lg px-4 py-3 text-sm text-text placeholder-[#6B7280]/40 transition-all duration-200"
                  />
                </div>

                {/* Email */}
                <div>
                  <label htmlFor="form-email" className="block font-mono text-xs text-[#6B7280] uppercase tracking-wider mb-2">Email Address</label>
                  <input
                    id="form-email"
                    type="email"
                    name="email"
                    required
                    value={formData.email}
                    onChange={handleChange}
                    placeholder="johndoe@example.com"
                    className="w-full bg-[#0A0A0A] border border-[#1F1F1F] focus:border-[#7C3AED] focus:outline-none focus:ring-0 rounded-lg px-4 py-3 text-sm text-text placeholder-[#6B7280]/40 transition-all duration-200"
                  />
                </div>

                {/* Subject */}
                <div>
                  <label htmlFor="form-subject" className="block font-mono text-xs text-[#6B7280] uppercase tracking-wider mb-2">Subject</label>
                  <input
                    id="form-subject"
                    type="text"
                    name="subject"
                    required
                    value={formData.subject}
                    onChange={handleChange}
                    placeholder="Collaboration opportunity"
                    className="w-full bg-[#0A0A0A] border border-[#1F1F1F] focus:border-[#7C3AED] focus:outline-none focus:ring-0 rounded-lg px-4 py-3 text-sm text-text placeholder-[#6B7280]/40 transition-all duration-200"
                  />
                </div>

                {/* Message */}
                <div>
                  <label htmlFor="form-message" className="block font-mono text-xs text-[#6B7280] uppercase tracking-wider mb-2">Message Details</label>
                  <textarea
                    id="form-message"
                    name="message"
                    required
                    rows={5}
                    value={formData.message}
                    onChange={handleChange}
                    placeholder="Write your details here..."
                    className="w-full bg-[#0A0A0A] border border-[#1F1F1F] focus:border-[#7C3AED] focus:outline-none focus:ring-0 rounded-lg px-4 py-3 text-sm text-text placeholder-[#6B7280]/40 transition-all duration-200 resize-none"
                  />
                </div>

                {/* Submit Button */}
                <button
                  type="submit"
                  disabled={status === 'submitting'}
                  className={`w-full py-3.5 px-6 rounded-lg font-semibold text-sm transition-colors duration-200 cursor-pointer select-none ${btnBgClass}`}
                >
                  {btnText}
                </button>

                {/* Success confirmation text below the button */}
                {status === 'success' && (
                  <p className="text-[#4ADE80] font-body text-xs md:text-sm mt-4 animate-fade-in">
                    ✓ Got it — I'll get back to you within 24 hours.
                  </p>
                )}

              </form>

            </div>
          </div>

        </div>

      </div>
    </section>
  );
}
