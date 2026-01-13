'use client';

import { useState, useEffect, useRef } from 'react';
import { useRouter } from 'next/navigation';
import { useAppContext } from '@/context/AppContext';

export default function UserAgeScreen() {
  const router = useRouter();
  const { state, dispatch } = useAppContext();
  const [age, setAge] = useState(18);
  const scrollerRef = useRef<HTMLDivElement>(null);

  const lastScrollTime = useRef(0);

  // Wheel Event Listener for Trackpad Scrolling
  useEffect(() => {
    const element = scrollerRef.current;
    if (!element) return;

    const handleWheel = (e: WheelEvent) => {
      e.preventDefault();

      const now = Date.now();

      // 1. Throttle: Limit updates to once every 100ms
      if (now - lastScrollTime.current < 100) return;

      // 2. Threshold: Ignore small movements (jitter/trackpad noise)
      if (Math.abs(e.deltaY) < 20) return;

      lastScrollTime.current = now;

      // Use deltaY to determine scroll direction
      if (e.deltaY > 0) {
        setAge(prev => prev + 1);
      } else if (e.deltaY < 0) {
        setAge(prev => Math.max(1, prev - 1));
      }
    };

    // Add passive: false to allow preventDefault()
    element.addEventListener('wheel', handleWheel, { passive: false });

    return () => {
      element.removeEventListener('wheel', handleWheel);
    };
  }, []);

  const handleContinue = () => {
    dispatch({
      type: 'SET_USER',
      payload: { ...state.user, age } as any
    });
    router.push('/onboarding/language');
  };

  return (
    <div className="min-h-screen w-full flex flex-col items-center justify-between p-6 bg-black relative overflow-hidden">

      {/* 🔮 Background Ambience */}
      <div className="absolute inset-0 z-0 pointer-events-none">
        <div className="absolute top-[-10%] right-[-10%] w-[70%] h-[70%] bg-blue-900/40 rounded-full blur-[120px] animate-pulse-slow"></div>
        <div className="absolute bottom-[-10%] left-[-10%] w-[70%] h-[70%] bg-purple-900/40 rounded-full blur-[120px] animate-pulse-slow delay-1000"></div>
      </div>

      {/* Progress Bar */}
      <div className="w-full max-w-sm flex gap-2 relative z-10 pt-4">
        <div className="h-1.5 flex-1 rounded-full bg-white/40"></div>
        <div className="h-1.5 flex-1 rounded-full bg-white/40"></div>
        <div className="h-1.5 flex-1 rounded-full bg-white/10"></div>
        <div className="h-1.5 flex-1 rounded-full bg-white/10"></div>
      </div>

      {/* Main Content */}
      <div className="flex-1 flex flex-col items-center justify-center w-full max-w-md relative z-10 space-y-8">

        <div className="text-center space-y-2">
          <h1 className="text-3xl md:text-4xl font-bold text-white">How old are you?</h1>
          <p className="text-white/50 text-sm md:text-base">We'll adapt the content to your level.</p>
        </div>

        {/* Age Picker Wheel Visual */}
        <div
          ref={scrollerRef}
          className="relative h-64 w-full flex items-center justify-center cursor-grab active:cursor-grabbing"
        >
          {/* Selection Highlight */}
          <div className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 h-20 w-32 bg-white/10 backdrop-blur-md rounded-2xl border border-purple-500/50 z-0 shadow-[0_0_20px_rgba(168,85,247,0.2)]"></div>

          <div className="flex flex-col items-center justify-center gap-2 z-10 w-full h-full select-none">
            {/* Top items */}
            <button onClick={() => setAge(Math.max(1, age - 2))} className="h-12 w-full flex items-center justify-center text-3xl font-bold text-white/5 hover:text-white/20 transition-all opacity-50">
              {age - 2 > 0 ? age - 2 : ''}
            </button>
            <button onClick={() => setAge(Math.max(1, age - 1))} className="h-14 w-full flex items-center justify-center text-4xl font-bold text-white/20 hover:text-white/40 transition-all">
              {age - 1 > 0 ? age - 1 : ''}
            </button>

            {/* Active Item */}
            <div className="h-20 w-full flex items-center justify-center text-6xl font-black text-white drop-shadow-[0_0_15px_rgba(168,85,247,0.5)] z-20">
              {age}
            </div>

            {/* Bottom items */}
            <button onClick={() => setAge(age + 1)} className="h-14 w-full flex items-center justify-center text-4xl font-bold text-white/20 hover:text-white/40 transition-all">
              {age + 1}
            </button>
            <button onClick={() => setAge(age + 2)} className="h-12 w-full flex items-center justify-center text-3xl font-bold text-white/5 hover:text-white/20 transition-all opacity-50">
              {age + 2}
            </button>
          </div>
        </div>
        {/* Feedback Badge */}
        <div className="px-4 py-2 rounded-full bg-white/5 border border-white/10 text-sm font-medium text-white/80">
          {age < 13 ? '🧒 Kids Mode' : age < 18 ? '🧑 Teen Mode' : '👨 Adult Mode'}
        </div>

      </div>

      {/* Footer Actions */}
      <div className="w-full max-w-md relative z-10">
        <button
          onClick={handleContinue}
          className="w-full py-4 rounded-2xl bg-white text-black font-bold text-lg hover:bg-gray-100 active:scale-[0.98] transition-all shadow-xl flex items-center justify-center gap-2"
        >
          Continue
          <span className="material-symbols-outlined">arrow_forward</span>
        </button>
      </div>

    </div>
  );
}
