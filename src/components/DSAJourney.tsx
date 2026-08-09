import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { ArrowUpRight, Binary, Code2, Play, RefreshCw, Terminal } from 'lucide-react';
import { profile } from '../data/profile';
import { dsaTopics, practicedProblemTypes } from '../data/skills';

// Interactive Matrix Traversal Visualizer Demo
const initialMatrix = [
  [1, 2, 3, 4],
  [5, 6, 7, 8],
  [9, 10, 11, 12],
  [13, 14, 15, 16],
];

export const DSAJourney: React.FC = () => {
  const [activeCell, setActiveCell] = useState<{ r: number; c: number } | null>({ r: 0, c: 0 });
  const [traversalType, setTraversalType] = useState<'spiral' | 'wave'>('spiral');
  const [isSimulating, setIsSimulating] = useState(false);
  const [highlightedPath, setHighlightedPath] = useState<string[]>([]);

  const runMatrixSimulation = () => {
    if (isSimulating) return;
    setIsSimulating(true);
    setHighlightedPath([]);

    // Generate path sequence
    let sequence: { r: number; c: number }[] = [];

    if (traversalType === 'wave') {
      // Wave print traversal column by column
      for (let c = 0; c < 4; c++) {
        if (c % 2 === 0) {
          for (let r = 0; r < 4; r++) sequence.push({ r, c });
        } else {
          for (let r = 3; r >= 0; r--) sequence.push({ r, c });
        }
      }
    } else {
      // Spiral traversal
      let top = 0, bottom = 3, left = 0, right = 3;
      while (top <= bottom && left <= right) {
        for (let i = left; i <= right; i++) sequence.push({ r: top, c: i });
        top++;
        for (let i = top; i <= bottom; i++) sequence.push({ r: i, c: right });
        right--;
        if (top <= bottom) {
          for (let i = right; i >= left; i--) sequence.push({ r: bottom, c: i });
          bottom--;
        }
        if (left <= right) {
          for (let i = bottom; i >= top; i--) sequence.push({ r: i, c: left });
          left++;
        }
      }
    }

    // Animate sequence step by step
    sequence.forEach((pos, idx) => {
      setTimeout(() => {
        setActiveCell(pos);
        setHighlightedPath(prev => [...prev, `${pos.r}-${pos.c}`]);
        if (idx === sequence.length - 1) {
          setIsSimulating(false);
        }
      }, idx * 250);
    });
  };

  return (
    <section id="dsa" className="relative w-full py-24 px-6 border-b border-[#1f1f1f]">
      <div className="mx-auto max-w-6xl">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="mb-16"
        >
          <div className="flex items-center space-x-2 text-xs uppercase tracking-widest text-[#89AACC] font-mono mb-2">
            <Binary className="h-4 w-4" />
            <span>03 // ALGORITHMIC DISCIPLINE</span>
          </div>
          <h2 className="font-serif text-4xl italic font-normal tracking-tight sm:text-6xl text-white">
            I don't just write code. I solve problems.
          </h2>
          <p className="mt-4 max-w-2xl text-base text-[#878787]">
            Strengthening computational logic, memory awareness, and dynamic optimization using C++ following Love Babbar DSA series and LeetCode.
          </p>
        </motion.div>

        {/* Highlight Stats Row */}
        <div className="grid grid-cols-1 gap-6 sm:grid-cols-3 mb-16">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="glass-card p-8 rounded-3xl text-center flex flex-col items-center justify-center border border-white/10"
          >
            <span className="font-serif text-6xl italic font-bold text-gradient mb-2">
              {profile.leetcode.problemsSolved}
            </span>
            <span className="text-xs uppercase tracking-widest text-white font-medium">Problems Solved</span>
            <span className="text-[11px] text-[#878787] mt-1">Actively practicing on LeetCode</span>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="glass-card p-8 rounded-3xl text-center flex flex-col items-center justify-center border border-white/10"
          >
            <span className="font-serif text-5xl italic font-bold text-white mb-2">
              {profile.leetcode.primaryLanguage}
            </span>
            <span className="text-xs uppercase tracking-widest text-[#89AACC] font-medium">Primary DSA Language</span>
            <span className="text-[11px] text-[#878787] mt-1">Arrays, Pointers, Matrices, STL</span>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.3 }}
            className="glass-card p-8 rounded-3xl text-center flex flex-col items-center justify-center border border-white/10"
          >
            <span className="font-serif text-6xl italic font-bold text-[#4E85BF] mb-2">
              ∞
            </span>
            <span className="text-xs uppercase tracking-widest text-white font-medium">Problems Ahead</span>
            <span className="text-[11px] text-[#878787] mt-1">Ongoing Learning Journey</span>
          </motion.div>
        </div>

        {/* Interactive Matrix Visualizer & Problem Types */}
        <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 items-start">
          
          {/* Interactive Matrix Visualizer Widget */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="lg:col-span-6 glass-card p-6 sm:p-8 rounded-3xl border border-white/10"
          >
            <div className="flex items-center justify-between mb-6">
              <div className="flex items-center space-x-2">
                <Code2 className="h-5 w-5 text-[#89AACC]" />
                <h3 className="text-lg font-semibold text-white">2D Matrix Traversal Simulation</h3>
              </div>
              <span className="text-xs font-mono text-[#89AACC] bg-[#1f1f1f] px-2.5 py-1 rounded-full">
                Interactive Demo
              </span>
            </div>

            <p className="text-xs text-[#878787] mb-6">
              Select an algorithm traversal mode below and click <strong>Simulate</strong> to see real-time array memory index visiting.
            </p>

            {/* Matrix Grid */}
            <div className="grid grid-cols-4 gap-3 mb-6 p-4 bg-[#0a0a0a] rounded-2xl border border-white/5">
              {initialMatrix.map((row, r) =>
                row.map((val, c) => {
                  const isCurrent = activeCell?.r === r && activeCell?.c === c;
                  const isVisited = highlightedPath.includes(`${r}-${c}`);
                  return (
                    <motion.div
                      key={`${r}-${c}`}
                      animate={{
                        scale: isCurrent ? 1.1 : 1,
                        backgroundColor: isCurrent
                          ? '#4E85BF'
                          : isVisited
                          ? '#1f2937'
                          : '#141414',
                      }}
                      className={`flex h-12 items-center justify-center rounded-xl font-mono text-sm font-semibold transition-all border ${
                        isCurrent
                          ? 'border-white text-white shadow-lg shadow-[#4E85BF]/50 z-10'
                          : isVisited
                          ? 'border-[#4E85BF]/40 text-[#89AACC]'
                          : 'border-white/5 text-[#878787]'
                      }`}
                    >
                      {val}
                    </motion.div>
                  );
                })
              )}
            </div>

            {/* Simulation Controls */}
            <div className="flex flex-wrap items-center justify-between gap-4 pt-2 border-t border-white/5">
              <div className="flex items-center space-x-2">
                <button
                  onClick={() => setTraversalType('spiral')}
                  className={`px-3 py-1.5 text-xs font-mono rounded-lg transition-all ${
                    traversalType === 'spiral'
                      ? 'bg-[#4E85BF] text-white'
                      : 'bg-[#1f1f1f] text-[#878787] hover:text-white'
                  }`}
                >
                  Spiral Traversal
                </button>
                <button
                  onClick={() => setTraversalType('wave')}
                  className={`px-3 py-1.5 text-xs font-mono rounded-lg transition-all ${
                    traversalType === 'wave'
                      ? 'bg-[#4E85BF] text-white'
                      : 'bg-[#1f1f1f] text-[#878787] hover:text-white'
                  }`}
                >
                  Wave Print
                </button>
              </div>

              <button
                onClick={runMatrixSimulation}
                disabled={isSimulating}
                className="flex items-center space-x-2 rounded-full bg-accent-gradient px-4 py-2 text-xs font-semibold uppercase tracking-wider text-white disabled:opacity-50"
              >
                {isSimulating ? <RefreshCw className="h-3.5 w-3.5 animate-spin" /> : <Play className="h-3.5 w-3.5" />}
                <span>{isSimulating ? 'Running...' : 'Simulate'}</span>
              </button>
            </div>
          </motion.div>

          {/* DSA Topics & Practiced Problem Patterns */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="lg:col-span-6 flex flex-col space-y-6"
          >
            <div className="glass-card p-6 sm:p-8 rounded-3xl border border-white/10">
              <h3 className="text-lg font-semibold text-white mb-4">Core Concepts & Algorithms</h3>
              <div className="flex flex-wrap gap-2 mb-6">
                {dsaTopics.map((topic) => (
                  <span
                    key={topic}
                    className="rounded-lg bg-[#1f1f1f] px-3 py-1.5 text-xs text-[#f5f5f5] border border-white/5"
                  >
                    {topic}
                  </span>
                ))}
              </div>

              <h4 className="text-xs uppercase tracking-widest text-[#89AACC] font-mono mb-3">
                Practiced LeetCode & Matrix Problems
              </h4>
              <div className="flex flex-wrap gap-2">
                {practicedProblemTypes.map((prob) => (
                  <span
                    key={prob}
                    className="rounded-lg border border-[#4E85BF]/30 bg-[#4E85BF]/10 px-3 py-1 text-xs text-[#89AACC]"
                  >
                    {prob}
                  </span>
                ))}
              </div>
            </div>

            {/* LeetCode Profile CTA */}
            <div className="glass-card p-6 rounded-2xl border border-white/10 flex items-center justify-between">
              <div>
                <h4 className="text-white font-medium text-sm mb-1">One problem at a time.</h4>
                <p className="text-xs text-[#878787]">
                  Consistent DSA practice on LeetCode with C++.
                </p>
              </div>
              <a
                href={profile.leetcode.url && !profile.leetcode.url.startsWith('[') ? profile.leetcode.url : profile.github}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center space-x-2 rounded-full border border-white/10 bg-[#0a0a0a] px-4 py-2 text-xs uppercase tracking-wider text-white hover:border-[#4E85BF] transition-all"
              >
                <span>View LeetCode</span>
                <ArrowUpRight className="h-3.5 w-3.5 text-[#89AACC]" />
              </a>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};
