import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { ArrowUpRight, Check, Copy, Mail, MessageSquare, Send, Sparkles } from 'lucide-react';
import { profile } from '../data/profile';

export const Contact: React.FC = () => {
  const [copiedEmail, setCopiedEmail] = useState(false);
  const [formSubmitted, setFormSubmitted] = useState(false);
  const [formData, setFormData] = useState({ name: '', email: '', message: '' });

  const handleCopyEmail = () => {
    if (profile.email && profile.email !== '[YOUR EMAIL]') {
      navigator.clipboard.writeText(profile.email);
      setCopiedEmail(true);
      setTimeout(() => setCopiedEmail(false), 2000);
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setFormSubmitted(true);
    setTimeout(() => {
      setFormSubmitted(false);
      setFormData({ name: '', email: '', message: '' });
    }, 4000);
  };

  const socialLinks = [
    { name: 'GitHub', url: profile.github, display: 'palaksingh-35' },
    { name: 'LinkedIn', url: profile.linkedin, display: 'LinkedIn' },
    { name: 'LeetCode', url: profile.leetcode.url, display: 'palak_singh_12' },
    { name: 'Codolio', url: profile.codolio, display: 'coderNinga' },
    { name: 'Codeforces', url: profile.codeforces, display: 'Codeforces' },
  ].filter(link => link.url && link.url !== '' && !link.url.startsWith('['));

  return (
    <section id="contact" className="relative w-full py-24 px-6 border-b border-[#1f1f1f]">
      <div className="mx-auto max-w-6xl">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12">
          
          {/* Left Column: Heading & Contact Info */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="lg:col-span-6 flex flex-col justify-between"
          >
            <div>
              <div className="flex items-center space-x-2 text-xs uppercase tracking-widest text-[#89AACC] font-mono mb-2">
                <MessageSquare className="h-4 w-4" />
                <span>08 // CONNECT & COLLABORATE</span>
              </div>
              <h2 className="font-serif text-5xl italic font-normal tracking-tight sm:text-7xl text-white mb-6">
                Let's build something.
              </h2>
              <p className="text-base text-[#878787] leading-relaxed max-w-md mb-8">
                Whether it's a project, collaboration, idea, or simply a conversation about technology and software engineering, I'd love to connect.
              </p>

              {/* Copy Email Widget */}
              <div className="mb-8 p-4 rounded-2xl bg-[#141414] border border-white/10 flex items-center justify-between">
                <div className="flex items-center space-x-3">
                  <div className="p-2.5 rounded-xl bg-[#1f1f1f] text-[#89AACC]">
                    <Mail className="h-5 w-5" />
                  </div>
                  <div>
                    <span className="text-[10px] uppercase font-mono text-[#878787]">Direct Email</span>
                    <p className="text-sm font-medium text-white font-mono">
                      {profile.email}
                    </p>
                  </div>
                </div>
                <button
                  onClick={handleCopyEmail}
                  className="flex items-center space-x-1.5 rounded-xl bg-[#1f1f1f] px-3 py-2 text-xs text-[#89AACC] hover:text-white transition-colors"
                >
                  {copiedEmail ? <Check className="h-4 w-4 text-emerald-400" /> : <Copy className="h-4 w-4" />}
                  <span>{copiedEmail ? 'Copied' : 'Copy'}</span>
                </button>
              </div>
            </div>

            {/* Social Links List */}
            <div className="space-y-3 pt-6 border-t border-white/5">
              <span className="text-xs uppercase tracking-widest text-[#878787] font-mono block mb-2">
                Social & Coding Profiles
              </span>
              <div className="flex flex-wrap gap-2">
                {socialLinks.map((social) => (
                  <a
                    key={social.name}
                    href={social.url.startsWith('http') ? social.url : profile.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center space-x-2 rounded-full border border-white/10 bg-[#141414] px-4 py-2 text-xs text-[#f5f5f5] hover:border-[#4E85BF] transition-all hover:scale-105"
                  >
                    <span>{social.name}</span>
                    <ArrowUpRight className="h-3.5 w-3.5 text-[#89AACC]" />
                  </a>
                ))}
              </div>
            </div>
          </motion.div>

          {/* Right Column: Contact Message Form */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="lg:col-span-6 glass-card p-8 rounded-3xl border border-white/10"
          >
            <h3 className="text-xl font-semibold text-white mb-2">Send a Direct Message</h3>
            <p className="text-xs text-[#878787] mb-6">
              Fill out the message form below and I will get back to you soon.
            </p>

            {formSubmitted ? (
              <div className="flex flex-col items-center justify-center p-8 text-center rounded-2xl bg-emerald-950/30 border border-emerald-500/30">
                <Sparkles className="h-8 w-8 text-emerald-400 mb-3" />
                <h4 className="text-lg font-semibold text-white mb-1">Message Sent!</h4>
                <p className="text-xs text-[#878787]">
                  Thank you for reaching out. I'll get back to you shortly.
                </p>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-4">
                <div>
                  <label className="block text-xs uppercase font-mono text-[#878787] mb-1.5">
                    Your Name
                  </label>
                  <input
                    type="text"
                    required
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    placeholder="Palak Singh"
                    className="w-full rounded-xl border border-white/10 bg-[#0a0a0a] px-4 py-3 text-sm text-white placeholder-[#878787]/40 focus:border-[#4E85BF] focus:outline-none"
                  />
                </div>

                <div>
                  <label className="block text-xs uppercase font-mono text-[#878787] mb-1.5">
                    Email Address
                  </label>
                  <input
                    type="email"
                    required
                    value={formData.email}
                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                    placeholder="name@example.com"
                    className="w-full rounded-xl border border-white/10 bg-[#0a0a0a] px-4 py-3 text-sm text-white placeholder-[#878787]/40 focus:border-[#4E85BF] focus:outline-none"
                  />
                </div>

                <div>
                  <label className="block text-xs uppercase font-mono text-[#878787] mb-1.5">
                    Message
                  </label>
                  <textarea
                    rows={4}
                    required
                    value={formData.message}
                    onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                    placeholder="Hello Palak, I'd like to connect regarding..."
                    className="w-full rounded-xl border border-white/10 bg-[#0a0a0a] px-4 py-3 text-sm text-white placeholder-[#878787]/40 focus:border-[#4E85BF] focus:outline-none resize-none"
                  />
                </div>

                <button
                  type="submit"
                  className="w-full flex items-center justify-center space-x-2 rounded-xl bg-accent-gradient py-3.5 text-xs uppercase font-semibold tracking-wider text-white shadow-lg shadow-[#4E85BF]/20 transition-transform hover:scale-[1.01]"
                >
                  <span>Send Message</span>
                  <Send className="h-4 w-4" />
                </button>
              </form>
            )}
          </motion.div>
        </div>
      </div>
    </section>
  );
};
