'use client';

import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import { useAppContext } from '@/context/AppContext';
import ModelViewer3D from '@/components/ModelViewer3D';
import CreateStoryModal from '@/components/CreateStoryModal';

const KidsHomeScreen = () => {
  const router = useRouter();
  const { state } = useAppContext();
  const [isStoryModalOpen, setIsStoryModalOpen] = useState(false);
  const [modelMessage, setModelMessage] = useState<string>("Hi Alice! Let's go on an adventure!");

  const kidMessages = [
    "You're a superstar learner! ⭐",
    "Wow! Alice, your Spanish is magical! 🪄",
    "Want to create a new story together?",
    "You've collected 3 stars today! So cool!",
    "Alice, you're doing a great job! Let's play!",
    "Ready to meet the Pizza Dragon? 🍕🐲"
  ];

  useEffect(() => {
    const interval = setInterval(() => {
      const randomMsg = kidMessages[Math.floor(Math.random() * kidMessages.length)];
      setModelMessage(randomMsg);
    }, 10000);
    return () => clearInterval(interval);
  }, []);

  const stories = [
    { id: 'zoo', title: 'Zoo Adventure', emoji: '🦁', color: 'bg-orange-100 text-orange-700', difficulty: 'Easy' },
    { id: 'kitchen', title: 'Kitchen Fun', emoji: '🍕', color: 'bg-red-100 text-red-700', difficulty: 'Easy' },
    { id: 'space', title: 'Space Explorer', emoji: '🚀', color: 'bg-blue-100 text-blue-700', difficulty: 'Medium' },
    { id: 'farm', title: 'Farm Life', emoji: '🐄', color: 'bg-green-100 text-green-700', difficulty: 'Easy' }
  ];

  if (!state.user) return null;

  return (
    <div className="relative min-h-screen w-full flex flex-col overflow-hidden bg-gradient-to-b from-pink-100 via-purple-50 to-blue-100 text-purple-900">

      {/* Magical Background Elements */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-[-10%] left-[-10%] w-[400px] h-[400px] bg-pink-300/30 blur-[100px] rounded-full animate-pulse"></div>
        <div className="absolute bottom-[-10%] right-[-10%] w-[400px] h-[400px] bg-blue-300/30 blur-[100px] rounded-full animate-bounce-slow"></div>
      </div>

      <header className="lg:hidden relative z-20 flex items-center justify-between p-6 pt-8">
        <div className="flex items-center gap-3">
          <div className="size-12 rounded-full bg-gradient-to-br from-pink-400 to-purple-500 flex items-center justify-center shadow-lg text-2xl">🌟</div>
          <div>
            <h1 className="text-2xl font-bold">Hi, Alice!</h1>
            <p className="text-xs font-semibold text-purple-600">Ready for magic?</p>
          </div>
        </div>
        <button onClick={() => router.push('/avatar-customization')} className="size-12 rounded-full bg-white/80 backdrop-blur-sm shadow-md flex items-center justify-center">
          <img src={state.user.avatar} alt="Alice" className="size-10 rounded-full object-cover" />
        </button>
      </header>

      <main className="relative z-10 flex-1 grid grid-cols-1 lg:grid-cols-12 gap-6 p-4 lg:p-8 lg:h-screen lg:overflow-hidden">

        {/* LEFT COLUMN: Goals & Stories */}
        <div className="lg:col-span-3 flex flex-col gap-4 lg:overflow-y-auto no-scrollbar">
          <div className="hidden lg:block mb-2">
            <h1 className="text-3xl font-black text-purple-800">Hi, Alice! 👋</h1>
            <p className="text-purple-600 font-bold">Let's learn and play!</p>
          </div>

          <div className="p-6 rounded-[2.5rem] bg-white/80 backdrop-blur-md border-b-4 border-purple-200 shadow-xl">
            <h3 className="text-sm font-black text-purple-400 uppercase tracking-widest mb-4">Today's Star Goal</h3>
            <div className="flex items-end gap-2 mb-2">
              <span className="text-4xl font-black text-purple-600">3 / 5</span>
              <span className="text-sm text-purple-400 mb-1.5 font-bold">Stars</span>
            </div>
            <div className="w-full h-4 bg-purple-100 rounded-full overflow-hidden">
              <div className="h-full bg-gradient-to-r from-yellow-400 to-orange-400 w-[60%] rounded-full shadow-[0_0_10px_rgba(251,191,36,0.5)]"></div>
            </div>
          </div>

          <button
            onClick={() => setIsStoryModalOpen(true)}
            className="w-full group relative p-6 rounded-[2.5rem] bg-gradient-to-br from-purple-500 to-indigo-600 shadow-xl hover:scale-[1.02] transition-all"
          >
            <div className="relative z-10 flex items-center gap-4 text-white">
              <div className="size-12 rounded-2xl bg-white/20 flex items-center justify-center text-3xl animate-bounce">🪄</div>
              <div className="text-left">
                <h3 className="font-black text-lg">Magic Storyboard</h3>
                <p className="text-xs font-bold text-white/80">Make your own adventure!</p>
              </div>
            </div>
          </button>

          <div className="space-y-3 mt-2">
            <h3 className="text-sm font-black text-purple-400 uppercase tracking-widest ml-2">Quick Adventures</h3>
            <div className="grid grid-cols-1 gap-3">
              {stories.slice(0, 2).map((story) => (
                <button
                  key={story.id}
                  onClick={() => router.push(`/kids-story-speak/${story.id}`)}
                  className="p-4 rounded-3xl bg-white/90 border-b-4 border-purple-100 flex items-center gap-4 hover:bg-white transition-all shadow-md group"
                >
                  <div className="text-3xl group-hover:scale-110 transition-transform">{story.emoji}</div>
                  <div className="text-left">
                    <p className="font-black text-purple-800">{story.title}</p>
                    <p className="text-[10px] font-bold text-purple-400">{story.difficulty}</p>
                  </div>
                  <span className="ml-auto material-symbols-outlined text-purple-300">chevron_right</span>
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* CENTER COLUMN: The Companion */}
        <div className="lg:col-span-6 relative flex flex-col min-h-[400px]">
          <div className="relative flex-1 bg-white/40 rounded-[3rem] border-4 border-white/60 overflow-hidden flex items-center justify-center shadow-2xl overflow-hidden group">
            <ModelViewer3D message={modelMessage} />
            <div className="absolute top-8 right-8 animate-float-delayed z-20">
              <div className="px-6 py-4 rounded-3xl bg-white/90 backdrop-blur-xl border-b-4 border-purple-200 text-lg font-black text-purple-800 shadow-2xl flex items-center gap-3">
                <span className="text-2xl animate-bounce">✨</span> {modelMessage}
              </div>
            </div>
          </div>
        </div>

        {/* RIGHT COLUMN: Rewards & Stats */}
        <div className="lg:col-span-3 flex flex-col gap-4">
          <div className="p-6 rounded-[2.5rem] bg-white border-b-4 border-yellow-200 shadow-xl">
            <div className="flex justify-between items-center mb-4">
              <h3 className="text-sm font-black text-purple-400 uppercase tracking-widest">Rewards</h3>
              <button onClick={() => router.push('/kids-rewards')} className="text-xs font-black text-purple-600">See All</button>
            </div>
            <div className="grid grid-cols-3 gap-3">
              {[...Array(6)].map((_, i) => (
                <div key={i} className={`aspect-square rounded-2xl flex items-center justify-center text-2xl shadow-inner ${i < 3 ? 'bg-yellow-50 text-yellow-500' : 'bg-gray-50 text-gray-300'}`}>
                  {i === 0 ? '🏆' : i === 1 ? '💎' : i === 2 ? '🦁' : '❓'}
                </div>
              ))}
            </div>
          </div>

          <div className="p-6 rounded-[2.5rem] bg-gradient-to-br from-yellow-300 to-orange-400 text-white shadow-xl relative overflow-hidden group">
            <h3 className="text-sm font-black uppercase tracking-widest mb-4 flex items-center gap-2">
              <span className="material-symbols-outlined">auto_awesome</span> Weekly Quest
            </h3>
            <div className="mb-4">
              <p className="text-2xl font-black mb-1">Story Explorer</p>
              <p className="text-xs font-bold text-white/80 mb-3">Complete 5 stories this week!</p>
              <div className="w-full h-4 bg-black/10 rounded-full overflow-hidden">
                <div className="h-full bg-white rounded-full w-[60%] shadow-[0_0_15px_rgba(255,255,255,0.8)]"></div>
              </div>
            </div>
            <p className="text-[10px] font-bold">Progress: 3 / 5 Stories</p>
          </div>

          <div className="flex-1 p-6 rounded-[2.5rem] bg-white/60 border-b-4 border-blue-200 flex flex-col items-center justify-center text-center">
            <div className="size-20 rounded-full bg-gradient-to-tr from-blue-400 to-purple-500 flex items-center justify-center mb-4 shadow-xl">
              <span className="material-symbols-outlined text-4xl text-white">shield</span>
            </div>
            <h3 className="font-black text-purple-800">Brave Learner</h3>
            <p className="text-xs font-bold text-purple-400 px-4">You've learned for 3 days in a row! Keep going!</p>
          </div>
        </div>

      </main>

      {/* Navigation */}
      <nav className="lg:hidden fixed bottom-6 left-1/2 -translate-x-1/2 w-[90%] max-w-sm z-50">
        <ul className="flex justify-between items-center bg-white/90 backdrop-blur-xl border-4 border-purple-100 rounded-full px-8 py-3 shadow-2xl">
          <li><button className="material-symbols-outlined text-3xl text-purple-600 font-black">home</button></li>
          <li><button className="material-symbols-outlined text-3xl text-purple-300">book</button></li>
          <li><button className="material-symbols-outlined text-3xl text-purple-300">stars</button></li>
          <li><button className="material-symbols-outlined text-3xl text-purple-300">face</button></li>
        </ul>
      </nav>

      <CreateStoryModal
        isOpen={isStoryModalOpen}
        onClose={() => setIsStoryModalOpen(false)}
        onSubmit={(userStory) => {
          setIsStoryModalOpen(false);
          router.push(`/speak?userStory=${encodeURIComponent(userStory)}&topic=Custom Story&lessonType=story`);
        }}
      />

      <style jsx global>{`
        @keyframes bounce-slow {
          0%, 100% { transform: translateY(0); }
          50% { transform: translateY(-20px); }
        }
        .animate-bounce-slow { animation: bounce-slow 6s infinite ease-in-out; }
        .animate-float-delayed { animation: bounce-slow 4s infinite ease-in-out; animation-delay: 1s; }
      `}</style>
    </div>
  );
};

export default KidsHomeScreen;
