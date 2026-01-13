'use client';

import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import { useAppContext } from '@/context/AppContext';

const loadingStages = [
  { id: 1, label: "Initializing AI Core", time: 1500 },
  { id: 2, label: "Calibrating Voice Profiles", time: 3500 },
  { id: 3, label: "Building Personal Syllabus", time: 5500 },
  { id: 4, label: "Syncing Learning Paths", time: 7500 },
  { id: 5, label: "Launching your experience", time: 9500 },
];

export default function LoadingScreen() {
  const router = useRouter();
  const { state, dispatch } = useAppContext();
  const [percent, setPercent] = useState(0);
  const [activeStage, setActiveStage] = useState(0);

  useEffect(() => {
    // Check if onboarding is already completed on mount
    if (state.user?.onboardingCompleted) {
      router.replace('/home');
      return;
    }

    // Slower progress: 10 seconds total
    const duration = 10000;
    const intervalTime = 50;
    const step = 100 / (duration / intervalTime);

    const progressInterval = setInterval(() => {
      setPercent(p => {
        if (p >= 100) {
          clearInterval(progressInterval);
          return 100;
        }
        return Math.min(100, p + step);
      });
    }, intervalTime);

    // Stage updates
    loadingStages.forEach((stage, index) => {
      setTimeout(() => {
        setActiveStage(index + 1);
      }, stage.time);
    });

    // Final Sync & Redirect
    const timer = setTimeout(async () => {
      const { syncUserProfile } = require('@/lib/user');

      if (state.user) {
        const finalUser = {
          ...state.user,
          onboardingCompleted: true
        };

        await syncUserProfile(finalUser);
        dispatch({ type: 'SET_USER', payload: finalUser });
      }

      // Use replace to prevent back button issues
      router.replace('/home');
    }, duration + 800);

    return () => {
      clearInterval(progressInterval);
      clearTimeout(timer);
    };
  }, [router, state.user, dispatch]);

  return (
    <div className="min-h-screen w-full flex flex-col items-center justify-center bg-[#050507] text-white relative overflow-hidden font-sans">

      {/* 🔮 Deep Space Background with Stars */}
      <div className="absolute inset-0 z-0 overflow-hidden">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,#1a1033_0%,#050507_100%)]"></div>

        {/* Animated Stars */}
        {[...Array(50)].map((_, i) => (
          <div
            key={i}
            className="absolute rounded-full bg-white animate-pulse"
            style={{
              width: Math.random() * 2 + 1 + 'px',
              height: Math.random() * 2 + 1 + 'px',
              top: Math.random() * 100 + '%',
              left: Math.random() * 100 + '%',
              opacity: Math.random(),
              animationDelay: Math.random() * 5 + 's',
              animationDuration: Math.random() * 3 + 2 + 's'
            }}
          ></div>
        ))}
      </div>

      <div className="relative z-10 w-full max-w-lg flex flex-col items-center">

        {/* 🌌 SOLAR SYSTEM ANIMATION */}
        <div className="relative w-72 h-72 mb-16 flex items-center justify-center">

          {/* Central Sun (Progress) */}
          <div className="relative z-20 w-32 h-32 rounded-full flex flex-col items-center justify-center bg-gradient-to-br from-purple-500 to-indigo-600 shadow-[0_0_60px_rgba(168,85,247,0.4)]">
            <span className="text-4xl font-black bg-clip-text text-transparent bg-gradient-to-b from-white to-white/60 leading-none">
              {Math.round(percent)}%
            </span>
            <span className="text-[10px] font-bold text-white/50 uppercase tracking-[0.2em] mt-2">Ready</span>

            {/* Sun Glow Flare */}
            <div className="absolute inset-0 rounded-full border border-white/20 animate-ping"></div>
          </div>

          {/* Orbits & Planets */}
          {/* Orbit 1: Inner */}
          <div className="absolute w-[200px] h-[200px] rounded-full border border-white/5 animate-[spin_8s_linear_infinite]">
            <div className="absolute -top-3 left-1/2 -translate-x-1/2 w-6 h-6 rounded-full bg-gradient-to-br from-pink-500 to-rose-500 shadow-[0_0_15px_rgba(244,63,94,0.5)] flex items-center justify-center">
              <span className="material-symbols-outlined text-[12px]">psychology</span>
            </div>
          </div>

          {/* Orbit 2: Middle */}
          <div className="absolute w-[280px] h-[280px] rounded-full border border-white/5 animate-[spin_12s_linear_infinite_reverse]">
            <div className="absolute top-1/2 -left-4 -translate-y-1/2 w-8 h-8 rounded-full bg-gradient-to-br from-blue-400 to-cyan-500 shadow-[0_0_20px_rgba(59,130,246,0.5)] flex items-center justify-center">
              <span className="material-symbols-outlined text-[16px]">keyboard_voice</span>
            </div>
          </div>

          {/* Orbit 3: Outer */}
          <div className="absolute w-[360px] h-[360px] rounded-full border border-white/5 animate-[spin_20s_linear_infinite]">
            <div className="absolute bottom-10 right-10 w-10 h-10 rounded-full bg-gradient-to-br from-emerald-400 to-teal-500 shadow-[0_0_25px_rgba(16,185,129,0.5)] flex items-center justify-center">
              <span className="material-symbols-outlined text-[20px]">menu_book</span>
            </div>
          </div>

          {/* Progress Orbital Particle (Always stays on current progress) */}
          <div
            className="absolute w-3 h-3 bg-white rounded-full shadow-[0_0_20px_#fff] z-30 transition-all duration-500"
            style={{
              transform: `rotate(${percent * 3.6}deg) translateY(-100px)`
            }}
          ></div>
        </div>

        {/* 📡 STATUS FEED */}
        <div className="w-full max-w-sm space-y-4 px-8 mt-12">
          {loadingStages.map((stage, i) => {
            const isCompleted = activeStage > stage.id;
            const isActive = activeStage === stage.id;

            return (
              <div
                key={stage.id}
                className={`flex items-center gap-4 transition-all duration-700 ${isCompleted || isActive ? 'opacity-100' : 'opacity-10'}`}
              >
                <div className={`
                  w-5 h-5 rounded-full flex items-center justify-center text-[10px] font-bold border transition-all duration-500
                  ${isCompleted ? 'bg-purple-500 border-purple-500 scale-100' : isActive ? 'border-purple-400 animate-pulse scale-110' : 'border-white/20 scale-90'}
                `}>
                  {isCompleted ? '✓' : ''}
                </div>

                <div className="flex-1">
                  <p className={`text-sm font-bold tracking-widest uppercase transition-colors duration-500 ${isActive ? 'text-white' : isCompleted ? 'text-gray-500' : 'text-gray-700'}`}>
                    {stage.label}
                  </p>
                </div>

                {isActive && (
                  <div className="flex gap-1">
                    <div className="w-1 h-1 bg-purple-500 rounded-full animate-bounce"></div>
                    <div className="w-1 h-1 bg-purple-500 rounded-full animate-bounce [animation-delay:0.2s]"></div>
                    <div className="w-1 h-1 bg-purple-500 rounded-full animate-bounce [animation-delay:0.4s]"></div>
                  </div>
                )}
              </div>
            );
          })}
        </div>

        {/* Bottom Tagline */}
        <p className="mt-16 text-[10px] font-black tracking-[0.4em] text-white/20 uppercase">
          Initializing Linguistic Neural Network
        </p>
      </div>

      <style jsx global>{`
        @keyframes spin {
          from { transform: rotate(0deg); }
          to { transform: rotate(360deg); }
        }
      `}</style>
    </div>
  );
}
