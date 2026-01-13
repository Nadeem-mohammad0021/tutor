'use client';

import { useRouter } from 'next/navigation';
import { useAppContext } from '@/context/AppContext';

const ProfilePage = () => {
  const router = useRouter();
  const { state } = useAppContext();

  // Use mock data if user state isn't fully populated yet
  const user = state.user || {
    name: 'Alice Johnson',
    avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Alice',
    levelName: 'Conversationalist B1',
    streak: 14,
    confidenceScore: 84
  };

  return (
    <div className="min-h-screen w-full bg-[#0f0c15] text-white relative overflow-hidden">
      {/* 🌌 Animated Background Ambience */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-[-20%] right-[-10%] w-[600px] h-[600px] bg-purple-600/10 blur-[150px] rounded-full animate-float-slow"></div>
        <div className="absolute bottom-[-20%] left-[-10%] w-[500px] h-[500px] bg-blue-600/10 blur-[150px] rounded-full animate-float-delayed"></div>
      </div>

      <div className="relative z-10 p-4 lg:p-8 max-w-7xl mx-auto flex flex-col lg:flex-row gap-8">

        {/* 🧍 LEFT COLUMN: Hero Identity (Interactive) */}
        <div className="w-full lg:w-1/3 flex flex-col gap-6">

          {/* Profile Card */}
          <div className="relative overflow-hidden rounded-[2.5rem] bg-gradient-to-br from-white/10 to-white/5 border border-white/10 backdrop-blur-xl p-8 flex flex-col items-center text-center shadow-2xl">
            <div className="absolute top-4 right-4 group">
              <button onClick={() => router.push('/settings')} className="p-2 rounded-xl hover:bg-white/10 transition-colors">
                <span className="material-symbols-outlined text-gray-400 group-hover:text-white transition-colors">settings</span>
              </button>
            </div>

            {/* Glowing Avatar */}
            <div className="relative mb-6 group cursor-pointer">
              <div className="absolute -inset-1 bg-gradient-to-tr from-purple-500 via-pink-500 to-orange-500 rounded-full opacity-70 blur-md group-hover:opacity-100 group-hover:blur-lg transition-all duration-500"></div>
              <div className="relative size-32 lg:size-40 rounded-full border-4 border-[#1a1625] overflow-hidden bg-slate-800">
                <img src={user.avatar} alt="Profile" className="w-full h-full object-cover" />
              </div>
              <div className="absolute bottom-1 right-2 bg-[#1a1625] p-1.5 rounded-full">
                <div className="size-4 shrink-0 rounded-full bg-green-500 border-2 border-[#1a1625]"></div>
              </div>
            </div>

            <h1 className="text-3xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-white to-gray-400 mb-2">{user.name}</h1>
            <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-white/5 border border-white/5 backdrop-blur-md">
              <span className="w-2 h-2 rounded-full bg-purple-400 animate-pulse"></span>
              <span className="text-sm font-semibold text-purple-200">{user.levelName}</span>
            </div>

            {/* Mini Stats Row */}
            <div className="w-full grid grid-cols-2 gap-4 mt-8">
              <div className="p-4 rounded-2xl bg-[#0f0c15]/50 border border-white/5 flex flex-col items-center">
                <span className="text-3xl font-black text-orange-400">{user.streak}</span>
                <span className="text-xs text-gray-400 font-bold uppercase tracking-wider">Day Streak</span>
              </div>
              <div className="p-4 rounded-2xl bg-[#0f0c15]/50 border border-white/5 flex flex-col items-center">
                <span className="text-3xl font-black text-blue-400">120m</span>
                <span className="text-xs text-gray-400 font-bold uppercase tracking-wider">Spoken</span>
              </div>
            </div>
          </div>
        </div>

        {/* RIGHT COLUMN: Progress & Stats */}
        <div className="w-full lg:w-2/3 flex flex-col gap-8">

          {/* Confidence Section */}
          <div className="rounded-[2.5rem] bg-white/5 border border-white/5 backdrop-blur-xl p-8 relative overflow-hidden group hover:bg-white/10 transition-colors">
            <div className="absolute top-0 right-0 w-32 h-32 bg-green-500/20 rounded-full blur-[60px] -mr-10 -mt-10"></div>
            <div className="flex items-center justify-between mb-6">
              <div>
                <h3 className="text-lg font-bold">Confidence Score</h3>
                <div className="flex items-baseline gap-2">
                  <span className="text-4xl font-black text-white">{user.confidenceScore}%</span>
                  <span className="text-xs font-bold text-green-400 flex items-center">+2% <span className="material-symbols-outlined text-sm">trending_up</span></span>
                </div>
              </div>
              <div className="size-12 rounded-full bg-green-500/20 flex items-center justify-center text-green-400">
                <span className="material-symbols-outlined text-2xl">mic</span>
              </div>
            </div>

            <div className="space-y-4">
              <div>
                <div className="flex justify-between text-xs font-bold text-gray-400 mb-2">
                  <span>Pronunciation</span>
                  <span>{Math.min(100, (user.confidenceScore || 0) + 5)}%</span>
                </div>
                <div className="h-2 w-full bg-white/10 rounded-full overflow-hidden">
                  <div className="h-full bg-green-400 shadow-[0_0_10px_rgba(74,222,128,0.5)]" style={{ width: `${Math.min(100, (user.confidenceScore || 0) + 5)}%` }}></div>
                </div>
              </div>
              <div>
                <div className="flex justify-between text-xs font-bold text-gray-400 mb-2">
                  <span>Fluency</span>
                  <span>{Math.min(100, Math.max(0, (user.confidenceScore || 0) - 5))}%</span>
                </div>
                <div className="h-2 w-full bg-white/10 rounded-full overflow-hidden">
                  <div className="h-full bg-blue-400 shadow-[0_0_10px_rgba(96,165,250,0.5)]" style={{ width: `${Math.min(100, Math.max(0, (user.confidenceScore || 0) - 5))}%` }}></div>
                </div>
              </div>
            </div>
          </div>

          {/* Languages Section */}
          <section>
            <div className="flex items-center justify-between mb-4 px-2">
              <h3 className="text-xl font-bold">My Languages</h3>
              <button
                onClick={() => router.push('/learning-languages')}
                className="text-sm font-bold text-purple-400 hover:text-purple-300 transition-colors"
              >
                View All
              </button>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
              {/* Active Language */}
              <div className="group relative p-6 rounded-[2.5rem] bg-gradient-to-b from-white/10 to-white/5 border border-white/10 hover:-translate-y-1 transition-transform duration-300">
                <div className="flex items-center gap-4 mb-4">
                  <span className="text-4xl text-shadow">
                    <span className="text-4xl text-shadow">
                      {(() => {
                        const langMap: any = {
                          'Spanish': '🇪🇸', 'French': '🇫🇷', 'German': '🇩🇪', 'Italian': '🇮🇹',
                          'Japanese': '🇯🇵', 'Chinese': '🇨🇳', 'English': '🇺🇸', 'English (US)': '🇺🇸', 'English (UK)': '🇬🇧',
                          'Hindi': '🇮🇳', 'Portuguese': '🇧🇷', 'Russian': '🇷🇺'
                        };
                        // Handle potential variations or defaults
                        const target = state.user?.targetLanguage || 'English (US)';
                        // Check for partial matches if direct match fails (e.g. "Spanish (Latin America)" -> "Spanish")
                        const key = Object.keys(langMap).find(k => target.startsWith(k)) || 'English (US)';
                        return langMap[target] || langMap[key] || '🏳️';
                      })()}
                    </span>
                  </span>
                  <div>
                    <h4 className="font-bold">{state.user?.targetLanguage || 'English (US)'}</h4>
                    <p className="text-xs text-green-400 font-bold bg-green-400/10 px-2 py-0.5 rounded-full inline-block">Active</p>
                  </div>
                </div>
                <div className="w-full bg-black/30 h-1.5 rounded-full overflow-hidden mb-2">
                  <div className="h-full bg-yellow-400" style={{ width: `${(state.user?.level || 1) * 10}%` }}></div>
                </div>
                <p className="text-xs text-gray-400 text-right">Level {state.user?.level || 1} • {Math.min(100, (state.user?.level || 1) * 10)}%</p>
              </div>

              {/* Add New */}
              <button
                onClick={() => router.push('/learning-languages')}
                className="rounded-[2.5rem] border-2 border-dashed border-white/10 flex flex-col items-center justify-center gap-3 hover:bg-white/5 hover:border-purple-500/50 transition-all group h-full min-h-[140px]"
              >
                <div className="size-10 rounded-full bg-white/5 flex items-center justify-center group-hover:bg-purple-500/20 group-hover:text-purple-400 transition-colors">
                  <span className="material-symbols-outlined">add</span>
                </div>
                <span className="font-bold text-sm text-gray-400 group-hover:text-white">Add Language</span>
              </button>
            </div>
          </section>

          {/* Account Settings Menu */}
          <section>
            <h3 className="text-xl font-bold mb-4 px-2">Account & Settings</h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {[
                { icon: 'palette', title: 'Avatar Customization', desc: 'Style your AI companion', color: 'text-pink-400', path: '/avatar-customization' },
                { icon: 'school', title: 'Mistakes Review', desc: 'Practice your weak spots', color: 'text-blue-400', path: '/mistakes-review' },
                { icon: 'workspace_premium', title: 'Certificates', desc: 'View your achievements', color: 'text-yellow-400', path: '/certificates' },
                { icon: 'subscriptions', title: 'Subscription', desc: 'Manage Premium', color: 'text-purple-400', path: '/subscription' },
              ].map((item) => (
                <button
                  key={item.title}
                  onClick={() => router.push(item.path)}
                  className="flex items-center gap-4 p-5 rounded-[2rem] bg-white/5 border border-white/5 hover:bg-white/10 transition-all text-left group"
                >
                  <div className={`size-12 rounded-full bg-white/5 flex items-center justify-center ${item.color} group-hover:scale-110 transition-transform`}>
                    <span className="material-symbols-outlined text-2xl">{item.icon}</span>
                  </div>
                  <div className="flex-1">
                    <h4 className="font-bold text-white group-hover:text-purple-200 transition-colors">{item.title}</h4>
                    <p className="text-xs text-gray-400">{item.desc}</p>
                  </div>
                  <span className="material-symbols-outlined text-gray-500 group-hover:translate-x-1 transition-transform">chevron_right</span>
                </button>
              ))}
            </div>
          </section>
        </div>
      </div>

      <nav className="fixed bottom-6 left-1/2 -translate-x-1/2 w-[90%] max-w-sm z-50 lg:hidden">
        <ul className="flex justify-between items-center bg-[#1a1625]/80 backdrop-blur-xl border border-white/10 rounded-full px-6 py-3 shadow-2xl">
          <li>
            <button onClick={() => router.push('/home')} className="p-3 text-gray-500 hover:text-white transition-colors">
              <span className="material-symbols-outlined text-2xl">home</span>
            </button>
          </li>
          <li>
            <button onClick={() => router.push('/speak')} className="p-3 text-gray-500 hover:text-white transition-colors">
              <span className="material-symbols-outlined text-2xl">graphic_eq</span>
            </button>
          </li>
          <li>
            <button onClick={() => router.push('/language-levels')} className="p-3 text-gray-500 hover:text-white transition-colors">
              <span className="material-symbols-outlined text-2xl">map</span>
            </button>
          </li>
          <li>
            <button onClick={() => router.push('/profile')} className="p-3 text-purple-400 transition-colors">
              <span className="material-symbols-outlined text-2xl fill-1">person</span>
            </button>
          </li>
        </ul>
      </nav>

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
      `}</style>
    </div>
  );
};

export default ProfilePage;
