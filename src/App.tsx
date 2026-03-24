import React from 'react';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { FloatingHearts } from './components/FloatingHearts';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { About } from './components/About';
import { Memories } from './components/Memories';
import { Letters } from './components/Letters';
import { Timeline } from './components/Timeline';
import { Loves } from './components/Loves';
import { FinalMessage } from './components/FinalMessage';
import { Messages } from './components/Messages';
import { BakchodiBanner } from './components/BakchodiBanner';

const MainContent = () => (
  <>
    <Navbar />
    <BakchodiBanner />
    <main>
      <Hero />
      <About />
      <Memories />
      <Letters />
      <Loves />
      <Timeline />
      <FinalMessage />
    </main>
    <footer className="py-8 text-center bg-off-white text-gray-400 text-xs tracking-widest uppercase border-t border-blush/10">
      @ridhimakagaurav
    </footer>
  </>
);

export default function App() {
  return (
    <BrowserRouter>
      <div className="relative min-h-screen">
        <FloatingHearts />
        
        <Routes>
          <Route path="/" element={<MainContent />} />
          <Route path="/messages" element={<Messages />} />
        </Routes>
      </div>
    </BrowserRouter>
  );
}
