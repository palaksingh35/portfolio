import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';

export const Marquee: React.FC = () => {
  const tickerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      if (tickerRef.current) {
        gsap.to(tickerRef.current, {
          xPercent: -50,
          duration: 35,
          ease: "none",
          repeat: -1,
        });
      }
    });

    return () => ctx.revert();
  }, []);

  const marqueeText = "BUILDING • LEARNING • SOLVING • CREATING • ";
  const repeatedText = Array(12).fill(marqueeText).join("");

  return (
    <div className="relative w-full overflow-hidden border-y border-[#1f1f1f] bg-[#141414]/50 py-4 backdrop-blur-md">
      <div className="flex whitespace-nowrap" ref={tickerRef}>
        <span className="font-serif text-xl italic font-normal tracking-widest text-[#878787] uppercase sm:text-2xl">
          {repeatedText}
        </span>
      </div>
    </div>
  );
};
