import React, { useState } from 'react';
import {
  Mail,
  Linkedin,
  MapPin,
  Phone,
  Send,
  Check,
  Copy,
  ExternalLink,
  Building,
  MessageSquare
} from 'lucide-react';
import { personalInfo, membershipsData } from '../data/portfolioData';

export const ContactSection: React.FC = () => {
  const [copiedEmail, setCopiedEmail] = useState(false);
  const [formSubmitted, setFormSubmitted] = useState(false);

  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: ''
  });

  const copyToClipboard = (text: string) => {
    navigator.clipboard.writeText(text);
    setCopiedEmail(true);
    setTimeout(() => setCopiedEmail(false), 2500);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const mailtoUrl = `mailto:${personalInfo.email}?subject=${encodeURIComponent(
      formData.subject
    )}&body=${encodeURIComponent(
      `Hello Lemuel,\n\nMy name is ${formData.name} (${formData.email}).\n\n${formData.message}\n\nBest regards,\n${formData.name}`
    )}`;
    window.location.href = mailtoUrl;
    setFormSubmitted(true);
    setTimeout(() => setFormSubmitted(false), 6000);
  };

  return (
    <section id="contact" className="py-24 bg-[#0A0A0B] border-b border-[#1C1C1F]">
      <div className="max-w-7xl mx-auto px-6 sm:px-8 lg:px-12">
        
        {/* Section Header */}
        <div className="max-w-2xl">
          <h3 className="text-3xl sm:text-4xl lg:text-5xl font-light tracking-tight text-white">
            Connect & Collaborate
          </h3>
        </div>

        <div className="mt-12 grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          
          {/* Left: Professional Channels & Memberships */}
          <div className="lg:col-span-5 space-y-6">
            
            {/* Primary Profile Card */}
            <div className="p-6 bg-[#141416] border border-[#27272A] space-y-4">
              <h4 className="text-xs uppercase tracking-[0.25em] text-[#71717A] font-mono font-semibold">
                Direct Channels
              </h4>

              {/* LinkedIn */}
              <a
                href={personalInfo.linkedIn}
                target="_blank"
                rel="noopener noreferrer"
                id="contact-linkedin-link"
                className="p-4 bg-[#0A0A0B] border border-[#27272A] hover:border-[#3F3F46] flex items-center justify-between transition-colors group"
              >
                <div className="flex items-center gap-3">
                  <div className="p-2 bg-[#141416] border border-[#27272A] text-white">
                    <Linkedin className="w-4 h-4" />
                  </div>
                  <div>
                    <span className="text-[10px] font-mono uppercase text-[#71717A] block">LinkedIn Profile</span>
                    <strong className="text-xs sm:text-sm font-medium text-white group-hover:text-white transition-colors">
                      {personalInfo.linkedInDisplay}
                    </strong>
                  </div>
                </div>
                <ExternalLink className="w-3.5 h-3.5 text-[#52525B] group-hover:text-white transition-colors" />
              </a>

              {/* Email */}
              <div className="p-4 bg-[#0A0A0B] border border-[#27272A] flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <div className="p-2 bg-[#141416] border border-[#27272A] text-white">
                    <Mail className="w-4 h-4" />
                  </div>
                  <div>
                    <span className="text-[10px] font-mono uppercase text-[#71717A] block">Electronic Mail</span>
                    <a
                      href={`mailto:${personalInfo.email}`}
                      className="text-xs sm:text-sm font-medium text-white hover:underline transition-colors font-mono"
                    >
                      {personalInfo.email}
                    </a>
                  </div>
                </div>
                <button
                  onClick={() => copyToClipboard(personalInfo.email)}
                  className="p-2 text-[#71717A] hover:text-white transition-colors"
                  title="Copy email address"
                  aria-label="Copy email address"
                >
                  {copiedEmail ? <Check className="w-4 h-4 text-white" /> : <Copy className="w-4 h-4" />}
                </button>
              </div>

              {/* Location */}
              <div className="pt-1">
                <div className="p-4 bg-[#0A0A0B] border border-[#27272A]">
                  <div className="flex items-center gap-2 text-[#71717A] text-[10px] font-mono uppercase mb-1">
                    <MapPin className="w-3 h-3 text-[#52525B]" />
                    <span>Location</span>
                  </div>
                  <p className="text-xs text-white leading-relaxed">
                    San Pedro, Laguna & Manila, PH
                  </p>
                </div>
              </div>
            </div>

            {/* Scientific Memberships */}
            <div className="p-6 bg-[#141416] border border-[#27272A]">
              <h4 className="text-xs uppercase tracking-[0.25em] text-[#71717A] font-mono mb-4 flex items-center gap-2">
                <Building className="w-3.5 h-3.5 text-[#52525B]" />
                <span>Memberships</span>
              </h4>

              <div className="space-y-2">
                {membershipsData.map((m, idx) => (
                  <div
                    key={idx}
                    className="p-3 bg-[#0A0A0B] border border-[#27272A] flex items-start justify-between gap-3 text-xs"
                  >
                    <div>
                      <div className="text-[#E4E4E7]">{m.name}</div>
                      <div className="text-[#71717A]">{m.role}</div>
                    </div>
                    <span className="text-[#71717A] shrink-0">{m.period}</span>
                  </div>
                ))}
              </div>
            </div>

          </div>

          {/* Right: Interactive Inquiry Form */}
          <div className="lg:col-span-7 p-6 sm:p-8 bg-[#141416] border border-[#27272A]">
            <div className="flex items-center gap-2 mb-2">
              <MessageSquare className="w-4 h-4 text-[#A1A1AA]" />
              <h4 className="text-xl font-light text-white tracking-tight">
                Send a message
              </h4>
            </div>
            <p className="text-xs text-[#71717A] mb-6">
              This opens your email app with the message filled in.
            </p>

            <form onSubmit={handleSubmit} className="space-y-4">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label htmlFor="contact-name" className="block text-[10px] uppercase font-mono tracking-wider text-[#71717A] mb-1.5">
                    Name
                  </label>
                  <input
                    type="text"
                    id="contact-name"
                    required
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                                        className="w-full px-3.5 py-2.5 bg-[#0A0A0B] border border-[#27272A] text-xs text-white placeholder-[#52525B] focus:outline-none focus:border-[#E34234] transition-colors"
                  />
                </div>

                <div>
                  <label htmlFor="contact-email" className="block text-[10px] uppercase font-mono tracking-wider text-[#71717A] mb-1.5">
                    Email
                  </label>
                  <input
                    type="email"
                    id="contact-email"
                    required
                    value={formData.email}
                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                                        className="w-full px-3.5 py-2.5 bg-[#0A0A0B] border border-[#27272A] text-xs text-white placeholder-[#52525B] focus:outline-none focus:border-[#E34234] transition-colors"
                  />
                </div>
              </div>

              <div>
                <label htmlFor="contact-subject" className="block text-[10px] uppercase font-mono tracking-wider text-[#71717A] mb-1.5">
                  Subject
                </label>
                <input
                  type="text"
                  id="contact-subject"
                  required
                  value={formData.subject}
                  onChange={(e) => setFormData({ ...formData, subject: e.target.value })}
                  className="w-full px-3.5 py-2.5 bg-[#0A0A0B] border border-[#27272A] text-xs text-white placeholder-[#52525B] focus:outline-none focus:border-[#E34234] transition-colors"
                />
              </div>

              <div>
                <label htmlFor="contact-message" className="block text-[10px] uppercase font-mono tracking-wider text-[#71717A] mb-1.5">
                  Message
                </label>
                <textarea
                  id="contact-message"
                  required
                  rows={4}
                  value={formData.message}
                  onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                                    className="w-full px-3.5 py-2.5 bg-[#0A0A0B] border border-[#27272A] text-xs text-white placeholder-[#52525B] focus:outline-none focus:border-[#E34234] transition-colors"
                />
              </div>

              <div className="pt-3 flex flex-col sm:flex-row items-center justify-between gap-4">
                <button
                  type="submit"
                  id="contact-submit-btn"
                  className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-8 py-3.5 bg-white hover:bg-[#D4D4D8] text-black text-xs font-bold uppercase tracking-wider transition-colors cursor-pointer"
                >
                  <Send className="w-3.5 h-3.5" />
                  <span>Send</span>
                </button>

                {formSubmitted && (
                  <span className="text-xs text-white font-mono flex items-center gap-1.5">
                    <Check className="w-3.5 h-3.5 text-white" />
                    <span>Email app opened</span>
                  </span>
                )}
              </div>
            </form>
          </div>

        </div>

      </div>
    </section>
  );
};
