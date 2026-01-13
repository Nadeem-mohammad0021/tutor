'use client';

import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import { useAppContext } from '@/context/AppContext';
import { useTheme } from '@/context/ThemeContext';
import ModelViewer3D from '@/components/ModelViewer3D';
import WeeklyReportModal from '@/components/WeeklyReportModal';
import CreateStoryModal from '@/components/CreateStoryModal';

const HomeDashboard = () => {
  const router = useRouter();
  const { state, dispatch } = useAppContext();
  const { theme } = useTheme();
  const [savedAnimation, setSavedAnimation] = useState<string>('');
  const [activeReport, setActiveReport] = useState<any>(null);
  const [isStoryModalOpen, setIsStoryModalOpen] = useState(false);
  const [modelMessage, setModelMessage] = useState<string>('');
  const [showGiftPopup, setShowGiftPopup] = useState(false);
  const [unlockedEmote, setUnlockedEmote] = useState<string>('');

  const proactiveMessages = [
    "¡Increíble! Your pronunciation is getting much better!",
    "Remember to practice your verb conjugations today!",
    "You're only 15 minutes away from your weekly goal!",
    "Level 4 Spanish is looking closer than ever!",
    "Try a quick challenge to keep your streak alive!",
    "Great job on that last lesson! Your fluency is rising."
  ];

  // Animation Mapping
  const emoteMapping: Record<string, string> = {
    'agree_gesture': 'Dead',
    'alert': 'Slow_Orc_Walk',
    'arise': 'Triple_Combo_Attack',
    'boxing_practice': 'Unsteady_Walk',
    'dead': 'Walking',
    'idle': 'Idle',
    'run_03': 'Run_03',
    'running': 'Agree_Gesture',
    'skill_01': 'Alert',
    'skill_03': 'Arise',
    'slow_orc_walk': 'Boxing_Practice',
    'triple_combo': 'Running',
    'unsteady_walk': 'Skill_01',
    'walking': 'Skill_03',
  };

  useEffect(() => {
    const configStr = localStorage.getItem('avatar-config');
    if (configStr) {
      try {
        const config = JSON.parse(configStr);
        if (config.emoteId && emoteMapping[config.emoteId]) {
          setSavedAnimation(emoteMapping[config.emoteId]);
        }
      } catch (e) {
        console.error("Failed to parse avatar config", e);
      }
    }
  }, []);

  // Set initial message and rotate through proactive messages
  useEffect(() => {
    if (state.user) {
      setModelMessage(`¡Hola, ${state.user.name}! Ready to level up?`);
    }

    const interval = setInterval(() => {
      const randomMsg = proactiveMessages[Math.floor(Math.random() * proactiveMessages.length)];
      setModelMessage(randomMsg);
    }, 12000); // 12 seconds
    return () => clearInterval(interval);
  }, [state.user]);

  const handleLevelClick = (level: any) => {
    if (level.completed) {
      setActiveReport({
        levelId: level.id,
        topic: level.title,
        difficulty: level.difficulty,
        stats: {
          fluency: 85,
          vocabulary: 80,
          mistakes: 2,
          minutes: 10,
          bestScore: 82
        }
      });
    } else {
      router.push(`/speak?topic=${level.title}&difficulty=${level.difficulty}&levelId=${level.id}`);
    }
  };

  if (!state.user) return null;

  return (
    <div className="relative min-h-screen w-full flex flex-col overflow-hidden bg-[#0f0c15] text-white selection:bg-purple-500/30">

      {/* 🌌 Animated Background Ambience */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-[-10%] left-[-20%] w-[600px] h-[600px] bg-purple-600/20 blur-[120px] rounded-full animate-float-slow"></div>
        <div className="absolute bottom-[-10%] right-[-20%] w-[500px] h-[500px] bg-blue-600/10 blur-[120px] rounded-full animate-float-delayed"></div>
        <div className="absolute top-[40%] left-[30%] w-[300px] h-[300px] bg-pink-600/10 blur-[100px] rounded-full animate-pulse-slow"></div>
      </div>

      <header className="lg:hidden relative z-20 flex items-center justify-between p-6 pt-8">
        <div>
          <h1 className="text-3xl font-bold tracking-tight bg-clip-text text-transparent bg-gradient-to-r from-white to-gray-400">
            Hi, {state.user.name}
          </h1>
          <p className="text-sm text-gray-400 font-medium mt-1">Ready to create fluency?</p>
        </div>
        <div className="flex items-center gap-3">
          <div className="flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-orange-500/10 border border-orange-500/20 ring-1 ring-orange-500/10">
            <span className="material-symbols-outlined text-orange-400 text-lg fill-1">local_fire_department</span>
            <span className="text-sm font-bold text-orange-400">{state.user.streak}</span>
          </div>
          <button onClick={() => router.push('/avatar-customization')} className="relative size-10 rounded-full bg-gradient-to-br from-purple-500 to-indigo-600 p-[1px] shadow-lg shadow-purple-500/20">
            <div className="size-full rounded-full bg-[#0f0c15] flex items-center justify-center overflow-hidden">
              <img src={state.user.avatar} alt="Profile" className="size-full object-cover opacity-90 hover:opacity-100 transition-opacity" />
            </div>
          </button>
        </div>
      </header>

      <main className="relative z-10 flex-1 grid grid-cols-1 lg:grid-cols-12 gap-6 p-4 pt-4 lg:p-8 lg:h-screen lg:overflow-hidden">

        <div className="lg:col-span-3 flex flex-col gap-4 lg:overflow-y-auto lg:pr-2 no-scrollbar">
          <div className="hidden lg:block mb-4">
            <h1 className="text-3xl font-bold tracking-tight text-white">Hi, {state.user.name} 👋</h1>
            <p className="text-gray-400 mt-1">Ready to practice {state.user.targetLanguage} today?</p>
          </div>

          <div className="p-6 rounded-[2rem] bg-white/5 border border-white/5 backdrop-blur-md">
            <h3 className="text-sm font-bold text-gray-400 uppercase tracking-widest mb-4">Daily Progress</h3>
            <div className="flex items-end gap-2 mb-2">
              <span className="text-4xl font-bold text-white">{Math.round((state.user.dailyProgress / state.user.dailyGoal) * 100)}%</span>
              <span className="text-sm text-gray-400 mb-1.5">of {state.user.dailyGoal} min goal</span>
            </div>
            <div className="w-full h-2 bg-white/10 rounded-full overflow-hidden">
              <div
                className="h-full bg-gradient-to-r from-teal-400 to-emerald-400 shadow-[0_0_10px_rgba(45,212,191,0.5)] transition-all duration-500"
                style={{ width: `${Math.min(100, (state.user.dailyProgress / state.user.dailyGoal) * 100)}%` }}
              ></div>
            </div>
            <p className="text-xs text-gray-400 mt-2">{state.user.dailyProgress} / {state.user.dailyGoal} minutes today</p>
          </div>

          <button
            onClick={() => handleLevelClick({ id: 'level-current', title: `Unit ${state.user?.level}: ${state.user?.levelName}`, difficulty: 'Intermediate', completed: false })}
            className="w-full relative group p-6 rounded-[2rem] bg-gradient-to-br from-purple-600/20 to-indigo-600/20 border border-purple-500/30 overflow-hidden hover:scale-[1.02] transition-all cursor-pointer"
          >
            <div className="bg-[#1a1625] rounded-[1.95rem] p-6 text-left h-full">
              <div className="flex justify-between items-start mb-4">
                <div className="size-10 rounded-full bg-orange-500/20 flex items-center justify-center text-orange-400">
                  <span className="material-symbols-outlined fill-1">play_arrow</span>
                </div>
                <span className="px-2 py-1 rounded-md bg-white/5 text-[10px] font-bold text-gray-400 border border-white/5">UNIT {state.user.level}</span>
              </div>
              <h2 className="text-xl font-bold text-white mb-1">{state.user.levelName}</h2>
              <p className="text-xs text-gray-400">Continue your {state.user.targetLanguage} journey</p>
            </div>
          </button>

          <div className="hidden lg:flex flex-col gap-3 mt-4">
            <div className="flex justify-between items-center mb-1">
              <h3 className="text-sm font-bold text-gray-400 uppercase tracking-widest">My Languages</h3>
              <button onClick={() => router.push('/learning-languages')} className="text-xs text-purple-400 hover:text-purple-300">View All</button>
            </div>
            {(() => {
              const langCode = {
                'Spanish': 'es', 'French': 'fr', 'German': 'de', 'Italian': 'it',
                'Japanese': 'jp', 'Chinese': 'cn', 'English': 'gb', 'Portuguese': 'pt',
                'Russian': 'ru', 'Korean': 'kr'
              }[state.user.targetLanguage] || 'us';

              const langSymbol = {
                'Spanish': 'Ñ', 'French': 'Ç', 'German': 'ß', 'Italian': 'C',
                'Japanese': 'あ', 'Chinese': '中', 'English': 'En', 'Portuguese': 'Ã',
                'Russian': 'Я', 'Korean': '가'
              }[state.user.targetLanguage] || state.user.targetLanguage.charAt(0);

              return (
                <div className="p-4 rounded-2xl bg-white/5 border border-white/5 flex items-center gap-4 hover:bg-white/10 transition-colors cursor-pointer">
                  <div className="relative size-10 flex-shrink-0">
                    <div className="size-10 rounded-full bg-white/10 flex items-center justify-center text-white font-bold">{langSymbol}</div>
                    <div className="absolute -bottom-1 -right-1 size-4 rounded-full border border-[#1a1625] overflow-hidden">
                      <img src={`https://flagcdn.com/w40/${langCode}.png`} alt={langCode} className="w-full h-full object-cover" />
                    </div>
                  </div>
                  <div className="flex-1">
                    <p className="font-bold text-sm">{state.user.targetLanguage}</p>
                    <p className="text-[10px] text-gray-400">Level {state.user.level} • {state.user.levelName}</p>
                  </div>
                  <span className="w-2 h-2 rounded-full bg-green-500 shadow-[0_0_8px_rgba(34,197,94,0.6)]"></span>
                </div>
              );
            })()}
          </div>

          {state.user.isKidsMode && (
            <button
              onClick={() => setIsStoryModalOpen(true)}
              className="mt-4 w-full group relative p-6 rounded-[2rem] bg-gradient-to-br from-pink-500/20 via-purple-500/20 to-blue-500/20 border border-white/10 overflow-hidden hover:scale-[1.02] transition-all"
            >
              <div className="relative z-10 flex items-center gap-4">
                <div className="size-12 rounded-2xl bg-white/10 flex items-center justify-center text-2xl animate-bounce">🪄</div>
                <div className="text-left">
                  <h3 className="font-bold text-white">Magic Storyboard</h3>
                  <p className="text-xs text-gray-400">Create your own adventure!</p>
                </div>
              </div>
            </button>
          )}
        </div>

        <div className="lg:col-span-6 relative flex flex-col">
          <div className="relative flex-1 bg-gradient-to-b from-purple-900/10 to-blue-900/10 rounded-[2.5rem] border border-white/5 overflow-hidden flex items-center justify-center group">
            <div className="absolute top-10 left-10 lg:left-20 animate-float-delayed z-20">
              <div className="bg-white/10 backdrop-blur-md border border-white/10 p-4 rounded-2xl rounded-tl-none shadow-xl max-w-[200px]">
                <p className="text-xs font-bold text-gray-300 mb-1">Current Focus</p>
                <p className="text-sm font-bold text-white">{state.user?.levelName || 'Basics'}</p>
              </div>
            </div>

            <div className="absolute inset-x-0 top-0 bottom-0 flex items-center justify-center pointer-events-none">
              <div className="absolute w-[400px] h-[400px] bg-gradient-to-tr from-purple-500/10 to-blue-500/10 rounded-full blur-[80px]"></div>
              <div className="absolute w-[300px] h-[300px] bg-white/5 rounded-full backdrop-blur-3xl"></div>
              <div className="w-full h-full flex items-center justify-center">
                <ModelViewer3D periodicAnimation={savedAnimation} message={modelMessage} />
              </div>
            </div>

            <div className="absolute bottom-8 left-1/2 -translate-x-1/2 z-30 flex items-center gap-4">
              <button onClick={() => router.push('/speak')} className="flex items-center gap-2 px-6 py-3 rounded-full bg-white text-black font-bold shadow-xl hover:scale-105 transition-transform">
                <span className="material-symbols-outlined text-black">mic</span>
                Start Speaking
              </button>
            </div>
          </div>
        </div>


        <div className="hidden lg:flex lg:col-span-3 flex-col gap-4">

          <div className="p-6 rounded-[2rem] bg-gradient-to-br from-indigo-900/40 to-purple-900/40 border border-indigo-500/20 shadow-xl relative overflow-hidden group">
            <div className="absolute -top-10 -right-10 w-32 h-32 bg-indigo-500/10 rounded-full blur-3xl group-hover:bg-indigo-500/20 transition-all"></div>
            <h3 className="text-sm font-bold text-indigo-300 uppercase tracking-widest mb-4 flex items-center gap-2">
              <span className="material-symbols-outlined text-sm">stars</span> Daily Goal
            </h3>
            <div className="mb-4">
              <div className="flex justify-between items-end mb-2">
                <span className="text-2xl font-black text-white">{state.user?.dailyProgress || 0} / {state.user?.dailyGoal || 15}</span>
                <span className="text-xs font-bold text-indigo-400">mins</span>
              </div>
              <div className="w-full h-3 bg-white/10 rounded-full overflow-hidden">
                <div
                  className="h-full bg-gradient-to-r from-indigo-400 to-purple-400 shadow-[0_0_15px_rgba(129,140,248,0.5)] transition-all duration-1000"
                  style={{ width: `${Math.min(100, ((state.user?.dailyProgress || 0) / (state.user?.dailyGoal || 15)) * 100)}%` }}
                ></div>
              </div>
            </div>
            <p className="text-[10px] text-indigo-200/60 leading-relaxed">
              Complete your daily goal to build your
              <span className="text-indigo-300 font-bold ml-1">Streak</span>!
            </p>
          </div>

          <div className="flex-1 p-6 rounded-[2rem] bg-white/5 border border-white/5 flex flex-col items-center justify-center text-center">
            <div className="size-20 rounded-full bg-gradient-to-tr from-yellow-400 to-orange-500 flex items-center justify-center mb-4 shadow-[0_0_30px_rgba(251,191,36,0.2)]">
              <span className="material-symbols-outlined text-4xl text-white">local_fire_department</span>
            </div>
            <h3 className="font-bold text-white mb-1">{state.user?.streak || 0} Day Streak</h3>
            <p className="text-xs text-gray-400 px-4">You're on fire! Keep learning every day to increase your streak.</p>
          </div>

          {/* Leaderboard Section - Moved to Sidebar */}
          <div className="p-6 rounded-[2rem] bg-white/5 border border-white/5">
            <h3 className="text-sm font-bold text-gray-400 uppercase tracking-widest mb-3">Leaderboard</h3>
            <div className="space-y-3">
              {(() => {
                const mockUsers = [
                  { name: 'Sarah M.', xp: 2450, isYou: false },
                  { name: 'Mike R.', xp: 2380, isYou: false },
                  { name: 'Emma L.', xp: 2210, isYou: false },
                  { name: 'Alex K.', xp: 2150, isYou: false },
                  { name: 'David B.', xp: 1950, isYou: false },
                  { name: 'Lisa W.', xp: 2600, isYou: false }
                ];

                const allUsers = [
                  ...mockUsers,
                  // 1. Safe User Check
                  // The component already returns null if state.user is not available at the top level.
                  // If a loading state is desired here, it would need to be handled differently.
                  // Assuming state.user is available due to the top-level check.
                  { name: state.user?.name || 'You', xp: state.user?.xp || 0, isYou: true }
                ];

                const sortedUsers = allUsers.sort((a, b) => b.xp - a.xp);
                const displayUsers = sortedUsers.slice(0, 5);

                return displayUsers.map((player, i) => (
                  <div
                    key={i}
                    className={`flex items-center gap-3 p-2 rounded-xl transition-all ${player.isYou ? 'bg-purple-500/20 border border-purple-500/30' : 'bg-white/5 hover:bg-white/10'}`}
                  >
                    <span className={`text-xs font-bold ${i < 3 ? 'text-yellow-400' : 'text-gray-400'}`}>
                      #{i + 1}
                    </span>
                    <div className="flex-1">
                      <p className={`text-sm font-bold ${player.isYou ? 'text-purple-400' : 'text-white'}`}>
                        {player.name}
                      </p>
                    </div>
                    <span className="text-xs text-gray-400 font-mono">{player.xp} XP</span>
                  </div>
                ));
              })()}
            </div>
          </div>
        </div>
      </main>

      <nav className="lg:hidden fixed bottom-6 left-1/2 -translate-x-1/2 w-[90%] max-w-sm z-50">
        <ul className="flex justify-between items-center bg-[#1a1625]/80 backdrop-blur-xl border border-white/10 rounded-full px-6 py-3 shadow-2xl shadow-black/50">
          <li>
            <button onClick={() => router.push('/home')} className="flex flex-col items-center gap-1 text-white group">
              <span className="material-symbols-outlined text-2xl fill-1 text-purple-400">home</span>
            </button>
          </li>
          <li>
            <button onClick={() => router.push('/speak')} className="flex flex-col items-center gap-1 text-gray-500 hover:text-white transition-colors">
              <span className="material-symbols-outlined text-2xl">graphic_eq</span>
            </button>
          </li>
          <li>
            <button onClick={() => router.push('/language-levels')} className="flex flex-col items-center gap-1 text-gray-500 hover:text-white transition-colors">
              <span className="material-symbols-outlined text-2xl">map</span>
            </button>
          </li>
          <li>
            <button onClick={() => router.push('/profile')} className="flex flex-col items-center gap-1 text-gray-500 hover:text-white transition-colors">
              <span className="material-symbols-outlined text-2xl">person</span>
            </button>
          </li>
        </ul>
      </nav>

      {activeReport && (
        <WeeklyReportModal
          isOpen={!!activeReport}
          onClose={() => setActiveReport(null)}
          onRetry={() => {
            router.push(`/speak?topic=${activeReport.topic}&difficulty=${activeReport.difficulty}&levelId=${activeReport.levelId}`);
          }}
          stats={activeReport.stats}
        />
      )}

      <CreateStoryModal
        isOpen={isStoryModalOpen}
        onClose={() => setIsStoryModalOpen(false)}
        onSubmit={(userStory) => {
          setIsStoryModalOpen(false);
          router.push(`/speak?userStory=${encodeURIComponent(userStory)}&topic=Custom Story&lessonType=story`);
        }}
      />

      {/* Gift Popup for Emote Unlocks */}
      {showGiftPopup && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 backdrop-blur-sm animate-in fade-in">
          <div className="relative bg-gradient-to-br from-purple-600/20 to-pink-600/20 border border-white/20 rounded-3xl p-8 max-w-md mx-4 animate-in zoom-in-95 duration-500">
            <div className="absolute -inset-1 bg-gradient-to-r from-purple-500 to-pink-500 rounded-3xl blur opacity-30 animate-pulse"></div>
            <div className="relative bg-[#1a1625] rounded-3xl p-8 text-center">
              <div className="text-6xl mb-4 animate-bounce">🎁</div>
              <h2 className="text-2xl font-black text-white mb-2">New Emote Unlocked!</h2>
              <p className="text-gray-400 mb-6">You've earned a new emote: <span className="text-purple-400 font-bold">{unlockedEmote}</span></p>
              <button
                onClick={() => setShowGiftPopup(false)}
                className="w-full bg-gradient-to-r from-purple-500 to-pink-500 text-white font-black py-3 rounded-xl hover:opacity-90 transition-all"
              >
                Awesome!
              </button>
            </div>
          </div>
        </div>
      )}

      <style jsx global>{`
        @keyframes float-slow {
          0%, 100% { transform: translate(0, 0); }
          50% { transform: translate(20px, -20px); }
        }
        @keyframes float-delayed {
          0%, 100% { transform: translate(0, 0); }
          50% { transform: translate(-15px, 15px); }
        }
        .animate-float-slow { animation: float-slow 8s infinite ease-in-out; }
        .animate-float-delayed { animation: float-delayed 10s infinite ease-in-out; }
        .animate-pulse-slow { animation: pulse 4s infinite ease-in-out; }
      `}</style>
    </div>
  );
};

export default HomeDashboard;
