import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { FolderGit2 } from 'lucide-react';
import { projectsData } from '../data/projects';
import { ProjectCard } from './ProjectCard';

export const SelectedWorks: React.FC = () => {
  const [filter, setFilter] = useState<'All' | 'C++ / DSA' | 'Web'>('All');

  const filteredProjects = projectsData.filter(
    (p) => filter === 'All' || p.category === filter
  );

  return (
    <section id="work" className="relative w-full py-24 px-6 border-b border-[#1f1f1f]">
      <div className="mx-auto max-w-6xl">
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end md:justify-between mb-16">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <div className="flex items-center space-x-2 text-xs uppercase tracking-widest text-[#89AACC] font-mono mb-2">
              <FolderGit2 className="h-4 w-4" />
              <span>05 // PROJECTS & CODE</span>
            </div>
            <h2 className="font-serif text-4xl italic font-normal tracking-tight sm:text-6xl text-white">
              Things I've built.
            </h2>
            <p className="mt-2 text-sm text-[#878787]">
              A collection of projects created while learning, experimenting and turning ideas into working software.
            </p>
          </motion.div>

          {/* Filter Pills */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="mt-6 md:mt-0 flex items-center space-x-2 rounded-full border border-white/10 bg-[#141414] p-1.5"
          >
            {(['All', 'C++ / DSA', 'Web'] as const).map((cat) => (
              <button
                key={cat}
                onClick={() => setFilter(cat)}
                className={`rounded-full px-4 py-1.5 text-xs uppercase tracking-wider transition-all ${
                  filter === cat
                    ? 'bg-accent-gradient font-semibold text-white'
                    : 'text-[#878787] hover:text-white'
                }`}
              >
                {cat}
              </button>
            ))}
          </motion.div>
        </div>

        {/* Bento Grid */}
        <div className="grid grid-cols-1 gap-8 md:grid-cols-2">
          {filteredProjects.map((project, idx) => (
            <ProjectCard key={project.id} project={project} index={idx} />
          ))}
        </div>
      </div>
    </section>
  );
};
