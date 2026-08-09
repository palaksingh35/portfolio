import React, { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowDown, ArrowUpRight, Code, Terminal } from 'lucide-react';
import { profile } from '../data/profile';
import { HLSVideo } from './HLSVideo';

export const Hero: React.FC = () => {
  const [roleIndex, setRoleIndex] = useState(0);

  useEffect(() => {
    const roleTimer = setInterval(() => {
      setRoleIndex((prev) => (prev + 1) % profile.roles.length);
    }, 2400);

    return () => clearInterval(roleTimer);
  }, []);

  const handleScrollTo = (id: string) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section id="home" className="relative flex min-h-screen w-full flex-col justify-between overflow-hidden pt-28 pb-12">
      {/* Background Video */}
      <HLSVideo src={profile.hlsVideoUrl} className="z-0" />

      {/* Main Content */}
      <div className="relative z-10 mx-auto flex w-full max-w-6xl flex-col items-start px-6 my-auto">
        
        {/* Eyebrow Badge */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="mb-6 flex items-center space-x-3 rounded-full border border-white/10 bg-[#141414]/60 px-4 py-1.5 backdrop-blur-md"
        >
          <span className="relative flex h-2 w-2">
            <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[#4E85BF] opacity-75"></span>
            <span className="relative inline-flex h-2 w-2 rounded-full bg-[#89AACC]"></span>
          </span>
          <span className="text-xs uppercase tracking-widest text-[#878787] font-mono">
            {profile.tagline}
          </span>
        </motion.div>

        {/* Main Name Heading */}
        <motion.h1
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.3 }}
          className="font-serif text-6xl italic font-normal tracking-tight sm:text-8xl md:text-9xl text-white leading-none mb-4"
        >
          {profile.name}
        </motion.h1>

        {/* Dynamic Rotating Subtitle */}
        <div className="mb-6 flex items-center space-x-3 text-lg sm:text-2xl text-[#878787] font-light">
          <Terminal className="h-5 w-5 text-[#89AACC]" />
          <span>I am a</span>
          <div className="h-8 overflow-hidden font-medium text-white min-w-[240px]">
            <AnimatePresence mode="wait">
              <motion.span
                key={profile.roles[roleIndex]}
                initial={{ y: 20, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                exit={{ y: -20, opacity: 0 }}
                transition={{ duration: 0.3 }}
                className="inline-block text-gradient font-serif italic text-2xl sm:text-3xl"
              >
                {profile.roles[roleIndex]}
              </motion.span>
            </AnimatePresence>
          </div>
        </div>

        {/* Hero Bio Description */}
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.5 }}
          className="max-w-2xl text-base text-[#878787] sm:text-lg leading-relaxed mb-8"
        >
          {profile.bio}
        </motion.p>

        {/* Hero Action CTAs */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.6 }}
          className="flex flex-wrap items-center gap-4"
        >
          <button
            onClick={() => handleScrollTo('work')}
            className="group relative flex items-center space-x-3 overflow-hidden rounded-full bg-accent-gradient px-7 py-3.5 text-xs uppercase tracking-widest font-semibold text-white shadow-lg shadow-[#4E85BF]/20 transition-all hover:scale-105"
          >
            <span>View My Work</span>
            <Code className="h-4 w-4 transition-transform group-hover:rotate-12" />
          </button>

          <button
            onClick={() => handleScrollTo('contact')}
            className="flex items-center space-x-2 rounded-full border border-white/10 bg-[#141414]/60 px-6 py-3.5 text-xs uppercase tracking-widest text-[#f5f5f5] backdrop-blur-md transition-all hover:border-[#89AACC] hover:text-white"
          >
            <span>Let's Connect</span>
            <ArrowUpRight className="h-4 w-4 text-[#89AACC]" />
          </button>

          <a
            href={profile.github}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center space-x-2 rounded-full border border-white/10 bg-[#141414]/60 px-6 py-3.5 text-xs uppercase tracking-widest text-[#878787] backdrop-blur-md transition-all hover:border-white/30 hover:text-white"
          >
            <span>GitHub ↗</span>
          </a>
        </motion.div>
      </div>

      {/* Bottom Scroll Indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1 }}
        className="relative z-10 mx-auto flex flex-col items-center cursor-pointer pt-6"
        onClick={() => handleScrollTo('about')}
      >
        <span className="text-[10px] uppercase tracking-widest text-[#878787] mb-2">Scroll Down</span>
        <div className="flex h-10 w-6 items-start justify-center rounded-full border border-white/10 p-1">
          <div className="h-2 w-1.5 rounded-full bg-accent-gradient animate-scroll-down" />
        </div>
      </motion.div>
    </section>
  );
};
