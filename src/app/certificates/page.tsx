'use client';

import { useRouter } from 'next/navigation';
import { useAppContext } from '@/context/AppContext';

const CertificatesScreen = () => {
  const router = useRouter();
  const { state } = useAppContext();
  const targetLang = state.user?.targetLanguage || 'Spanish';
  const userLevel = state.user?.level || 1;

  const certificates = [
    {
      id: 'beginner',
      title: `Beginner ${targetLang}`,
      description: `Completed basic ${targetLang} conversations`,
      date: userLevel >= 2 ? 'Dec 15, 2024' : 'In Progress',
      level: 'A1',
      color: 'from-green-400 to-emerald-600',
      icon: 'school',
      earned: userLevel >= 2
    },
    {
      id: 'intermediate',
      title: `Intermediate ${targetLang}`,
      description: 'Mastered everyday conversations',
      date: userLevel >= 5 ? 'Feb 28, 2025' : 'In Progress',
      level: 'A2',
      color: 'from-blue-400 to-indigo-600',
      icon: 'workspace_premium',
      earned: userLevel >= 5
    },
    {
      id: 'advanced',
      title: `Advanced ${targetLang}`,
      description: 'Fluent in complex discussions',
      date: userLevel >= 8 ? 'In Progress' : 'Locked',
      level: 'B1',
      color: 'from-purple-400 to-violet-600',
      icon: 'military_tech',
      earned: userLevel >= 8
    },
    {
      id: 'conversation',
      title: 'Conversation Master',
      description: '100 hours of speaking practice',
      date: 'In Progress',
      level: 'Special',
      color: 'from-orange-400 to-red-600',
      icon: 'record_voice_over',
      earned: (state.user?.speakingTime || 0) > 6000
    }
  ];

  return (
    <div className="relative flex min-h-screen w-full flex-col bg-[#0f0c15] text-white overflow-hidden">
      {/* Background Ambience */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden">
        <div className="absolute top-[10%] left-[20%] w-[500px] h-[500px] bg-yellow-500/5 blur-[120px] rounded-full"></div>
        <div className="absolute bottom-[10%] right-[20%] w-[500px] h-[500px] bg-indigo-500/5 blur-[120px] rounded-full"></div>
      </div>

      {/* Header */}
      <header className="flex items-center gap-4 p-6 pt-8 z-20 relative">
        <button
          onClick={() => router.back()}
          className="h-10 w-10 rounded-xl bg-white/5 border border-white/10 flex items-center justify-center hover:bg-white/10 transition-colors"
        >
          <span className="material-symbols-outlined text-gray-300">arrow_back</span>
        </button>
        <div>
          <h1 className="text-2xl font-bold tracking-tight bg-clip-text text-transparent bg-gradient-to-r from-white to-gray-400">Certificates</h1>
          <p className="text-sm text-gray-500 font-medium">Your Hall of Fame</p>
        </div>
      </header>

      {/* Main Content */}
      <main className="flex-1 px-6 pb-24 z-10 max-w-5xl mx-auto w-full">
        {/* Stats Overview */}
        <section className="mb-8">
          <div className="grid grid-cols-2 gap-4">
            <div className="bg-[#1a1625]/50 backdrop-blur-md border border-white/5 p-6 rounded-3xl flex flex-col items-center justify-center gap-2">
              <div className="size-12 rounded-full bg-yellow-400/10 flex items-center justify-center mb-2">
                <span className="material-symbols-outlined text-yellow-400 text-2xl">emoji_events</span>
              </div>
              <div className="text-3xl font-black text-white">{certificates.filter(c => c.earned).length}</div>
              <div className="text-xs font-bold text-gray-500 uppercase tracking-widest">Earned</div>
            </div>
            <div className="bg-[#1a1625]/50 backdrop-blur-md border border-white/5 p-6 rounded-3xl flex flex-col items-center justify-center gap-2">
              <div className="size-12 rounded-full bg-blue-400/10 flex items-center justify-center mb-2">
                <span className="material-symbols-outlined text-blue-400 text-2xl">timelapse</span>
              </div>
              <div className="text-3xl font-black text-white">{certificates.filter(c => !c.earned).length}</div>
              <div className="text-xs font-bold text-gray-500 uppercase tracking-widest">In Progress</div>
            </div>
          </div>
        </section>

        {/* Certificates List */}
        <section className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {certificates.map((cert) => (
            <div
              key={cert.id}
              className={`
                relative group overflow-hidden rounded-[2rem] p-1 transition-all duration-300
                ${cert.earned ? 'hover:scale-[1.02]' : 'opacity-80 grayscale-[0.5] hover:opacity-100 hover:grayscale-0'}
              `}
            >
              {/* Border Gradient */}
              <div className={`absolute inset-0 bg-gradient-to-br ${cert.color} opacity-20 group-hover:opacity-100 transition-opacity duration-500`}></div>
              <div className="absolute inset-[1px] bg-[#13111a] rounded-[1.9rem] z-10"></div>

              <div className="relative z-20 p-6 flex flex-col h-full">

                {/* Top Row */}
                <div className="flex justify-between items-start mb-6">
                  <div className={`
                        size-14 rounded-2xl flex items-center justify-center shadow-lg
                        bg-gradient-to-br ${cert.color}
                    `}>
                    <span className="material-symbols-outlined text-white text-3xl">{cert.icon}</span>
                  </div>

                  {cert.earned ? (
                    <div className="bg-green-500/20 border border-green-500/30 px-3 py-1 rounded-full flex items-center gap-1">
                      <span className="material-symbols-outlined text-green-400 text-sm">check_circle</span>
                      <span className="text-xs font-bold text-green-400 uppercase">Earned</span>
                    </div>
                  ) : (
                    <div className="bg-white/5 border border-white/10 px-3 py-1 rounded-full flex items-center gap-1">
                      <span className="material-symbols-outlined text-gray-400 text-sm">timelapse</span>
                      <span className="text-xs font-bold text-gray-400 uppercase">In Progress</span>
                    </div>
                  )}
                </div>

                {/* Content */}
                <div className="flex-1 space-y-2 mb-6">
                  <h3 className="text-xl font-bold text-white group-hover:text-transparent group-hover:bg-clip-text group-hover:bg-gradient-to-r group-hover:from-white group-hover:to-gray-300 transition-all">
                    {cert.title}
                  </h3>
                  <p className="text-sm text-gray-400 leading-relaxed">
                    {cert.description}
                  </p>
                </div>

                {/* Footer */}
                <div className="flex items-center justify-between pt-4 border-t border-white/5">
                  <div className="flex items-center gap-2">
                    <span className="text-xs font-bold text-gray-500 uppercase tracking-wider">Level</span>
                    <span className={`text-xs font-bold px-2 py-0.5 rounded bg-white/10`}>{cert.level}</span>
                  </div>
                  {cert.earned ? (
                    <div className="text-xs text-gray-400 bg-white/5 px-3 py-1 rounded-full">
                      Issued: {cert.date}
                    </div>
                  ) : (
                    <div className="text-xs text-gray-500 italic">
                      Get back to practice!
                    </div>
                  )}
                </div>

                {/* Shine Effect */}
                <div className="absolute top-0 -left-[100%] w-[50%] h-full bg-gradient-to-r from-transparent via-white/10 to-transparent skew-x-[-20deg] group-hover:animate-shine pointer-events-none"></div>
              </div>
            </div>
          ))}
        </section>

        {/* Call to Action */}
        <section className="mt-12">
          <button
            onClick={() => router.push('/speak')}
            className="w-full relative group overflow-hidden rounded-2xl bg-[#1a1625] border border-white/10 p-8 hover:border-purple-500/50 transition-all"
          >
            <div className="absolute inset-0 bg-gradient-to-r from-purple-500/10 to-blue-500/10 opacity-0 group-hover:opacity-100 transition-opacity"></div>
            <div className="relative z-10 flex flex-col items-center text-center gap-4">
              <div className="size-16 rounded-full bg-gradient-to-br from-purple-500 to-indigo-600 flex items-center justify-center shadow-lg group-hover:scale-110 transition-transform">
                <span className="material-symbols-outlined text-white text-3xl">play_arrow</span>
              </div>
              <div>
                <h3 className="text-xl font-bold text-white">Unlock Your Next Badge</h3>
                <p className="text-gray-400 text-sm">Complete 3 more lessons to earn "Intermediate Spanish"</p>
              </div>
            </div>
          </button>
        </section>
      </main>
    </div>
  );
};

export default CertificatesScreen;
