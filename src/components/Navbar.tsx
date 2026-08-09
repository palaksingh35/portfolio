import React, { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Menu, X, ArrowUpRight } from 'lucide-react';
import { profile } from '../data/profile';

const navItems = [
  { name: 'Home', href: '#home' },
  { name: 'About', href: '#about' },
  { name: 'Skills', href: '#skills' },
  { name: 'DSA', href: '#dsa' },
  { name: 'Web', href: '#web' },
  { name: 'Work', href: '#work' },
  { name: 'Journey', href: '#journey' },
  { name: 'Contact', href: '#contact' },
];

export const Navbar: React.FC = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState('home');

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 40);

      // Section intersection detection
      const sections = navItems.map(item => item.href.substring(1));
      const scrollPosition = window.scrollY + 200;

      for (const section of sections) {
        const element = document.getElementById(section);
        if (element) {
          const top = element.offsetTop;
          const height = element.offsetHeight;
          if (scrollPosition >= top && scrollPosition < top + height) {
            setActiveSection(section);
            break;
          }
        }
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleNavClick = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    e.preventDefault();
    setMobileMenuOpen(false);
    const target = document.querySelector(href);
    if (target) {
      target.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <>
      <header className="fixed top-0 left-0 right-0 z-40 flex justify-center p-4 sm:p-6 transition-all duration-300">
        <nav
          className={`flex items-center justify-between rounded-full px-5 py-3 transition-all duration-300 w-full max-w-4xl border ${
            isScrolled
              ? 'bg-[#141414]/85 backdrop-blur-md border-[#1f1f1f] shadow-2xl shadow-black/50'
              : 'bg-[#141414]/40 backdrop-blur-sm border-white/10'
          }`}
        >
          {/* Logo / Monogram */}
          <a
            href="#home"
            onClick={(e) => handleNavClick(e, '#home')}
            className="group flex items-center space-x-2 focus:outline-none"
          >
            <div className="flex h-9 w-9 items-center justify-center rounded-full bg-[#0a0a0a] border border-white/10 group-hover:border-[#4E85BF] transition-colors">
              <span className="font-serif text-lg italic font-bold text-gradient">PS</span>
            </div>
            <span className="hidden text-xs uppercase tracking-widest text-[#878787] sm:inline-block group-hover:text-white transition-colors">
              Palak Singh
            </span>
          </a>

          {/* Desktop Nav Links */}
          <div className="hidden items-center space-x-1 md:flex">
            {navItems.map((item) => {
              const isActive = activeSection === item.href.substring(1);
              return (
                <a
                  key={item.name}
                  href={item.href}
                  onClick={(e) => handleNavClick(e, item.href)}
                  className={`relative px-3 py-1.5 text-xs tracking-wider uppercase transition-colors rounded-full ${
                    isActive ? 'text-white font-medium' : 'text-[#878787] hover:text-white'
                  }`}
                >
                  {isActive && (
                    <motion.div
                      layoutId="activePill"
                      className="absolute inset-0 rounded-full bg-[#1f1f1f] border border-white/10"
                      transition={{ type: 'spring', stiffness: 380, damping: 30 }}
                    />
                  )}
                  <span className="relative z-10">{item.name}</span>
                </a>
              );
            })}
          </div>

          {/* Action CTA */}
          <div className="hidden sm:flex items-center space-x-3">
            <a
              href={profile.github}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center space-x-1 rounded-full border border-white/10 bg-[#0a0a0a] px-3.5 py-1.5 text-xs uppercase tracking-wider text-[#f5f5f5] hover:border-[#4E85BF] transition-all hover:scale-105"
            >
              <span>GitHub</span>
              <ArrowUpRight className="h-3.5 w-3.5 text-[#89AACC]" />
            </a>
          </div>

          {/* Mobile Menu Button */}
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="flex h-9 w-9 items-center justify-center rounded-full border border-white/10 bg-[#0a0a0a] text-[#f5f5f5] md:hidden focus:outline-none"
            aria-label="Toggle menu"
          >
            {mobileMenuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </nav>
      </header>

      {/* Mobile Drawer */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.2 }}
            className="fixed inset-x-0 top-20 z-30 mx-4 rounded-2xl border border-[#1f1f1f] bg-[#141414]/95 p-6 backdrop-blur-xl md:hidden"
          >
            <div className="flex flex-col space-y-4">
              {navItems.map((item) => (
                <a
                  key={item.name}
                  href={item.href}
                  onClick={(e) => handleNavClick(e, item.href)}
                  className="flex items-center justify-between border-b border-[#1f1f1f] pb-3 text-sm tracking-wider uppercase text-[#878787] hover:text-white transition-colors"
                >
                  <span>{item.name}</span>
                  <span className="font-serif text-xs italic text-[#4E85BF]">→</span>
                </a>
              ))}
              <a
                href={profile.github}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-2 flex items-center justify-center space-x-2 rounded-xl bg-accent-gradient py-3 text-center text-xs uppercase tracking-widest font-semibold text-white"
              >
                <span>View GitHub Profile</span>
                <ArrowUpRight className="h-4 w-4" />
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};
