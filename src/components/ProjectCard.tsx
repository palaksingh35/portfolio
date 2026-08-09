import React from 'react';
import { motion } from 'framer-motion';
import { ArrowUpRight, Github } from 'lucide-react';
import { Project } from '../data/projects';

interface ProjectCardProps {
  project: Project;
  index: number;
}

export const ProjectCard: React.FC<ProjectCardProps> = ({ project, index }) => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5, delay: index * 0.1 }}
      className="group relative flex flex-col justify-between overflow-hidden rounded-3xl border border-white/10 bg-[#141414]/70 p-6 sm:p-8 backdrop-blur-md transition-all duration-300 hover:border-[#89AACC]/40 hover:shadow-2xl hover:shadow-[#4E85BF]/10"
    >
      <div>
        {/* Project Thumbnail Image */}
        <div className="relative mb-6 h-48 sm:h-56 w-full overflow-hidden rounded-2xl bg-[#0a0a0a]">
          <img
            src={project.image}
            alt={project.title}
            className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
            loading="lazy"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-[#141414] via-transparent to-transparent opacity-80" />
          
          <span className="absolute top-3 left-3 rounded-full bg-[#0a0a0a]/80 px-3 py-1 font-mono text-[10px] uppercase tracking-wider text-[#89AACC] backdrop-blur-md border border-white/10">
            {project.category}
          </span>
        </div>

        {/* Title & Description */}
        <h3 className="font-serif text-2xl italic font-normal text-white group-hover:text-gradient transition-colors mb-3">
          {project.title}
        </h3>
        <p className="text-xs text-[#878787] leading-relaxed mb-6">
          {project.description}
        </p>
      </div>

      <div>
        {/* Tech Stack Pills */}
        <div className="flex flex-wrap gap-1.5 mb-6">
          {project.technologies.map((tech) => (
            <span
              key={tech}
              className="rounded-lg bg-[#1f1f1f] px-2.5 py-1 text-[11px] font-mono text-[#878787]"
            >
              {tech}
            </span>
          ))}
        </div>

        {/* Action Links */}
        <div className="flex items-center space-x-3 pt-4 border-t border-white/5">
          {project.github && (
            <a
              href={project.github}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center space-x-1.5 rounded-full border border-white/10 bg-[#0a0a0a] px-3.5 py-1.5 text-xs text-[#f5f5f5] hover:border-white/30 transition-colors"
            >
              <Github className="h-3.5 w-3.5" />
              <span>Source</span>
            </a>
          )}
          {project.live && (
            <a
              href={project.live}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center space-x-1.5 rounded-full bg-accent-gradient px-3.5 py-1.5 text-xs font-semibold text-white transition-transform hover:scale-105"
            >
              <span>Live Demo</span>
              <ArrowUpRight className="h-3.5 w-3.5" />
            </a>
          )}
        </div>
      </div>
    </motion.div>
  );
};
