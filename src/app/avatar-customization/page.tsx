'use client';

import { useState, useMemo, useEffect, useRef } from 'react';
import { useRouter } from 'next/navigation';
import { useAppContext } from '@/context/AppContext';
import ModelViewer3D from '@/components/ModelViewer3D';

const AvatarCustomizationScreen = () => {
  const router = useRouter();
  const { state, dispatch } = useAppContext();
  const [activeTab, setActiveTab] = useState('avatar');
  const [selectedAvatar, setSelectedAvatar] = useState(state.user?.avatar || '/avatars/maya.png');

  // Use IDs for better UI consistency
  const [selectedEmoteId, setSelectedEmoteId] = useState('none');
  const [hoveredEmoteId, setHoveredEmoteId] = useState<string | null>(null);
  const [showSaved, setShowSaved] = useState(false);
  const [lockedEmote, setLockedEmote] = useState<any>(null); // For popup
  const fileInputRef = useRef<HTMLInputElement>(null);

  // Ensure default emotes are always unlocked
  const unlockedEmotes = useMemo(() => {
    const userEmotes = state.user?.unlockedEmotes || [];
    return Array.from(new Set([...userEmotes, 'none', 'idle']));
  }, [state.user?.unlockedEmotes]);

  const emoteOptions = [
    { id: 'none', name: 'None', animation: 'None', icon: 'block', level: 1 },
    { id: 'idle', name: 'Idle', animation: 'Idle', icon: 'bedtime', level: 1 },
    { id: 'walking', name: 'Walking', animation: 'Skill_03', icon: 'directions_walk', level: 2 },
    { id: 'slow_orc_walk', name: 'Slow Walk', animation: 'Boxing_Practice', icon: 'pest_control', level: 2 },
    { id: 'running', name: 'Running', animation: 'Agree_Gesture', icon: 'directions_run', level: 3 },
    { id: 'run_03', name: 'Sprint', animation: 'Run_03', icon: 'speed', level: 3 },
    { id: 'alert', name: 'Alert', animation: 'Slow_Orc_Walk', icon: 'priority_high', level: 3 },
    { id: 'agree_gesture', name: 'Agree', animation: 'Dead', icon: 'thumb_up', level: 4 },
    { id: 'boxing_practice', name: 'Boxing', animation: 'Unsteady_Walk', icon: 'sports_martial_arts', level: 4 },
    { id: 'triple_combo', name: 'Triple Combo', animation: 'Running', icon: 'swords', level: 4 },
    { id: 'skill_01', name: 'Skill 01', animation: 'Alert', icon: 'auto_fix_high', level: 5 },
    { id: 'skill_03', name: 'Skill 03', animation: 'Arise', icon: 'flash_on', level: 5 },
    { id: 'arise', name: 'Arise', animation: 'Triple_Combo_Attack', icon: 'unfold_more', level: 5 },
    { id: 'dead', name: 'Zombie', animation: 'Walking', icon: 'skull', level: 6 },
    { id: 'unsteady_walk', name: 'Drunk Walk', animation: 'Skill_01', icon: 'cyclone', level: 6 },
  ];

  const avatarOptions = [
    '/avatars/maya.png',
    '/avatars/leo.png',
    '/avatars/sam.png',
    '/avatars/sophie.png',
    'https://api.dicebear.com/7.x/avataaars/svg?seed=Felix',
    'https://api.dicebear.com/7.x/avataaars/svg?seed=Aneka',
    'https://api.dicebear.com/7.x/avataaars/svg?seed=Jasper',
    'https://api.dicebear.com/7.x/avataaars/svg?seed=Sasha',
  ];

  // Derive active emote info for the UI
  const activeEmote = useMemo(() => {
    const activeId = hoveredEmoteId || selectedEmoteId;
    return emoteOptions.find(e => e.id === activeId) || emoteOptions[0];
  }, [hoveredEmoteId, selectedEmoteId, emoteOptions]);

  // Load saved configuration on mount
  useEffect(() => {
    const configStr = localStorage.getItem('avatar-config');
    if (configStr) {
      try {
        const config = JSON.parse(configStr);
        if (config.emoteId) setSelectedEmoteId(config.emoteId);
      } catch (e) {
        console.error('Failed to load saved config:', e);
      }
    }
  }, []);

  const handleSave = () => {
    const isUnlocked = unlockedEmotes.includes(selectedEmoteId);
    if (!isUnlocked) {
      const emote = emoteOptions.find(e => e.id === selectedEmoteId);
      setLockedEmote(emote);
      return;
    }

    const config = {
      emoteId: selectedEmoteId,
    };
    localStorage.setItem('avatar-config', JSON.stringify(config));

    // Update Global State
    if (state.user) {
      dispatch({
        type: 'SET_USER',
        payload: { ...state.user, avatar: selectedAvatar } as any
      });
    }

    // Show save confirmation
    setShowSaved(true);
    setTimeout(() => setShowSaved(false), 2000);
  };

  const handleFileUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        setSelectedAvatar(reader.result as string);
      };
      reader.readAsDataURL(file);
    }
  };

  return (
    <div className="relative flex h-screen w-full flex-col bg-[#0f0c15] text-white overflow-hidden">
      {/* Save Confirmation Toast */}
      {showSaved && (
        <div className="fixed top-20 left-1/2 -translate-x-1/2 z-[100] animate-in fade-in slide-in-from-top-2 duration-300">
          <div className="px-6 py-3 rounded-full bg-green-500 text-white font-bold text-sm shadow-2xl flex items-center gap-2">
            <span className="material-symbols-outlined text-lg">check_circle</span>
            Saved Successfully!
          </div>
        </div>
      )}

      {/* Locked Emote Popup */}
      {lockedEmote && (
        <div className="fixed inset-0 z-[200] flex items-center justify-center p-6 bg-black/60 backdrop-blur-sm animate-in fade-in duration-300">
          <div className="w-full max-w-sm bg-[#1a1625] border border-white/10 rounded-[2.5rem] p-8 text-center shadow-2xl animate-in zoom-in-95 duration-300">
            <div className="size-20 rounded-full bg-purple-500/20 flex items-center justify-center mx-auto mb-6 border border-purple-500/30">
              <span className="material-symbols-outlined text-4xl text-purple-400">lock</span>
            </div>
            <h2 className="text-2xl font-bold mb-2">Reward Locked!</h2>
            <p className="text-gray-400 mb-8">
              "{lockedEmote.name}" is a special reward.
              Perform well in your <span className="text-purple-400 font-bold">Weekly Tasks</span> to unlock it!
            </p>
            <button
              onClick={() => setLockedEmote(null)}
              className="w-full py-4 rounded-2xl bg-white text-black font-bold text-lg hover:bg-gray-100 transition-colors"
            >
              Got it
            </button>
          </div>
        </div>
      )}

      {/* HEADER */}
      <header className="shrink-0 w-full z-50 bg-[#0f0c15]/80 backdrop-blur-xl border-b border-white/5 p-4 flex items-center justify-between">
        <button
          onClick={() => router.back()}
          className="flex size-9 items-center justify-center rounded-full bg-white/5 border border-white/10 hover:bg-white/10 transition-colors"
        >
          <span className="material-symbols-outlined text-gray-300 text-sm">arrow_back</span>
        </button>

        <h1 className="text-sm font-black uppercase tracking-[0.2em] text-white/90">Customize Avatar</h1>

        <div className="flex items-center gap-4">
          <button
            onClick={handleSave}
            className="bg-gradient-to-r from-purple-500 to-indigo-600 text-[10px] font-black uppercase tracking-widest text-white px-5 py-2.5 rounded-full shadow-lg shadow-purple-500/20 active:scale-95 transition-all"
          >
            Save
          </button>
        </div>
      </header>

      {/* Main Content Area */}
      <main className="flex-1 flex flex-col min-h-0">

        {/* FIXED TOP SECTION */}
        <div className="px-5 pt-6 pb-4 flex flex-col shrink-0 gap-6 bg-gradient-to-b from-[#0f0c15] to-[#0f0c15]/50">
          {/* AVATAR PREVIEW */}
          <section className="relative h-64 overflow-hidden rounded-[2.5rem] bg-gradient-to-b from-purple-900/10 to-blue-900/10 border border-white/5 flex items-center justify-center shadow-2xl">
            <div className="absolute inset-0 pointer-events-none">
              <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[250px] h-[250px] bg-purple-500/10 rounded-full blur-[60px]"></div>
            </div>

            <div className="w-full h-full relative z-10">
              <ModelViewer3D animation={activeEmote.animation} />
            </div>

            <div className="absolute bottom-4 left-1/2 -translate-x-1/2 px-4 py-1 rounded-full bg-black/40 backdrop-blur-md border border-white/10 flex items-center gap-2 whitespace-nowrap z-20">
              <div className={`w-1.5 h-1.5 rounded-full ${activeEmote.id !== 'none' ? 'bg-green-500 animate-pulse' : 'bg-white/30'}`}></div>
              <span className="text-[8px] font-black uppercase tracking-widest text-white/50">
                {activeEmote.id !== 'none' ? `Performance: ${activeEmote.name}` : 'Live Avatar'}
              </span>
            </div>
          </section>

          {/* TAB NAVIGATION */}
          <div className="flex bg-white/5 border border-white/5 rounded-2xl p-1 shrink-0 overflow-x-auto no-scrollbar">
            {[
              { id: 'avatar', label: 'Avatar', icon: 'account_circle' },
              { id: 'emotes', label: 'Emotes', icon: 'sentiment_satisfied' },
            ].map((tab) => (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={`flex-1 flex items-center justify-center gap-4 py-4 px-6 rounded-xl text-xs font-bold transition-all whitespace-nowrap ${activeTab === tab.id
                  ? 'bg-gradient-to-r from-purple-500 to-indigo-600 text-white shadow-lg shadow-purple-500/20'
                  : 'text-gray-500 hover:text-white'
                  }`}
              >
                <span className="material-symbols-outlined text-xl">{tab.icon}</span>
                <span className="uppercase tracking-widest text-[10px]">{tab.label}</span>
              </button>
            ))}
          </div>
        </div>

        {/* SCROLLABLE CONTENT SECTION */}
        <div className="flex-1 overflow-y-auto px-5 pb-10 scrollbar-hide">
          {activeTab === 'avatar' && (
            <div className="animate-in fade-in slide-in-from-bottom-2 duration-300 pb-20">
              <div className="grid grid-cols-4 gap-3 mb-8">
                {avatarOptions.map((img, i) => (
                  <button
                    key={i}
                    onClick={() => setSelectedAvatar(img)}
                    className={`aspect-square rounded-2xl overflow-hidden border-2 transition-all ${selectedAvatar === img ? 'border-purple-500 scale-105 shadow-lg shadow-purple-500/20' : 'border-white/5 opacity-60 hover:opacity-100'}`}
                  >
                    <img src={img} className="size-full object-cover" alt="avatar" />
                  </button>
                ))}
              </div>

              <div className="w-full">
                <input
                  type="file"
                  ref={fileInputRef}
                  onChange={handleFileUpload}
                  accept="image/*"
                  className="hidden"
                />
                <button
                  onClick={() => fileInputRef.current?.click()}
                  className="w-full p-6 rounded-3xl bg-white/5 border border-dashed border-white/20 flex flex-col items-center gap-3 hover:bg-white/10 transition-colors group"
                >
                  <div className="size-12 rounded-full bg-white/5 flex items-center justify-center group-hover:scale-110 transition-transform">
                    <span className="material-symbols-outlined text-2xl text-purple-400">upload</span>
                  </div>
                  <span className="text-sm font-bold text-gray-400">Upload Custom Image</span>
                </button>
              </div>
            </div>
          )}

          {activeTab === 'emotes' && (
            <div className="animate-in fade-in slide-in-from-bottom-2 duration-300 pb-20 text-center">
              {/* Reward Status Header */}
              <div className="mb-6 p-6 rounded-[2rem] bg-gradient-to-br from-purple-500/10 to-indigo-500/10 border border-purple-500/20">
                <div className="size-12 rounded-full bg-purple-500/20 flex items-center justify-center mx-auto mb-4">
                  <span className="material-symbols-outlined text-2xl text-purple-400">star</span>
                </div>
                <h3 className="text-lg font-bold text-white mb-2">Weekly Performance Rewards</h3>
                <p className="text-sm text-gray-400 max-w-xs mx-auto">
                  Earn scores above <span className="text-green-400 font-bold">80%</span> in your weekly practice to unlock new moves!
                </p>
              </div>

              <div className="flex flex-wrap gap-4 justify-center">
                {emoteOptions.map((option) => {
                  const isLocked = !unlockedEmotes.includes(option.id);
                  return (
                    <button
                      key={option.id}
                      onMouseEnter={() => setHoveredEmoteId(option.id)}
                      onMouseLeave={() => setHoveredEmoteId(null)}
                      onClick={() => setSelectedEmoteId(option.id)}
                      className={`group w-[130px] h-[130px] rounded-[2rem] border transition-all duration-500 relative overflow-hidden flex flex-col items-center justify-center gap-3 ${selectedEmoteId === option.id || hoveredEmoteId === option.id
                        ? 'border-purple-500 bg-purple-500/10 shadow-[0_0_30px_rgba(168,85,247,0.15)] scale-[1.02]'
                        : 'border-white/10 bg-white/5 hover:border-white/20'
                        }`}
                    >
                      {isLocked && (
                        <div className="absolute top-4 right-4 z-20">
                          <span className="material-symbols-outlined text-lg text-purple-400/40 font-bold">lock</span>
                        </div>
                      )}

                      {!isLocked && option.id !== 'none' && (
                        <div className="absolute top-4 right-4 z-20">
                          <span className="material-symbols-outlined text-lg text-green-400 font-bold animate-in zoom-in duration-500">check_circle</span>
                        </div>
                      )}

                      <div className="relative z-10 flex flex-col items-center gap-3">
                        <div className={`size-14 rounded-2xl flex items-center justify-center transition-all duration-500 ${selectedEmoteId === option.id ? 'bg-purple-500 text-white shadow-lg' : 'bg-white/5 text-gray-400'}`}>
                          <span className="material-symbols-outlined text-3xl">
                            {option.icon}
                          </span>
                        </div>
                        <span className={`text-[10px] font-black uppercase tracking-[0.15em] ${selectedEmoteId === option.id ? 'text-purple-400' : 'text-white/40 group-hover:text-white/70'}`}>
                          {option.name}
                        </span>
                      </div>

                      {isLocked && hoveredEmoteId === option.id && (
                        <div className="absolute inset-x-0 bottom-0 bg-purple-600/90 py-2 backdrop-blur-sm animate-in slide-in-from-bottom-full duration-300">
                          <span className="text-[8px] font-black text-white uppercase tracking-widest">Locked Reward</span>
                        </div>
                      )}
                    </button>
                  );
                })}
              </div>
            </div>
          )}
        </div>
      </main>
    </div>
  );
};

export default AvatarCustomizationScreen;
