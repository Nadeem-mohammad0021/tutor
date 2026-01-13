'use client';

import { useEffect } from 'react';
import { useRouter } from 'next/navigation';

export default function SplashScreen() {
  const router = useRouter();

  useEffect(() => {
    // 3s delay for splash animation
    const timer = setTimeout(() => {
      router.push('/login');
    }, 3000);

    return () => clearTimeout(timer);
  }, [router]);

  return (
    <div className="relative flex min-h-screen w-full flex-col items-center justify-center overflow-hidden bg-black selection:bg-purple-500/30">

      {/* 🔮 Background Ambient Glows */}
      <div className="absolute top-0 left-0 w-full h-full overflow-hidden z-0">
        <div className="absolute top-[-10%] left-[-10%] w-[50%] h-[50%] bg-purple-600/30 rounded-full blur-[120px] animate-pulse-slow"></div>
        <div className="absolute bottom-[-10%] right-[-10%] w-[50%] h-[50%] bg-blue-600/30 rounded-full blur-[120px] animate-pulse-slow delay-1000"></div>
        <div className="absolute top-[40%] left-[40%] w-[30%] h-[30%] bg-pink-500/20 rounded-full blur-[100px] animate-pulse-slow delay-500"></div>
      </div>

      {/* 🌟 Center Content */}
      <div className="relative z-10 flex flex-col items-center animate-fade-in-up">

        {/* Logo Container */}
        <div className="relative group mb-8">
          {/* Glow Behind Logo */}
          <div className="absolute inset-0 bg-gradient-to-tr from-purple-500 to-blue-500 rounded-[2rem] blur-2xl opacity-40 group-hover:opacity-60 transition duration-700"></div>

          {/* Logo Box */}
          <div className="relative w-32 h-32 md:w-40 md:h-40 bg-white/10 backdrop-blur-2xl border border-white/20 rounded-[2.5rem] flex items-center justify-center shadow-2xl">
            <span className="material-symbols-outlined text-6xl md:text-7xl text-white drop-shadow-[0_0_15px_rgba(255,255,255,0.5)]">
              graphic_eq
            </span>
          </div>
        </div>

        {/* Text */}
        <div className="text-center space-y-3">
          <h1 className="text-4xl md:text-6xl font-black tracking-tighter text-transparent bg-clip-text bg-gradient-to-r from-white via-purple-200 to-blue-200 drop-shadow-sm">
            Stitch
          </h1>
          <p className="text-lg md:text-xl font-medium text-white/60 tracking-wide">
            Learn by Speaking
          </p>
        </div>

      </div>

      {/* 🔄 Loading Indicator */}
      <div className="absolute bottom-12 flex items-center gap-2 opacity-60">
        <div className="w-2 h-2 bg-white rounded-full animate-bounce"></div>
        <div className="w-2 h-2 bg-white rounded-full animate-bounce delay-75"></div>
        <div className="w-2 h-2 bg-white rounded-full animate-bounce delay-150"></div>
      </div>

    </div>
  );
}
