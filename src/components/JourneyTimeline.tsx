import React from 'react';
import { motion } from 'framer-motion';
import { Milestone, CheckCircle, Clock } from 'lucide-react';

const timelineEvents = [
  {
    stage: 'Programming Foundations',
    status: 'Completed',
    desc: 'Learned C programming fundamentals, memory structure, variables, loops, functions, pointers, and basic logic.',
  },
  {
    stage: 'C / C++ Core & DSA Beginning',
    status: 'Completed',
    desc: 'Adopted C++ as main problem solving language. Practiced arrays, strings, functions, matrices, and STL algorithms.',
  },
  {
    stage: 'Java Fundamentals',
    status: 'Completed',
    desc: 'Practiced Java fundamentals, variables, loops, methods, conditions, and OOP concepts.',
  },
  {
    stage: 'Love Babbar DSA & 50+ LeetCode',
    status: 'Active',
    desc: 'Solving problem patterns in C++: 2D Matrices, Binary Search, Recursion, Sieve of Eratosthenes, Time/Space Analysis.',
  },
  {
    stage: 'Web Development Basics',
    status: 'Active',
    desc: 'Learning HTML5, CSS3, JavaScript, DOM API, and Git workflows via Code With Harry web development course.',
  },
  {
    stage: 'React & Dynamic Web Apps',
    status: 'Active Learning',
    desc: 'Building responsive component architectures, managing React hooks, state, and UI micro-animations.',
  },
  {
    stage: 'APIs & Backend Integration',
    status: 'Next Horizon',
    desc: 'Connecting REST APIs, JSON data fetching, Node.js server basics, and persistent data storage.',
  },
  {
    stage: 'Full-Stack Software Engineer',
    status: 'Future Goal',
    desc: 'Targeting end-to-end software development capabilities across algorithms, frontend, and backend systems.',
  },
];

export const JourneyTimeline: React.FC = () => {
  return (
    <section id="journey" className="relative w-full py-24 px-6 border-b border-[#1f1f1f] bg-[#0d0d0d]">
      <div className="mx-auto max-w-5xl">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="mb-16"
        >
          <div className="flex items-center space-x-2 text-xs uppercase tracking-widest text-[#89AACC] font-mono mb-2">
            <Milestone className="h-4 w-4" />
            <span>06 // PROGRESSION</span>
          </div>
          <h2 className="font-serif text-4xl italic font-normal tracking-tight sm:text-6xl text-white">
            My journey so far.
          </h2>
          <p className="mt-2 text-sm text-[#878787]">
            A continuous path of learning, building, solving problems, and expanding technical boundaries.
          </p>
        </motion.div>

        {/* Timeline Items */}
        <div className="relative border-l border-[#1f1f1f] ml-4 sm:ml-8 space-y-12 pl-8 sm:pl-12">
          {timelineEvents.map((item, idx) => {
            const isCompleted = item.status === 'Completed';
            const isActive = item.status === 'Active' || item.status === 'Active Learning';

            return (
              <motion.div
                key={item.stage}
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: idx * 0.08 }}
                className="relative group"
              >
                {/* Node Bullet Icon */}
                <div
                  className={`absolute -left-[45px] sm:-left-[61px] top-1 flex h-8 w-8 items-center justify-center rounded-full border transition-all ${
                    isCompleted
                      ? 'border-emerald-500 bg-[#0a0a0a] text-emerald-400'
                      : isActive
                      ? 'border-[#4E85BF] bg-[#4E85BF] text-white shadow-lg shadow-[#4E85BF]/40 scale-110'
                      : 'border-[#1f1f1f] bg-[#141414] text-[#878787]'
                  }`}
                >
                  {isCompleted ? (
                    <CheckCircle className="h-4 w-4" />
                  ) : isActive ? (
                    <Clock className="h-4 w-4 animate-pulse" />
                  ) : (
                    <span className="font-mono text-xs">{idx + 1}</span>
                  )}
                </div>

                {/* Timeline Card */}
                <div className="glass-card p-6 rounded-2xl border border-white/10 group-hover:border-[#89AACC]/40 transition-colors">
                  <div className="flex flex-wrap items-center justify-between gap-2 mb-2">
                    <h3 className="text-lg font-semibold text-white group-hover:text-gradient">
                      {item.stage}
                    </h3>
                    <span
                      className={`text-[10px] uppercase font-mono px-3 py-1 rounded-full ${
                        isCompleted
                          ? 'bg-emerald-950/60 text-emerald-400 border border-emerald-800/40'
                          : isActive
                          ? 'bg-[#4E85BF]/20 text-[#89AACC] border border-[#4E85BF]/40'
                          : 'bg-[#1f1f1f] text-[#878787]'
                      }`}
                    >
                      {item.status}
                    </span>
                  </div>
                  <p className="text-xs text-[#878787] leading-relaxed">
                    {item.desc}
                  </p>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
};
