import {MotionConfig} from 'motion/react';
import React from 'react';
import {CeremonialCard} from './components/CeremonialCard';
import {FloatingGoldenMotes} from './components/OrnamentalMotifs';

export function App() {
  return (
    <MotionConfig reducedMotion="user">
      <main className="min-h-screen bg-damask-emerald text-[#F5F2E8] relative overflow-x-hidden flex items-center justify-center py-8 sm:py-12 px-4 sm:px-6">
        <FloatingGoldenMotes />
        <div className="relative z-10 w-full max-w-[660px] mx-auto">
          <CeremonialCard />
        </div>
      </main>
    </MotionConfig>
  );
}

export default App;
