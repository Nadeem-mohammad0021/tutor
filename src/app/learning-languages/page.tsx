'use client';

import { useRouter } from 'next/navigation';
import { useAppContext } from '@/context/AppContext';
import { useState } from 'react';

const LearningLanguagesList = () => {
  const router = useRouter();
  const { state } = useAppContext();

  // Define type for Language
  interface Language {
    id: string;
    name: string;
    nativeInitial: string;
    code: string;
    flag: string; // Keeping for backward compat if needed, but primarily using code/initial
    level: number;
    progress: number;
    status: string;
    color: string;
  }

  // Convert to state to allow adding new languages
  const [languages, setLanguages] = useState<Language[]>(() => {
    // Dynamic initialization based on user state
    const currentLangName = state.user?.targetLanguage || 'Spanish';

    // Helper to get lang props (copied from modal helper or shared constant ideally)
    const getLangProps = (name: string) => {
      const langMap: any = {
        'Spanish': { id: 'es', nativeInitial: 'Ñ', code: 'es', flag: '🇪🇸', color: 'from-pink-500 to-rose-500' },
        'English (US)': { id: 'english-us', nativeInitial: 'Aa', code: 'us', flag: '🇺🇸', color: 'from-blue-500 to-red-500' },
        'French': { id: 'fr', nativeInitial: 'Ç', code: 'fr', flag: '🇫🇷', color: 'from-blue-500 to-indigo-500' },
        'German': { id: 'de', nativeInitial: 'Ä', code: 'de', flag: '🇩🇪', color: 'from-black to-yellow-500' },
        'Italian': { id: 'it', nativeInitial: 'It', code: 'it', flag: '🇮🇹', color: 'from-green-500 to-red-500' },
        'Japanese': { id: 'jp', nativeInitial: 'あ', code: 'jp', flag: '🇯🇵', color: 'from-red-500 to-white' },
        'Chinese': { id: 'cn', nativeInitial: '文', code: 'cn', flag: '🇨🇳', color: 'from-red-600 to-yellow-400' },
        // Fallbacks
        'default': { id: 'unknown', nativeInitial: '?', code: 'us', flag: '🏳️', color: 'from-gray-500 to-gray-700' }
      };
      // Fuzzy match
      const key = Object.keys(langMap).find(k => name.includes(k)) || 'default';
      return langMap[key] || langMap['default'];
    };

    const props = getLangProps(currentLangName);

    return [
      {
        id: props.id,
        name: currentLangName,
        nativeInitial: props.nativeInitial,
        code: props.code,
        flag: props.flag,
        level: state.user?.level || 1,
        progress: state.user?.xp ? Math.min(100, (state.user.xp / 1000) * 100) : 10,
        status: 'Active',
        color: props.color
      }
    ];
  });


  const [showLanguageModal, setShowLanguageModal] = useState(false);

  // Use explicit type instead of any
  const handleAddLanguage = (lang: Partial<Language>) => {
    const newLang: Language = {
      id: lang.id!,
      name: lang.name!,
      nativeInitial: lang.nativeInitial!,
      code: lang.code!,
      flag: lang.flag!,
      level: 0,
      progress: 0,
      status: 'New',
      color: lang.color || 'from-gray-500 to-gray-700'
    };

    setLanguages([...languages, newLang]);
    setShowLanguageModal(false);
  };

  return (
    <div className="flex min-h-screen w-full flex-col bg-[#0f0c15] text-white overflow-hidden relative">
      {/* Ambient Background */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden">
        <div className="absolute top-[-20%] right-[-10%] w-[600px] h-[600px] bg-purple-900/20 blur-[120px] rounded-full"></div>
        <div className="absolute bottom-[-20%] left-[-10%] w-[500px] h-[500px] bg-blue-900/20 blur-[120px] rounded-full"></div>
      </div>

      {/* Header */}
      <header className="flex items-center gap-4 p-6 pt-8 z-20 sticky top-0 bg-[#0f0c15]/80 backdrop-blur-xl border-b border-white/5">
        <button
          onClick={() => router.back()}
          className="h-10 w-10 rounded-xl bg-white/5 border border-white/10 flex items-center justify-center hover:bg-white/10 transition-colors"
        >
          <span className="material-symbols-outlined text-gray-300">arrow_back</span>
        </button>
        <div>
          <h1 className="text-2xl font-bold tracking-tight bg-clip-text text-transparent bg-gradient-to-r from-white to-gray-400">My Languages</h1>
          <p className="text-sm text-gray-500 font-medium">Manage your learning journey</p>
        </div>
      </header>

      {/* Language List */}
      <main className="flex-1 px-6 py-8 z-10">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {languages.map((lang: any) => (
            <button
              key={lang.id}
              onClick={() => router.push(`/language-levels?lang=${lang.id}`)}
              className="group relative overflow-hidden rounded-[2rem] p-1 transition-all duration-300 hover:scale-[1.02] active:scale-[0.98]"
            >
              {/* Gradient Border Effect */}
              <div className={`absolute inset-0 bg-gradient-to-br ${lang.color} opacity-20 group-hover:opacity-100 transition-opacity duration-500`}></div>
              <div className="absolute inset-[1px] bg-[#15121c] rounded-[1.9rem] z-10"></div>

              <div className="relative z-20 p-6 flex flex-col h-full gap-6">
                <div className="flex justify-between items-start">

                  {/* NEW AVATAR STYLE */}
                  <div className="relative size-16 flex-shrink-0 group-hover:scale-110 transition-transform duration-500">
                    <div className="size-16 rounded-2xl bg-white/5 border border-white/10 flex items-center justify-center text-3xl font-bold text-white shadow-lg">
                      {lang.nativeInitial}
                    </div>
                    <div className="absolute -bottom-2 -right-2 size-8 rounded-full border-2 border-[#15121c] overflow-hidden shadow-lg bg-black">
                      <img src={`https://flagcdn.com/w40/${lang.code}.png`} alt={lang.name} className="w-full h-full object-cover" />
                    </div>
                  </div>

                  <div className={`
                            px-3 py-1 rounded-full text-[10px] font-bold uppercase tracking-wider border border-white/10
                            ${lang.status === 'Active' ? 'bg-green-500/10 text-green-400' : 'bg-white/5 text-gray-400'}
                         `}>
                    {lang.status}
                  </div>
                </div>

                <div className="space-y-4">
                  <div>
                    <h3 className="text-xl font-bold text-white group-hover:text-transparent group-hover:bg-clip-text group-hover:bg-gradient-to-r group-hover:from-white group-hover:to-gray-300 transition-all">
                      {lang.name}
                    </h3>
                    <p className="text-sm text-gray-500">Current: Level {lang.level}</p>
                  </div>

                  {/* Progress Bar */}
                  <div className="space-y-2">
                    <div className="flex justify-between text-xs font-semibold text-gray-400">
                      <span>Progress</span>
                      <span>{lang.progress}%</span>
                    </div>
                    <div className="h-2 w-full bg-white/5 rounded-full overflow-hidden">
                      <div
                        className={`h-full rounded-full bg-gradient-to-r ${lang.color} transition-all duration-1000 ease-out group-hover:shadow-[0_0_15px_rgba(255,255,255,0.3)]`}
                        style={{ width: `${lang.progress}%` }}
                      ></div>
                    </div>
                  </div>
                </div>
              </div>
            </button>
          ))}

          {/* Add New Language Button */}
          <button
            onClick={() => setShowLanguageModal(true)}
            className="group relative rounded-[2rem] p-6 flex flex-col items-center justify-center gap-4 border-2 border-dashed border-white/10 hover:border-white/20 hover:bg-white/5 transition-all min-h-[240px]"
          >
            <div className="size-16 rounded-full bg-white/5 flex items-center justify-center group-hover:scale-110 transition-transform duration-300">
              <span className="material-symbols-outlined text-3xl text-gray-400 group-hover:text-white transition-colors">add</span>
            </div>
            <span className="font-bold text-gray-400 group-hover:text-white transition-colors">Add New Language</span>
          </button>
        </div>
      </main>

      {/* Language Selection Modal */}
      {showLanguageModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
          <div className="absolute inset-0 bg-black/80 backdrop-blur-sm" onClick={() => setShowLanguageModal(false)}></div>
          <div className="relative w-full max-w-lg bg-[#1a1625] rounded-[2rem] border border-white/10 overflow-hidden shadow-2xl animate-in fade-in zoom-in duration-200">
            <div className="p-6 border-b border-white/5 flex justify-between items-center">
              <h2 className="text-xl font-bold">Select a Language</h2>
              <button onClick={() => setShowLanguageModal(false)} className="size-8 rounded-full bg-white/5 flex items-center justify-center hover:bg-white/10">
                <span className="material-symbols-outlined text-sm">close</span>
              </button>
            </div>
            <div className="p-4 max-h-[60vh] overflow-y-auto">
              <div className="grid grid-cols-1 gap-2">
                {[
                  { id: 'english-us', name: 'English (US)', code: 'us', nativeInitial: 'Aa', flag: '🇺🇸', color: 'from-blue-500 to-red-500' },
                  { id: 'english-uk', name: 'English (UK)', code: 'gb', nativeInitial: 'Aa', flag: '🇬🇧', color: 'from-blue-600 to-red-600' },
                  { id: 'hindi', name: 'Hindi', code: 'in', nativeInitial: 'अ', flag: '🇮🇳', color: 'from-orange-500 to-green-500' },
                  { id: 'spanish-es', name: 'Spanish (Spain)', code: 'es', nativeInitial: 'Ñ', flag: '🇪🇸', color: 'from-red-500 to-yellow-500' },
                  { id: 'spanish-mx', name: 'Spanish (Mexico)', code: 'mx', nativeInitial: 'Ñ', flag: '🇲🇽', color: 'from-green-500 to-red-500' },
                  { id: 'french', name: 'French', code: 'fr', nativeInitial: 'Ç', flag: '🇫🇷', color: 'from-blue-500 to-red-500' },
                  { id: 'arabic', name: 'Arabic', code: 'sa', nativeInitial: 'ض', flag: '🇸🇦', color: 'from-green-600 to-green-400' },
                  { id: 'portuguese-br', name: 'Portuguese', code: 'br', nativeInitial: 'Ã', flag: '🇧🇷', color: 'from-green-500 to-yellow-400' },
                  { id: 'japanese', name: 'Japanese', code: 'jp', nativeInitial: 'あ', flag: '🇯🇵', color: 'from-red-500 to-white' },
                  { id: 'german', name: 'German', code: 'de', nativeInitial: 'Ä', flag: '🇩🇪', color: 'from-black to-yellow-500' },
                  { id: 'chinese', name: 'Chinese', code: 'cn', nativeInitial: '文', flag: '🇨🇳', color: 'from-red-600 to-yellow-400' },
                ].filter(l => !languages.some(existing => existing.id === l.id)).map(lang => (
                  <button
                    key={lang.id}
                    onClick={() => handleAddLanguage(lang)}
                    className="flex items-center gap-4 p-4 rounded-xl hover:bg-white/5 transition-colors group text-left"
                  >
                    {/* List Item Style */}
                    <div className="relative size-10 flex-shrink-0">
                      <div className="size-10 rounded-full bg-white/10 flex items-center justify-center text-white font-bold">
                        {lang.nativeInitial}
                      </div>
                      <div className="absolute -bottom-1 -right-1 size-4 rounded-full border border-[#1a1625] overflow-hidden">
                        <img src={`https://flagcdn.com/w40/${lang.code}.png`} alt={lang.name} className="w-full h-full object-cover" />
                      </div>
                    </div>

                    <span className="font-bold flex-1">{lang.name}</span>
                    <span className="material-symbols-outlined text-gray-500 group-hover:text-white">add_circle</span>
                  </button>
                ))}
                {/* Empty State */}
                {[
                  'english-us', 'english-uk', 'hindi', 'spanish-es', 'spanish-mx', 'french', 'arabic', 'portuguese-br', 'japanese', 'german', 'chinese'
                ].every(id => languages.some(existing => existing.id === id)) && (
                    <div className="py-8 text-center text-gray-500">
                      <p>You have added all available languages!</p>
                    </div>
                  )}
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default LearningLanguagesList;
