'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { useAppContext } from '@/context/AppContext';

const VoiceModelSelectionPage = () => {
  const router = useRouter();
  const { state, dispatch } = useAppContext();
  const [selectedVoice, setSelectedVoice] = useState(state.currentVoiceModel);

  const voiceModels = [
    {
      id: 'maya',
      name: 'Maya',
      personality: ['Energetic', 'Friendly'],
      image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuBGWZbbSlHBt1DPZJJ28SQ9A5x79tGG8SmIqyfas18eBF-wPNX3ukZfFqcolmS3156_UX1ATb-ztZq-AGPj0NF_x83iTrEOjTN3Scbtu65HKTzXAfqv9hMON1iLmawz2uldipTdc4zd9ZgeeV387TunATvuJwNGHdPhmruf4dD6tyvZPHBF0A27XE1Y8ZCAnCRbOCr1bJw1pSoz8rlIwz2thAngnNgEy5RiHGSwvw_Xdy6jxs5ig4vPUFlnU2O5QxzXvZB-F-rzs0Q',
      selected: true
    },
    {
      id: 'leo',
      name: 'Leo',
      personality: ['Calm', 'Patient'],
      image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuBXssM3SR4W80VAvw2b-lAad0nQftdGMTnIiVZ52L6epd5ujkOWxKDbFlUWnD4OrNX7X3iRpgou1j1kG9CzE7nuRD024d4JpXoNL-ezvA-hr4QIzH6rksWEvJCgQVE25nwYVsq6mlC0ND54QLnz6ugAIkFXcI-ui409I6r4-ECMzhLy6DoVtIskAE0nEEgv-cE2hhlpVUKynEc9B7_kfVOYiJf5Lw411TXRw1HqaaXxP8O9qvlMoo8CMcHKfM_KCrbdEOe3UBdBBCg',
      selected: false
    },
    {
      id: 'sam',
      name: 'Sam',
      personality: ['Cheerful', 'Casual'],
      image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuAQi4yyft1x-jciLn2IAYEkjgdoirq6wC8ujr3ahNrw5lAxrfxUZ-gMlpZqqrmj3mihf0ItlRv18EpVrQbMUCZsA_nEAT1uSdKgz1slbLJCn6iP3ySpsyjv-tcxq7pqrGgV5yoNIYZANI4LuxixBtvZeXAAbh2ZzxcThazr5IUio32NbTOtxoGpU5DogP099qP0qdVWQj8a7NwCmLoSUaWY9EbX6bxdSSeHVAwEe7xJwxNA5W73qxnbPuHYGkzBsyfKhb9ymwhWTW8',
      selected: false
    }
  ];

  const handleSelectVoice = (voiceId: string) => {
    setSelectedVoice(voiceId);
  };

  const handleChooseTutor = () => {
    dispatch({ type: 'SET_CURRENT_VOICE_MODEL', payload: selectedVoice });
    router.back();
  };

  return (
    <div className="relative flex h-screen w-full max-w-md flex-col bg-gradient-to-br from-teal-50 via-white to-amber-50 dark:from-slate-900 dark:to-slate-900 overflow-hidden shadow-2xl sm:rounded-[3rem] sm:h-[90vh] sm:border-[8px] sm:border-gray-900 group/design-root">
      <div className="flex items-center px-6 pt-12 pb-4 justify-between bg-transparent z-10">
        <button 
          className="text-slate-800 dark:text-white flex size-10 shrink-0 items-center justify-center rounded-full bg-white/60 dark:bg-black/20 hover:bg-white/80 transition-colors backdrop-blur-md shadow-sm"
          onClick={() => router.back()}
        >
          <span className="material-symbols-outlined text-[24px]">arrow_back</span>
        </button>
        <div className="flex flex-col items-center">
          <div className="h-1 w-12 rounded-full bg-slate-200 dark:bg-slate-700 mb-2 sm:hidden"></div>
        </div>
        <div className="size-10"></div>
      </div>
      
      <div className="flex-1 overflow-y-auto no-scrollbar pb-32">
        <div className="px-6 pb-8 pt-2">
          <h1 className="text-slate-900 dark:text-white tracking-tight text-[34px] font-extrabold leading-[1.1] text-center mb-4">
            Pick your <br/><span className="text-transparent bg-clip-text bg-gradient-to-r from-teal-500 to-emerald-500">practice partner</span>
          </h1>
          <p className="text-slate-500 dark:text-slate-400 text-[17px] font-medium leading-relaxed text-center max-w-[280px] mx-auto">
            Choose a voice that makes you feel confident.
          </p>
        </div>
        
        <div className="w-full overflow-x-auto no-scrollbar snap-x snap-mandatory px-6 pb-8">
          <div className="flex gap-5 w-max px-2">
            {voiceModels.map((voice) => (
              <div 
                key={voice.id}
                className={`snap-center relative flex flex-col items-center w-[280px] p-6 rounded-[2.5rem] bg-white dark:bg-surface-dark ring-4 ${selectedVoice === voice.id ? 'ring-teal-400/30 shadow-soft dark:shadow-black/40' : 'border border-white/50 dark:border-white/10 shadow-sm scale-95 opacity-80 hover:opacity-100'} transition-transform`}
              >
                {selectedVoice === voice.id && (
                  <div className="absolute -top-3 right-6 bg-teal-500 text-white py-1.5 px-3 rounded-full flex items-center justify-center shadow-lg shadow-teal-500/30 z-10 gap-1">
                    <span className="material-symbols-outlined text-[18px]">check_circle</span>
                    <span className="text-xs font-bold uppercase tracking-wide">Selected</span>
                  </div>
                )}
                
                <div className="relative w-full aspect-square mb-6 rounded-3xl overflow-hidden bg-[#c0aede]/20">
                  <img 
                    alt={`Cartoon avatar of ${voice.name}`}
                    className="w-full h-full object-cover transform hover:scale-105 transition-transform duration-500"
                    src={voice.image}
                  />
                </div>
                
                <div className="flex flex-col items-center w-full gap-4">
                  <div className="text-center">
                    <h3 className="text-3xl font-bold text-slate-900 dark:text-white mb-3">{voice.name}</h3>
                    <div className="flex flex-wrap justify-center gap-2">
                      {voice.personality.map((trait, index) => (
                        <span 
                          key={index}
                          className={`px-3 py-1.5 text-xs font-bold uppercase tracking-wider rounded-full ${
                            trait === 'Energetic' || trait === 'Friendly' 
                              ? 'bg-amber-100 dark:bg-amber-900/40 text-amber-800 dark:text-amber-100' 
                              : trait === 'Calm' || trait === 'Patient' 
                                ? 'bg-blue-100 dark:bg-blue-900/30 text-blue-800 dark:text-blue-100' 
                                : 'bg-purple-100 dark:bg-purple-900/30 text-purple-800 dark:text-purple-100'
                          }`}
                        >
                          {trait}
                        </span>
                      ))}
                    </div>
                  </div>
                  
                  <button 
                    className={`w-full flex items-center justify-center gap-2 rounded-2xl ${
                      selectedVoice === voice.id 
                        ? 'bg-slate-100 dark:bg-slate-700 hover:bg-slate-200 dark:hover:bg-slate-600' 
                        : 'bg-white/50 dark:bg-slate-800/50 border border-slate-200 dark:border-slate-700'
                    } h-14 px-4 transition-all active:scale-95 group`}
                    onClick={() => handleSelectVoice(voice.id)}
                  >
                    <div className={`size-8 rounded-full ${
                      selectedVoice === voice.id 
                        ? 'bg-white dark:bg-slate-800' 
                        : 'bg-slate-100 dark:bg-slate-700'
                    } flex items-center justify-center shadow-sm`}>
                      <span className={`material-symbols-outlined ${
                        selectedVoice === voice.id 
                          ? 'text-teal-500 group-hover:scale-110 transition-transform text-[20px]' 
                          : 'text-slate-400'
                      }`}>
                        play_arrow
                      </span>
                    </div>
                    <span className={`text-sm font-bold ${
                      selectedVoice === voice.id 
                        ? 'text-slate-700 dark:text-slate-200' 
                        : 'text-slate-500 dark:text-slate-400'
                    }`}>
                      Play voice sample
                    </span>
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
        
        <div className="px-8 pb-8 flex items-start justify-center gap-2 opacity-70">
          <span className="material-symbols-outlined text-teal-600 dark:text-teal-400 text-lg mt-0.5">verified</span>
          <p className="text-sm font-medium text-slate-600 dark:text-slate-400 max-w-[260px] text-center">
            All tutors are AI-powered and designed to be patient and non-judgmental.
          </p>
        </div>
      </div>
      
      <div className="absolute bottom-0 left-0 right-0 p-6 pt-12 bg-gradient-to-t from-white via-white/90 to-transparent dark:from-surface-dark dark:via-surface-dark/90 z-20">
        <button 
          className="relative w-full overflow-hidden rounded-2xl bg-slate-900 dark:bg-teal-600 h-16 shadow-xl shadow-slate-900/20 dark:shadow-teal-900/20 active:scale-[0.98] transition-all duration-200 group"
          onClick={handleChooseTutor}
        >
          <span className="absolute inset-0 bg-white/10 group-hover:bg-white/20 transition-colors"></span>
          <div className="relative flex items-center justify-between px-8">
            <span className="text-white text-[18px] font-bold tracking-wide">Choose my tutor</span>
            <div className="size-10 rounded-full bg-white/20 flex items-center justify-center">
              <span className="material-symbols-outlined text-white text-[24px]">arrow_forward</span>
            </div>
          </div>
        </button>
      </div>
    </div>
  );
};

export default VoiceModelSelectionPage;