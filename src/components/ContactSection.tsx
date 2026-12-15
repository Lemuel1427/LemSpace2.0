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
import { personalInfo } from '../data/portfolioData';

export const ContactSection: React.FC = () => {
  const [copiedEmail, setCopiedEmail] = useState(false);
  const [copiedPhone, setCopiedPhone] = useState(false);
  const [formSubmitted, setFormSubmitted] = useState(false);

  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: 'Research Collaboration / Inquiry with Lemuel Angelo Rayel',
    message: ''
  });

  const copyToClipboard = (text: string, type: 'email' | 'phone') => {
    navigator.clipboard.writeText(text);
    if (type === 'email') {
      setCopiedEmail(true);
      setTimeout(() => setCopiedEmail(false), 2500);
    } else {
      setCopiedPhone(true);
      setTimeout(() => setCopiedPhone(false), 2500);
    }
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

  const memberships = [
    { name: 'Integrated Chemists of the Philippines (ICP)', role: 'Regular Member' },
    { name: 'American Chemical Society (ACS)', role: 'Community Associate' },
    { name: 'AOAC International (USA)', role: 'Student Member' },
    { name: 'AOAC Southeast Asia (Singapore)', role: 'Student Member' },
    { name: 'Philippine Association of Chemistry Students', role: 'Two-time National Team Captain' }
  ];

  return (
    <section id="contact" className="py-24 bg-[#0A0A0B] border-b border-[#1C1C1F]">
      <div className="max-w-7xl mx-auto px-6 sm:px-8 lg:px-12">
        
        {/* Section Header */}
        <div className="max-w-2xl">
          <h2 className="text-[#71717A] uppercase text-xs tracking-[0.3em] font-semibold mb-3">
            Inquiries & Correspondence
          </h2>
          <h3 className="text-3xl sm:text-4xl lg:text-5xl font-light tracking-tight text-white">
            Connect & Collaborate
          </h3>
          <p className="mt-3 text-[#A1A1AA] text-base leading-relaxed">
            Interested in proteomics collaborations, clinical metabolomics investigations, or computational algorithms? Feel free to reach out.
          </p>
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
                  onClick={() => copyToClipboard(personalInfo.email, 'email')}
                  className="p-2 text-[#71717A] hover:text-white transition-colors"
                  title="Copy email address"
                  aria-label="Copy email address"
                >
                  {copiedEmail ? <Check className="w-4 h-4 text-white" /> : <Copy className="w-4 h-4" />}
                </button>
              </div>

              {/* Location & Phone */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-1">
                <div className="p-4 bg-[#0A0A0B] border border-[#27272A]">
                  <div className="flex items-center gap-2 text-[#71717A] text-[10px] font-mono uppercase mb-1">
                    <MapPin className="w-3 h-3 text-[#52525B]" />
                    <span>Location</span>
                  </div>
                  <p className="text-xs text-white leading-relaxed">
                    San Pedro, Laguna & Manila, PH
                  </p>
                </div>

                <div className="p-4 bg-[#0A0A0B] border border-[#27272A]">
                  <div className="flex items-center gap-2 text-[#71717A] text-[10px] font-mono uppercase mb-1">
                    <Phone className="w-3 h-3 text-[#52525B]" />
                    <span>Phone Number</span>
                  </div>
                  <p className="text-xs text-white font-mono">
                    {personalInfo.phone}
                  </p>
                </div>
              </div>
            </div>

            {/* Scientific Memberships */}
            <div className="p-6 bg-[#141416] border border-[#27272A]">
              <h4 className="text-xs uppercase tracking-[0.25em] text-[#71717A] font-mono mb-4 flex items-center gap-2">
                <Building className="w-3.5 h-3.5 text-[#52525B]" />
                <span>Professional Societies</span>
              </h4>

              <div className="space-y-2">
                {memberships.map((m, idx) => (
                  <div
                    key={idx}
                    className="p-3 bg-[#0A0A0B] border border-[#27272A] flex items-center justify-between text-xs"
                  >
                    <span className="text-[#E4E4E7]">{m.name}</span>
                    <span className="text-[10px] font-mono uppercase text-[#71717A] shrink-0 ml-2">{m.role}</span>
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
                Send a Direct Research Inquiry
              </h4>
            </div>
            <p className="text-xs text-[#71717A] mb-6">
              Complete the fields below to initiate direct correspondence. Submitting opens your email client pre-configured with this message.
            </p>

            <form onSubmit={handleSubmit} className="space-y-4">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label htmlFor="contact-name" className="block text-[10px] uppercase font-mono tracking-wider text-[#71717A] mb-1.5">
                    Your Name *
                  </label>
                  <input
                    type="text"
                    id="contact-name"
                    required
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    placeholder="Dr. Jane Doe / Research Director"
                    className="w-full px-3.5 py-2.5 bg-[#0A0A0B] border border-[#27272A] text-xs text-white placeholder-[#52525B] focus:outline-none focus:border-[#E34234] transition-colors"
                  />
                </div>

                <div>
                  <label htmlFor="contact-email" className="block text-[10px] uppercase font-mono tracking-wider text-[#71717A] mb-1.5">
                    Email Address *
                  </label>
                  <input
                    type="email"
                    id="contact-email"
                    required
                    value={formData.email}
                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                    placeholder="jane.doe@institution.edu"
                    className="w-full px-3.5 py-2.5 bg-[#0A0A0B] border border-[#27272A] text-xs text-white placeholder-[#52525B] focus:outline-none focus:border-[#E34234] transition-colors"
                  />
                </div>
              </div>

              <div>
                <label htmlFor="contact-subject" className="block text-[10px] uppercase font-mono tracking-wider text-[#71717A] mb-1.5">
                  Subject *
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
                  Message Scope *
                </label>
                <textarea
                  id="contact-message"
                  required
                  rows={4}
                  value={formData.message}
                  onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                  placeholder="Describe your research inquiry, dataset, or collaboration proposal..."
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
                  <span>Send Inquiry via Email</span>
                </button>

                {formSubmitted && (
                  <span className="text-xs text-white font-mono flex items-center gap-1.5">
                    <Check className="w-3.5 h-3.5 text-white" />
                    <span>Email client opened with message</span>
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
