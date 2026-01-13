'use client';

import { useState, useRef, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { useAppContext } from '@/context/AppContext';

const voices = [
  {
    id: 'maya',
    name: 'Maya',
    tags: ['Energetic', 'Friendly'],
    bg: 'from-pink-500 to-rose-500',
    avatar: '/avatars/maya.png',
    greeting: "Hey! I'm Maya! Let's make learning super fun and energetic today!",
    settings: { pitch: 1.1, rate: 0.95 }
  },
  {
    id: 'leo',
    name: 'Leo',
    tags: ['Calm', 'Patient'],
    bg: 'from-blue-500 to-cyan-500',
    avatar: '/avatars/leo.png',
    greeting: "Welcome. I'm Leo. I'm here to help you learn at your own pace with patience and care.",
    settings: { pitch: 0.9, rate: 0.9 }
  },
  {
    id: 'sam',
    name: 'Sam',
    tags: ['Casual', 'Fun'],
    bg: 'from-amber-500 to-orange-500',
    avatar: '/avatars/sam.png',
    greeting: "Yo, what's up? I'm Sam. Let's keep it chill and learn some cool stuff together.",
    settings: { pitch: 1.0, rate: 1.0 }
  },
  {
    id: 'sophie',
    name: 'Sophie',
    tags: ['Kids', 'Sweet'],
    bg: 'from-purple-400 to-pink-400',
    avatar: '/avatars/sophie.png',
    greeting: "Hi hi! I'm Sophie! I love learning new things and playing games. Want to learn with me?",
    settings: { pitch: 1.6, rate: 1.05 }
  },
];

export default function VoiceModelScreen() {
  const router = useRouter();
  const { state, dispatch } = useAppContext();
  const [selected, setSelected] = useState<string>('maya');
  const [playing, setPlaying] = useState<string | null>(null);

  useEffect(() => {
    // Prime the voices
    window.speechSynthesis.getVoices();
    const handleVoicesChanged = () => window.speechSynthesis.getVoices();
    window.speechSynthesis.addEventListener('voiceschanged', handleVoicesChanged);
    return () => window.speechSynthesis.removeEventListener('voiceschanged', handleVoicesChanged);
  }, []);

  const findVoice = (gender: 'Female' | 'Male', preferredName?: string) => {
    const availableVoices = window.speechSynthesis.getVoices();
    let match = null;

    if (preferredName) {
      match = availableVoices.find(v => v.name.includes(preferredName));
    }
    if (!match) {
      match = availableVoices.find(v => v.name.includes('Google') && v.name.includes(gender));
    }
    if (!match) match = availableVoices.find(v => v.name.includes(gender));
    if (!match) {
      if (gender === 'Female') {
        match = availableVoices.find(v => ['Samantha', 'Victoria', 'Zira', 'Microsoft Maria'].some(name => v.name.includes(name)));
      } else {
        match = availableVoices.find(v => ['David', 'Alex', 'Guy', 'Microsoft Mark'].some(name => v.name.includes(name)));
      }
    }
    return match || null;
  };

  const playWithId = (id: string) => {
    window.speechSynthesis.cancel();

    setTimeout(() => {
      const voiceData = voices.find(v => v.id === id);
      if (!voiceData) return;

      const utterance = new SpeechSynthesisUtterance(voiceData.greeting);

      if (id === 'maya' || id === 'sophie') {
        utterance.voice = findVoice('Female') as SpeechSynthesisVoice;
      } else {
        const preferred = id === 'leo' ? 'David' : 'Alex';
        utterance.voice = findVoice('Male', preferred) as SpeechSynthesisVoice;
      }

      utterance.rate = voiceData.settings.rate;
      utterance.pitch = voiceData.settings.pitch;

      utterance.onstart = () => setPlaying(id);
      utterance.onend = () => setPlaying(null);
      utterance.onerror = () => setPlaying(null);

      window.speechSynthesis.speak(utterance);
    }, 50);
  };

  const handleSelection = (id: string) => {
    setSelected(id);
    playWithId(id);
  };

  const handlePlayButton = (id: string, e: React.MouseEvent) => {
    e.stopPropagation();
    if (playing === id) {
      window.speechSynthesis.cancel();
      setPlaying(null);
    } else {
      playWithId(id);
    }
  };

  const handleContinue = () => {
    window.speechSynthesis.cancel();
    dispatch({
      type: 'SET_USER',
      payload: { ...state.user, aiCompanion: voices.find(v => v.id === selected)?.name } as any
    });
    router.push('/onboarding/skill-survey');
  };

  return (
    <div className="min-h-screen w-full flex flex-col p-6 bg-[#0a0a0c] relative">
      <div className="absolute inset-0 z-0">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-purple-600/10 blur-[120px] rounded-full"></div>
        <div className="absolute top-0 right-0 w-[400px] h-[400px] bg-blue-600/10 blur-[100px] rounded-full"></div>
      </div>

      <div className="relative z-10 flex-1 flex flex-col max-w-4xl mx-auto w-full">
        <div className="pt-8 mb-10 text-center">
          <h1 className="text-4xl md:text-5xl font-extrabold text-white mb-4 tracking-tight">
            Choose your <span className="text-transparent bg-clip-text bg-gradient-to-r from-purple-400 to-pink-400">Companion</span>
          </h1>
          <p className="text-gray-400 text-lg">Pick a personality that matches your learning style.</p>
        </div>

        <div className="flex-1 overflow-x-auto no-scrollbar pb-32 snap-x snap-mandatory">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 min-w-[300px] md:min-w-0">
            {voices.map((v) => {
              const isSelected = selected === v.id;
              const isPlaying = playing === v.id;

              return (
                <div
                  key={v.id}
                  onClick={() => handleSelection(v.id)}
                  className={`relative group cursor-pointer transition-all duration-500 snap-center ${isSelected ? 'scale-[1.02]' : 'hover:scale-[1.01] opacity-70 hover:opacity-100'}`}
                >
                  <div className={`relative h-full p-6 rounded-[32px] border transition-all duration-500 ${isSelected ? `bg-gradient-to-br ${v.bg} border-white/20 shadow-2xl shadow-purple-500/20` : 'bg-white/5 border-white/5 backdrop-blur-sm'}`}>
                    <div className="relative w-full aspect-square mb-6 rounded-2xl overflow-hidden bg-black/20 group-hover:scale-105 transition-transform duration-500">
                      <img src={v.avatar} alt={v.name} className="w-full h-full object-cover" />
                      {isSelected && <div className="absolute inset-0 bg-gradient-to-t from-black/40 to-transparent"></div>}
                    </div>

                    <div className="space-y-4">
                      <div className="flex items-center justify-between">
                        <h3 className={`text-2xl font-bold ${isSelected ? 'text-white' : 'text-gray-300'}`}>{v.name}</h3>
                        {isSelected && <div className="bg-white/20 backdrop-blur-md rounded-full px-3 py-1 text-[10px] font-bold text-white uppercase tracking-widest">Active</div>}
                      </div>

                      <div className="flex flex-wrap gap-2">
                        {v.tags.map(tag => (
                          <span key={tag} className={`text-[10px] px-2 py-1 rounded-full font-medium ${isSelected ? 'bg-white/20 text-white' : 'bg-white/10 text-gray-400'}`}>{tag}</span>
                        ))}
                      </div>

                      <div className={`flex items-center gap-3 pt-4 transition-all duration-500 ${isSelected ? 'opacity-100 translate-y-0' : 'opacity-40 translate-y-2'}`}>
                        <button
                          onClick={(e) => handlePlayButton(v.id, e)}
                          className={`w-12 h-12 rounded-full flex items-center justify-center transition-all ${isSelected ? 'bg-white text-black hover:scale-110' : 'bg-white/10 text-white hover:bg-white/20'}`}
                        >
                          <span className="material-symbols-outlined text-2xl">{isPlaying ? 'stop' : 'play_arrow'}</span>
                        </button>

                        <div className="flex-1 h-12 flex items-end justify-start gap-[3px] px-2 overflow-hidden bg-black/20 rounded-2xl border border-white/5 shadow-inner">
                          {[...Array(16)].map((_, i) => (
                            <div
                              key={i}
                              className={`w-1 rounded-full transition-all duration-150 ${isPlaying ? 'bg-gradient-to-t from-purple-400 to-white shadow-[0_0_15px_rgba(255,255,255,0.8)] animate-music-bar' : 'bg-white/10'}`}
                              style={{
                                height: isPlaying ? `${40 + (i % 4) * 15}%` : '4px',
                                animationDelay: `${i * 0.05}s`
                              }}
                            ></div>
                          ))}
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        <div className="fixed bottom-10 left-0 w-full px-6 z-20">
          <div className="max-w-md mx-auto">
            <button
              onClick={handleContinue}
              className="group relative w-full h-16 rounded-2xl bg-white text-black font-bold text-xl overflow-hidden shadow-[0_20px_40px_-10px_rgba(255,255,255,0.3)] hover:scale-[1.02] active:scale-[0.98] transition-all"
            >
              <div className="relative z-10 flex items-center justify-center gap-3">
                Continue with {voices.find(v => v.id === selected)?.name}
                <span className="material-symbols-outlined group-hover:translate-x-1 transition-transform">arrow_forward</span>
              </div>
              <div className="absolute inset-0 bg-gradient-to-r from-purple-100 to-white opacity-0 group-hover:opacity-100 transition-opacity"></div>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
