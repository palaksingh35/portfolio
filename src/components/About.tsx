import React from 'react';
import { motion } from 'framer-motion';
import { BookOpen, Code2, Cpu, GraduationCap, Sparkles, Target } from 'lucide-react';
import { profile } from '../data/profile';

export const About: React.FC = () => {
  return (
    <section id="about" className="relative w-full py-24 px-6 border-b border-[#1f1f1f]">
      <div className="mx-auto max-w-6xl">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="mb-16"
        >
          <div className="flex items-center space-x-2 text-xs uppercase tracking-widest text-[#89AACC] font-mono mb-2">
            <Sparkles className="h-4 w-4" />
            <span>01 // PERSPECTIVE</span>
          </div>
          <h2 className="font-serif text-4xl italic font-normal tracking-tight sm:text-6xl text-white">
            A little about me.
          </h2>
        </motion.div>

        {/* Grid Layout */}
        <div className="grid grid-cols-1 gap-8 md:grid-cols-12">
          {/* Main Story Narrative */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="md:col-span-7 flex flex-col justify-between space-y-6 glass-card p-8 rounded-3xl"
          >
            <div className="space-y-5 text-base text-[#878787] leading-relaxed">
              <p className="text-lg text-white font-light">
                I'm a <strong className="text-gradient font-semibold">2nd-year Computer Science student</strong> passionate about building software and solving core algorithmic problems.
              </p>
              <p>
                My programming journey started with C and C++, which quickly became my primary tools for understanding data structures, memory management, and algorithmic thinking. I use C++ daily to solve problem-solving challenges on LeetCode.
              </p>
              <p>
                Parallel to algorithms, I'm actively exploring modern web development — following structured learning resources like Code With Harry and progressively moving from HTML/CSS fundamentals into React, APIs, and Full-Stack development.
              </p>
              <p className="text-sm italic text-white/80 border-l-2 border-[#4E85BF] pl-4 py-1">
                "I believe software development is best learned by actively building, breaking, understanding, and iterating."
              </p>
            </div>

            <div className="pt-4 border-t border-white/5 flex flex-wrap gap-3">
              <span className="rounded-full bg-[#1f1f1f] px-3.5 py-1 text-xs text-[#89AACC]">CS Undergrad '26</span>
              <span className="rounded-full bg-[#1f1f1f] px-3.5 py-1 text-xs text-[#89AACC]">C++ DSA Practitioner</span>
              <span className="rounded-full bg-[#1f1f1f] px-3.5 py-1 text-xs text-[#89AACC]">Web Dev Enthusiast</span>
            </div>
          </motion.div>

          {/* Core Pillars / Mindset Cards */}
          <div className="md:col-span-5 flex flex-col space-y-4">
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: 0.2 }}
              className="glass-card p-6 rounded-2xl flex items-start space-x-4"
            >
              <div className="p-3 rounded-xl bg-accent-gradient/10 border border-[#89AACC]/20 text-[#89AACC]">
                <GraduationCap className="h-6 w-6" />
              </div>
              <div>
                <h3 className="text-white font-medium text-base mb-1">Continuous Student</h3>
                <p className="text-xs text-[#878787] leading-relaxed">
                  Focusing on core CS fundamentals, OOP, matrices, algorithms, and modular design principles.
                </p>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: 0.3 }}
              className="glass-card p-6 rounded-2xl flex items-start space-x-4"
            >
              <div className="p-3 rounded-xl bg-accent-gradient/10 border border-[#89AACC]/20 text-[#89AACC]">
                <Code2 className="h-6 w-6" />
              </div>
              <div>
                <h3 className="text-white font-medium text-base mb-1">DSA & Problem Solving</h3>
                <p className="text-xs text-[#878787] leading-relaxed">
                  50+ LeetCode problems solved with C++. Learning optimization, recursion, and search patterns.
                </p>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: 0.4 }}
              className="glass-card p-6 rounded-2xl flex items-start space-x-4"
            >
              <div className="p-3 rounded-xl bg-accent-gradient/10 border border-[#89AACC]/20 text-[#89AACC]">
                <Target className="h-6 w-6" />
              </div>
              <div>
                <h3 className="text-white font-medium text-base mb-1">Target: Full-Stack</h3>
                <p className="text-xs text-[#878787] leading-relaxed">
                  Building frontends with React & Tailwind, connecting APIs, and expanding backend knowledge.
                </p>
              </div>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
};
