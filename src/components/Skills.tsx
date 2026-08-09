import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { CheckCircle2, Flame, Layers, Sparkles } from 'lucide-react';
import { skillsData } from '../data/skills';

export const Skills: React.FC = () => {
  const [activeTab, setActiveTab] = useState<'all' | 'comfortable' | 'learning'>('all');

  return (
    <section id="skills" className="relative w-full py-24 px-6 border-b border-[#1f1f1f] bg-[#0d0d0d]">
      <div className="mx-auto max-w-6xl">
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-end md:justify-between mb-16">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <div className="flex items-center space-x-2 text-xs uppercase tracking-widest text-[#89AACC] font-mono mb-2">
              <Layers className="h-4 w-4" />
              <span>02 // CAPABILITIES</span>
            </div>
            <h2 className="font-serif text-4xl italic font-normal tracking-tight sm:text-6xl text-white">
              Skills & Learning Stack
            </h2>
          </motion.div>

          {/* Filter Pills */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="mt-6 md:mt-0 flex items-center space-x-2 rounded-full border border-white/10 bg-[#141414] p-1.5"
          >
            <button
              onClick={() => setActiveTab('all')}
              className={`rounded-full px-4 py-1.5 text-xs uppercase tracking-wider transition-all ${
                activeTab === 'all'
                  ? 'bg-accent-gradient font-semibold text-white'
                  : 'text-[#878787] hover:text-white'
              }`}
            >
              All Stack
            </button>
            <button
              onClick={() => setActiveTab('comfortable')}
              className={`rounded-full px-4 py-1.5 text-xs uppercase tracking-wider transition-all ${
                activeTab === 'comfortable'
                  ? 'bg-accent-gradient font-semibold text-white'
                  : 'text-[#878787] hover:text-white'
              }`}
            >
              Comfortable With
            </button>
            <button
              onClick={() => setActiveTab('learning')}
              className={`rounded-full px-4 py-1.5 text-xs uppercase tracking-wider transition-all ${
                activeTab === 'learning'
                  ? 'bg-accent-gradient font-semibold text-white'
                  : 'text-[#878787] hover:text-white'
              }`}
            >
              Currently Learning
            </button>
          </motion.div>
        </div>

        {/* Skill Category Grid */}
        <div className="grid grid-cols-1 gap-8 md:grid-cols-2">
          {skillsData.map((category, idx) => (
            <motion.div
              key={category.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: idx * 0.1 }}
              className="glass-card rounded-3xl p-8 flex flex-col justify-between"
            >
              <div>
                <div className="flex items-center justify-between mb-3">
                  <h3 className="text-xl font-semibold text-white">{category.title}</h3>
                  <span className="text-xs font-mono text-[#878787] uppercase">Category 0{idx + 1}</span>
                </div>
                <p className="text-xs text-[#878787] mb-6">{category.description}</p>

                {/* Comfortable With Sub-list */}
                {(activeTab === 'all' || activeTab === 'comfortable') && (
                  <div className="mb-6">
                    <div className="flex items-center space-x-2 text-xs uppercase tracking-widest text-[#89AACC] font-mono mb-3">
                      <CheckCircle2 className="h-3.5 w-3.5 text-emerald-400" />
                      <span>Comfortable With</span>
                    </div>
                    <div className="flex flex-wrap gap-2">
                      {category.comfortableWith.map((skill) => (
                        <span
                          key={skill}
                          className="rounded-xl border border-white/10 bg-[#1f1f1f]/80 px-3.5 py-1.5 text-xs font-medium text-white transition-all hover:border-[#89AACC] hover:scale-105"
                        >
                          {skill}
                        </span>
                      ))}
                    </div>
                  </div>
                )}

                {/* Currently Learning Sub-list */}
                {(activeTab === 'all' || activeTab === 'learning') && (
                  <div>
                    <div className="flex items-center space-x-2 text-xs uppercase tracking-widest text-[#4E85BF] font-mono mb-3">
                      <Flame className="h-3.5 w-3.5 text-amber-400 animate-pulse" />
                      <span>Currently Learning</span>
                    </div>
                    <div className="flex flex-wrap gap-2">
                      {category.currentlyLearning.map((skill) => (
                        <span
                          key={skill}
                          className="rounded-xl border border-[#4E85BF]/30 bg-[#4E85BF]/10 px-3.5 py-1.5 text-xs font-medium text-[#89AACC] transition-all hover:border-[#4E85BF]"
                        >
                          {skill}
                        </span>
                      ))}
                    </div>
                  </div>
                )}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};
