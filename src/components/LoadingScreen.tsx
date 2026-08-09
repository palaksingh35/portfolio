import React, { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

interface LoadingScreenProps {
  onComplete: () => void;
}

const words = ["Learn", "Build", "Create"];

export const LoadingScreen: React.FC<LoadingScreenProps> = ({ onComplete }) => {
  const [count, setCount] = useState(0);
  const [wordIndex, setWordIndex] = useState(0);
  const [isFinished, setIsFinished] = useState(false);

  useEffect(() => {
    const duration = 2700; // 2700ms requirement
    const intervalTime = 27; // step every 27ms
    const totalSteps = 100;
    let currentStep = 0;

    const timer = setInterval(() => {
      currentStep += 1;
      setCount(currentStep);

      // Rotate words at intervals
      if (currentStep === 30) setWordIndex(1);
      if (currentStep === 65) setWordIndex(2);

      if (currentStep >= totalSteps) {
        clearInterval(timer);
        setTimeout(() => {
          setIsFinished(true);
          setTimeout(() => {
            onComplete();
          }, 400); // 400ms delay reveal
        }, 200);
      }
    }, intervalTime);

    return () => clearInterval(timer);
  }, [onComplete]);

  return (
    <AnimatePresence>
      {!isFinished && (
        <motion.div
          exit={{ opacity: 0, y: -20 }}
          transition={{ duration: 0.5, ease: [0.76, 0, 0.24, 1] }}
          className="fixed inset-0 z-50 flex flex-col items-center justify-between bg-[#0a0a0a] px-6 py-12 text-[#f5f5f5]"
        >
          {/* Top Logo / Monogram */}
          <div className="flex w-full max-w-6xl items-center justify-between">
            <span className="font-serif text-2xl italic tracking-wider text-gradient font-bold">PS</span>
            <span className="text-xs uppercase tracking-widest text-[#878787]">Palak Singh • Portfolio</span>
          </div>

          {/* Center Rotating Words & Counter */}
          <div className="flex flex-col items-center justify-center text-center">
            <div className="h-16 overflow-hidden sm:h-24">
              <AnimatePresence mode="wait">
                <motion.span
                  key={words[wordIndex]}
                  initial={{ y: 40, opacity: 0 }}
                  animate={{ y: 0, opacity: 1 }}
                  exit={{ y: -40, opacity: 0 }}
                  transition={{ duration: 0.35, ease: "easeOut" }}
                  className="block font-serif text-5xl italic font-normal tracking-tight sm:text-7xl md:text-8xl"
                >
                  {words[wordIndex]}
                </motion.span>
              </AnimatePresence>
            </div>
            
            <p className="mt-4 text-xs tracking-widest text-[#878787] uppercase">
              2nd-Year Computer Science Student
            </p>
          </div>

          {/* Bottom Counter & Progress Bar */}
          <div className="w-full max-w-xl">
            <div className="mb-3 flex items-center justify-between text-xs tracking-widest text-[#878787]">
              <span>INITIALIZING SYSTEM</span>
              <span className="font-mono text-sm text-[#f5f5f5] font-semibold">
                {String(count).padStart(3, '0')} %
              </span>
            </div>
            <div className="h-[2px] w-full overflow-hidden bg-[#1f1f1f] rounded-full">
              <motion.div
                className="h-full bg-accent-gradient"
                initial={{ width: '0%' }}
                animate={{ width: `${count}%` }}
                transition={{ ease: "linear" }}
              />
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};
