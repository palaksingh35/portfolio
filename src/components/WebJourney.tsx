import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { ArrowDown, Code, Globe, Sparkles, Terminal } from 'lucide-react';

const webProgression = [
  { step: 'HTML', status: 'Comfortable', desc: 'Semantic structure, accessibility, document hierarchy' },
  { step: 'CSS', status: 'Comfortable', desc: 'Flexbox, Grid, CSS Variables, Responsive layouts, Animations' },
  { step: 'JavaScript', status: 'Comfortable', desc: 'ES6+, Async/Await, DOM Manipulation, Promises, Event Loop' },
  { step: 'React', status: 'Currently Learning', desc: 'Components, Hooks, State management, Props, Dynamic UI' },
  { step: 'APIs', status: 'Currently Learning', desc: 'REST APIs, Fetch/Axios, JSON parsing, Async integration' },
  { step: 'Backend', status: 'Upcoming Target', desc: 'Server fundamentals, Node.js, Express, Databases' },
  { step: 'Full-Stack', status: 'Long-term Goal', desc: 'End-to-end full-stack software development' },
];

const codeSnippets: Record<string, string> = {
  HTML: `<!-- Semantic HTML Structure -->
<main class="portfolio">
  <header>
    <h1>Palak Singh</h1>
    <p>Computer Science Student</p>
  </header>
</main>`,
  CSS: `/* Custom CSS Glassmorphism */
.glass-card {
  background: rgba(20, 20, 20, 0.6);
  backdrop-filter: blur(12px);
  border: 1px solid rgba(255, 255, 255, 0.08);
}`,
  JavaScript: `// ES6 Async Data Fetching
async function fetchRepositories(user) {
  const res = await fetch(\`https://api.github.com/users/\${user}\`);
  const data = await res.json();
  return data;
}`,
  React: `// React Component with State
export function SkillBadge({ name, level }) {
  return (
    <span className="badge">
      {name} • {level}
    </span>
  );
}`,
  APIs: `// Rest API Request Handling
const response = await fetch('/api/projects');
if (response.ok) {
  const projects = await response.json();
}`,
  Backend: `// Express.js Server Handler (Target)
app.get('/api/status', (req, res) => {
  res.json({ status: 'Building full-stack skills' });
});`,
  'Full-Stack': `// Full-Stack Architecture
Frontend (React) <---> REST/GraphQL APIs <---> Backend (Node/DB)`,
};

export const WebJourney: React.FC = () => {
  const [selectedStep, setSelectedStep] = useState<string>('React');

  const currentSnippet = codeSnippets[selectedStep] || codeSnippets['React'];
  const currentStepData = webProgression.find(p => p.step === selectedStep);

  return (
    <section id="web" className="relative w-full py-24 px-6 border-b border-[#1f1f1f] bg-[#0d0d0d]">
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
            <Globe className="h-4 w-4" />
            <span>04 // WEB DEVELOPMENT PATHWAY</span>
          </div>
          <h2 className="font-serif text-4xl italic font-normal tracking-tight sm:text-6xl text-white">
            From fundamentals to full-stack.
          </h2>
          <p className="mt-4 max-w-2xl text-base text-[#878787]">
            Following progressive learning resources (including Code With Harry) to expand beyond terminal applications into modern full-stack web engineering.
          </p>
        </motion.div>

        {/* Visual Progression & Code Visualizer */}
        <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 items-start">
          
          {/* Progression Flowchart Steps */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="lg:col-span-5 flex flex-col space-y-3"
          >
            {webProgression.map((item, idx) => {
              const isSelected = selectedStep === item.step;
              const isComfortable = item.status === 'Comfortable';
              const isLearning = item.status === 'Currently Learning';

              return (
                <React.Fragment key={item.step}>
                  <div
                    onClick={() => setSelectedStep(item.step)}
                    className={`group flex items-center justify-between p-4 rounded-2xl cursor-pointer border transition-all ${
                      isSelected
                        ? 'border-[#4E85BF] bg-[#141414] shadow-lg shadow-[#4E85BF]/10 scale-[1.02]'
                        : 'border-white/5 bg-[#0a0a0a] hover:border-white/20'
                    }`}
                  >
                    <div className="flex items-center space-x-3">
                      <div
                        className={`flex h-8 w-8 items-center justify-center rounded-xl font-mono text-xs font-bold ${
                          isSelected
                            ? 'bg-accent-gradient text-white'
                            : isComfortable
                            ? 'bg-[#1f1f1f] text-[#89AACC]'
                            : isLearning
                            ? 'bg-[#4E85BF]/20 text-[#89AACC]'
                            : 'bg-[#1f1f1f]/50 text-[#878787]'
                        }`}
                      >
                        0{idx + 1}
                      </div>
                      <div>
                        <h4 className="text-sm font-semibold text-white group-hover:text-gradient">
                          {item.step}
                        </h4>
                        <p className="text-[11px] text-[#878787]">{item.desc}</p>
                      </div>
                    </div>

                    <span
                      className={`text-[10px] uppercase font-mono px-2.5 py-1 rounded-full ${
                        isComfortable
                          ? 'bg-emerald-950/60 text-emerald-400 border border-emerald-800/40'
                          : isLearning
                          ? 'bg-amber-950/60 text-amber-400 border border-amber-800/40'
                          : 'bg-[#1f1f1f] text-[#878787]'
                      }`}
                    >
                      {item.status}
                    </span>
                  </div>

                  {idx < webProgression.length - 1 && (
                    <div className="flex justify-center my-0.5">
                      <ArrowDown className="h-4 w-4 text-[#878787]/40" />
                    </div>
                  )}
                </React.Fragment>
              );
            })}
          </motion.div>

          {/* Interactive Code / Editor Preview */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="lg:col-span-7 sticky top-28 glass-card p-6 sm:p-8 rounded-3xl border border-white/10"
          >
            <div className="flex items-center justify-between mb-4 pb-4 border-b border-white/5">
              <div className="flex items-center space-x-2">
                <div className="h-3 w-3 rounded-full bg-red-500/80" />
                <div className="h-3 w-3 rounded-full bg-amber-500/80" />
                <div className="h-3 w-3 rounded-full bg-emerald-500/80" />
                <span className="ml-2 font-mono text-xs text-[#878787]">
                  {selectedStep.toLowerCase().replace(/\s+/g, '-')}-learning-preview.ts
                </span>
              </div>
              <span className="text-xs uppercase font-mono text-[#89AACC]">
                {currentStepData?.status}
              </span>
            </div>

            <div className="mb-4">
              <h3 className="text-lg font-semibold text-white mb-1">
                {selectedStep} Focus
              </h3>
              <p className="text-xs text-[#878787]">
                {currentStepData?.desc}
              </p>
            </div>

            {/* Code Block */}
            <div className="relative rounded-2xl bg-[#0a0a0a] p-5 border border-white/5 font-mono text-xs text-[#f5f5f5] overflow-x-auto">
              <pre className="leading-relaxed">
                <code>{currentSnippet}</code>
              </pre>
            </div>

            <div className="mt-6 flex items-center justify-between pt-4 border-t border-white/5 text-xs text-[#878787]">
              <div className="flex items-center space-x-2">
                <Sparkles className="h-4 w-4 text-[#89AACC]" />
                <span>Learning Resource: Code With Harry Web Dev Course</span>
              </div>
              <span className="font-mono text-[11px] text-[#4E85BF]">
                Step {webProgression.findIndex(p => p.step === selectedStep) + 1} of 7
              </span>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};
