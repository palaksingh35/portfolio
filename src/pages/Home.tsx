import React from 'react';
import { Navbar } from '../components/Navbar';
import { Hero } from '../components/Hero';
import { Marquee } from '../components/Marquee';
import { About } from '../components/About';
import { Skills } from '../components/Skills';
import { DSAJourney } from '../components/DSAJourney';
import { WebJourney } from '../components/WebJourney';
import { SelectedWorks } from '../components/SelectedWorks';
import { JourneyTimeline } from '../components/JourneyTimeline';
import { Explorations } from '../components/Explorations';
import { GitHubShowcase } from '../components/GitHubShowcase';
import { Contact } from '../components/Contact';
import { Footer } from '../components/Footer';

export const Home: React.FC = () => {
  return (
    <div className="relative min-h-screen w-full bg-[#0a0a0a] text-[#f5f5f5] selection:bg-[#4E85BF] selection:text-white">
      <Navbar />
      <main>
        <Hero />
        <Marquee />
        <About />
        <Skills />
        <DSAJourney />
        <WebJourney />
        <SelectedWorks />
        <JourneyTimeline />
        <Explorations />
        <GitHubShowcase />
        <Contact />
      </main>
      <Footer />
    </div>
  );
};
