import React from 'react';
import { motion } from 'framer-motion';
import { ArrowUpRight, GitBranch, Github, Star } from 'lucide-react';
import { profile } from '../data/profile';

export const GitHubShowcase: React.FC = () => {
  return (
    <section className="relative w-full py-20 px-6 border-b border-[#1f1f1f] bg-[#0d0d0d]">
      <div className="mx-auto max-w-5xl">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="glass-card relative overflow-hidden rounded-3xl p-8 sm:p-12 border border-white/10 flex flex-col md:flex-row items-center justify-between gap-8"
        >
          {/* Subtle Ambient Glow */}
          <div className="absolute -right-20 -bottom-20 h-64 w-64 rounded-full bg-[#4E85BF]/20 blur-3xl" />

          <div className="relative z-10 flex items-center space-x-6">
            <div className="flex h-16 w-16 items-center justify-center rounded-2xl bg-[#0a0a0a] border border-white/10 text-white shadow-xl">
              <Github className="h-8 w-8 text-[#89AACC]" />
            </div>
            <div>
              <span className="font-mono text-xs uppercase tracking-widest text-[#89AACC]">
                GITHUB REPOSITORY ARCHIVE
              </span>
              <h3 className="font-serif text-3xl italic font-normal text-white mt-1">
                palaksingh-35
              </h3>
              <p className="text-xs text-[#878787] mt-1 max-w-md">
                Explore C++ Data Structures, algorithm implementations, LeetCode problem solutions, and web development repositories.
              </p>
            </div>
          </div>

          <div className="relative z-10 flex items-center space-x-4">
            <a
              href={profile.github}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center space-x-2 rounded-full bg-accent-gradient px-6 py-3.5 text-xs font-semibold uppercase tracking-wider text-white shadow-lg shadow-[#4E85BF]/20 transition-transform hover:scale-105"
            >
              <span>Explore My Code</span>
              <ArrowUpRight className="h-4 w-4" />
            </a>
          </div>
        </motion.div>
      </div>
    </section>
  );
};
