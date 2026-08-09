import React from 'react';
import { ArrowUp } from 'lucide-react';
import { profile } from '../data/profile';

export const Footer: React.FC = () => {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="relative w-full bg-[#0a0a0a] py-12 px-6 border-t border-[#1f1f1f]">
      <div className="mx-auto max-w-6xl flex flex-col md:flex-row items-center justify-between gap-6">
        
        {/* Left Brand info */}
        <div className="flex items-center space-x-3">
          <div className="flex h-9 w-9 items-center justify-center rounded-full bg-[#141414] border border-white/10">
            <span className="font-serif text-base italic font-bold text-gradient">PS</span>
          </div>
          <div>
            <span className="text-sm font-semibold text-white block">{profile.name}</span>
            <span className="text-xs text-[#878787]">© 2026 • Computer Science Student</span>
          </div>
        </div>

        {/* Live Status Pulsing Badge */}
        <div className="flex items-center space-x-2 rounded-full border border-white/10 bg-[#141414] px-4 py-1.5 backdrop-blur-md">
          <span className="relative flex h-2 w-2">
            <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-75"></span>
            <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-500"></span>
          </span>
          <span className="text-xs font-mono text-white">
            {profile.status}
          </span>
        </div>

        {/* Back to top CTA */}
        <button
          onClick={scrollToTop}
          className="flex items-center space-x-2 rounded-full border border-white/10 bg-[#141414] px-4 py-2 text-xs uppercase tracking-wider text-[#878787] hover:border-white hover:text-white transition-all"
        >
          <span>Back to Top</span>
          <ArrowUp className="h-3.5 w-3.5" />
        </button>
      </div>
    </footer>
  );
};
