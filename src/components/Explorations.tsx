import React, { useEffect, useRef, useState } from 'react';
import { motion } from 'framer-motion';
import { Compass, Maximize2 } from 'lucide-react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Lightbox } from './Lightbox';

gsap.registerPlugin(ScrollTrigger);

const explorationsList = [
  {
    id: 'exp-1',
    title: 'Algorithmic Visual Geometry',
    category: 'Creative Experimentation',
    url: 'https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?q=80&w=1200&auto=format&fit=crop',
  },
  {
    id: 'exp-2',
    title: 'Code & Architecture Aesthetics',
    category: 'Technical Design',
    url: 'https://images.unsplash.com/photo-1550751827-4bd374c3f58b?q=80&w=1200&auto=format&fit=crop',
  },
  {
    id: 'exp-3',
    title: 'Data Structure Node Graphs',
    category: 'DSA Exploration',
    url: 'https://images.unsplash.com/photo-1526374965328-7f61d4dc18c5?q=80&w=1200&auto=format&fit=crop',
  },
  {
    id: 'exp-4',
    title: 'Dark Mode Glass UI Motion',
    category: 'Frontend Craft',
    url: 'https://images.unsplash.com/photo-1507238691740-187a5b1d37b8?q=80&w=1200&auto=format&fit=crop',
  },
  {
    id: 'exp-5',
    title: 'Minimalist Terminal Interfaces',
    category: 'Developer Experience',
    url: 'https://images.unsplash.com/photo-1555066931-4365d14bab8c?q=80&w=1200&auto=format&fit=crop',
  },
  {
    id: 'exp-6',
    title: 'Abstract Digital Landscapes',
    category: 'Creative Exploration',
    url: 'https://images.unsplash.com/photo-1634017839464-5c339ebe3cb4?q=80&w=1200&auto=format&fit=crop',
  },
];

export const Explorations: React.FC = () => {
  const sectionRef = useRef<HTMLDivElement>(null);
  const col1Ref = useRef<HTMLDivElement>(null);
  const col2Ref = useRef<HTMLDivElement>(null);
  const [activeLightbox, setActiveLightbox] = useState<typeof explorationsList[0] | null>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      if (col1Ref.current && col2Ref.current && sectionRef.current) {
        gsap.fromTo(
          col1Ref.current,
          { y: 0 },
          {
            y: -100,
            ease: 'none',
            scrollTrigger: {
              trigger: sectionRef.current,
              start: 'top bottom',
              end: 'bottom top',
              scrub: 1,
            },
          }
        );

        gsap.fromTo(
          col2Ref.current,
          { y: 0 },
          {
            y: 80,
            ease: 'none',
            scrollTrigger: {
              trigger: sectionRef.current,
              start: 'top bottom',
              end: 'bottom top',
              scrub: 1,
            },
          }
        );
      }
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <>
      <section ref={sectionRef} id="explorations" className="relative w-full py-24 px-6 border-b border-[#1f1f1f]">
        <div className="mx-auto max-w-6xl">
          {/* Header */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="mb-16 text-center max-w-2xl mx-auto"
          >
            <div className="inline-flex items-center space-x-2 text-xs uppercase tracking-widest text-[#89AACC] font-mono mb-2">
              <Compass className="h-4 w-4" />
              <span>07 // EXPLORATIONS & EXPERIMENTS</span>
            </div>
            <h2 className="font-serif text-4xl italic font-normal tracking-tight sm:text-6xl text-white mb-3">
              Curiosity doesn't stop at code.
            </h2>
            <p className="text-xs text-[#878787]">
              Visual experiments, architecture aesthetics, and creative explorations outside traditional coursework.
            </p>
          </motion.div>

          {/* 2-Column Parallax Grid */}
          <div className="grid grid-cols-1 gap-8 md:grid-cols-2">
            {/* Column 1 */}
            <div ref={col1Ref} className="flex flex-col space-y-8">
              {explorationsList.slice(0, 3).map((item) => (
                <div
                  key={item.id}
                  onClick={() => setActiveLightbox(item)}
                  className="group relative cursor-pointer overflow-hidden rounded-3xl border border-white/10 bg-[#141414]"
                >
                  <div className="relative h-72 sm:h-80 w-full overflow-hidden">
                    <img
                      src={item.url}
                      alt={item.title}
                      className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                      loading="lazy"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-[#0a0a0a] via-transparent to-transparent opacity-80" />
                  </div>
                  <div className="absolute bottom-0 inset-x-0 p-6 flex items-center justify-between">
                    <div>
                      <span className="font-mono text-[10px] uppercase tracking-widest text-[#89AACC]">
                        {item.category}
                      </span>
                      <h3 className="font-serif text-xl italic font-normal text-white group-hover:text-gradient">
                        {item.title}
                      </h3>
                    </div>
                    <div className="flex h-9 w-9 items-center justify-center rounded-full bg-[#0a0a0a]/80 text-white border border-white/10 group-hover:border-[#4E85BF] transition-colors">
                      <Maximize2 className="h-4 w-4" />
                    </div>
                  </div>
                </div>
              ))}
            </div>

            {/* Column 2 */}
            <div ref={col2Ref} className="flex flex-col space-y-8 md:pt-12">
              {explorationsList.slice(3, 6).map((item) => (
                <div
                  key={item.id}
                  onClick={() => setActiveLightbox(item)}
                  className="group relative cursor-pointer overflow-hidden rounded-3xl border border-white/10 bg-[#141414]"
                >
                  <div className="relative h-72 sm:h-80 w-full overflow-hidden">
                    <img
                      src={item.url}
                      alt={item.title}
                      className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                      loading="lazy"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-[#0a0a0a] via-transparent to-transparent opacity-80" />
                  </div>
                  <div className="absolute bottom-0 inset-x-0 p-6 flex items-center justify-between">
                    <div>
                      <span className="font-mono text-[10px] uppercase tracking-widest text-[#89AACC]">
                        {item.category}
                      </span>
                      <h3 className="font-serif text-xl italic font-normal text-white group-hover:text-gradient">
                        {item.title}
                      </h3>
                    </div>
                    <div className="flex h-9 w-9 items-center justify-center rounded-full bg-[#0a0a0a]/80 text-white border border-white/10 group-hover:border-[#4E85BF] transition-colors">
                      <Maximize2 className="h-4 w-4" />
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Lightbox Modal */}
      <Lightbox image={activeLightbox} onClose={() => setActiveLightbox(null)} />
    </>
  );
};
