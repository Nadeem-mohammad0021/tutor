'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { useAppContext } from '@/context/AppContext';

export default function UserNameScreen() {
  const router = useRouter();
  const { state, dispatch } = useAppContext();
  const [name, setName] = useState('');
  const [isListening, setIsListening] = useState(false);

  const handleContinue = async () => {
    if (name.trim()) {
      const { supabase } = require('@/lib/supabase');
      const { data: { session } } = await supabase.auth.getSession();

      if (!session?.user) {
        router.replace('/login');
        return;
      }

      const newUser: any = {
        ...state.user,
        id: session.user.id,
        email: session.user.email,
        name: name.trim(),
        avatar: '/avatars/maya.png',
        streak: 0,
        dailyGoal: 15,
        dailyProgress: 0,
        xp: 0,
        level: 1,
        levelName: 'Novice',
        targetLanguage: 'Spanish',
        nativeLanguage: 'English (US)',
        aiCompanion: 'Maya',
        speakingSpeed: 'normal',
        textSize: 'default',
        hapticFeedback: true,
        notifications: true,
        privacySettings: {},
        confidenceScore: 0,
        pronunciationScore: 0,
        fluencyScore: 0,
        wordsLearned: 0,
        avatarModel: 'cartoon',
        speakingTime: 0,
        isSpeaking: false,
        currentVoiceModel: 'Maya',
        unlockedEmotes: ['none', 'idle'],
        onboardingCompleted: false,
        voicePitch: 1.0,
        voiceRate: 1.0,
        isKidsMode: false,
      };

      dispatch({
        type: 'SET_USER',
        payload: newUser
      });

      // Use replace for immediate navigation
      router.replace('/onboarding/age');
    }
  };

  /* 🎙️ Voice Logic */
  const handleVoiceInput = () => {
    if (!('webkitSpeechRecognition' in window)) {
      alert("Voice input is not supported in this browser.");
      return;
    }

    const recognition = new (window as any).webkitSpeechRecognition();
    recognition.lang = 'en-US';
    recognition.continuous = false;
    recognition.interimResults = false;

    recognition.onstart = () => {
      setIsListening(true);
    };

    recognition.onresult = (event: any) => {
      const transcript = event.results[0][0].transcript;
      if (transcript) {
        // Capitalize first letter
        const formattedName = transcript.charAt(0).toUpperCase() + transcript.slice(1);
        setName(formattedName);
      }
    };

    recognition.onend = () => {
      setIsListening(false);
    };

    recognition.onerror = (event: any) => {
      console.error("Voice Error:", event.error);
      setIsListening(false);
    };

    recognition.start();
  };

  return (
    <div className="min-h-screen w-full flex flex-col items-center justify-between p-6 bg-black relative overflow-hidden">

      {/* 🔮 Background Ambience */}
      <div className="absolute inset-0 z-0 pointer-events-none">
        <div className="absolute top-[-20%] left-[-20%] w-[80%] h-[80%] bg-purple-900/40 rounded-full blur-[120px] animate-pulse-slow"></div>
        <div className="absolute bottom-[-20%] right-[-20%] w-[80%] h-[80%] bg-blue-900/40 rounded-full blur-[120px] animate-pulse-slow delay-1000"></div>
      </div>

      {/* Progress Bar */}
      <div className="w-full max-w-sm flex gap-2 relative z-10 pt-4">
        <div className="h-1.5 flex-1 rounded-full bg-white/40"></div>
        <div className="h-1.5 flex-1 rounded-full bg-white/10"></div>
        <div className="h-1.5 flex-1 rounded-full bg-white/10"></div>
        <div className="h-1.5 flex-1 rounded-full bg-white/10"></div>
      </div>

      {/* Main Content */}
      <div className="flex-1 flex flex-col items-center justify-center w-full max-w-md relative z-10 space-y-8">

        {/* Avatar Placeholder */}
        <div className="w-24 h-24 bg-gradient-to-tr from-purple-500 to-blue-500 rounded-full flex items-center justify-center shadow-lg shadow-purple-500/30 animate-float">
          <span className="material-symbols-outlined text-4xl text-white">waving_hand</span>
        </div>

        <div className="text-center space-y-2">
          <h1 className="text-3xl md:text-4xl font-bold text-white">What's your name?</h1>
          <p className="text-white/50 text-sm md:text-base">We'll use this to customize your experience.</p>
        </div>

        {/* Input Field */}
        <div className="w-full relative group">
          <div className="absolute -inset-1 bg-gradient-to-r from-purple-500 to-blue-500 rounded-2xl blur opacity-25 group-hover:opacity-50 transition duration-500"></div>
          <div className="relative flex items-center bg-white/10 backdrop-blur-xl border border-white/10 rounded-2xl p-2">
            <input
              type="text"
              placeholder="Type your name..."
              value={name}
              onChange={(e) => setName(e.target.value)}
              className="w-full bg-transparent border-none text-white placeholder:text-white/30 text-lg px-4 focus:outline-none"
            />
            <button
              onClick={handleVoiceInput}
              className={`p-3 rounded-xl transition-all ${isListening ? 'bg-red-500/20 text-red-400 animate-pulse' : 'bg-white/5 text-white/60 hover:bg-white/10'}`}
            >
              <span className="material-symbols-outlined">mic</span>
            </button>
          </div>
        </div>

      </div>

      {/* Footer Actions */}
      <div className="w-full max-w-md relative z-10">
        <button
          onClick={handleContinue}
          disabled={!name.trim()}
          className={`w-full py-4 rounded-2xl font-bold text-lg transition-all shadow-xl flex items-center justify-center gap-2 ${name.trim()
            ? 'bg-white text-black hover:bg-gray-100 active:scale-[0.98]'
            : 'bg-white/10 text-white/30 cursor-not-allowed'
            }`}
        >
          Continue
          <span className="material-symbols-outlined">arrow_forward</span>
        </button>
      </div>

    </div>
  );
}
