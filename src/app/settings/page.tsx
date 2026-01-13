'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { useAppContext } from '@/context/AppContext';

const LANGUAGES = [
  { id: 'english-us', name: 'English (US)', native: 'American English', code: 'us', nativeInitial: 'Aa', locale: 'en-US' },
  { id: 'english-uk', name: 'English (UK)', native: 'British English', code: 'gb', nativeInitial: 'Aa', locale: 'en-GB' },
  { id: 'hindi', name: 'Hindi', native: 'हिन्दी', code: 'in', nativeInitial: 'अ', locale: 'hi-IN' },
  { id: 'telugu', name: 'Telugu', native: 'తెలుగు', code: 'in', nativeInitial: 'అ', locale: 'te-IN' },
  { id: 'tamil', name: 'Tamil', native: 'தமிழ்', code: 'in', nativeInitial: 'அ', locale: 'ta-IN' },
  { id: 'kannada', name: 'Kannada', native: 'ಕನ್ನಡ', code: 'in', nativeInitial: 'ಅ', locale: 'kn-IN' },
  { id: 'malayalam', name: 'Malayalam', native: 'മലയാളം', code: 'in', nativeInitial: 'അ', locale: 'ml-IN' },
  { id: 'marathi', name: 'Marathi', native: 'मराठी', code: 'in', nativeInitial: 'म', locale: 'mr-IN' },
  { id: 'bengali', name: 'Bengali', native: 'বাংলা', code: 'in', nativeInitial: 'অ', locale: 'bn-IN' },
  { id: 'gujarati', name: 'Gujarati', native: 'ગુજરાતી', code: 'in', nativeInitial: 'અ', locale: 'gu-IN' },
  { id: 'punjabi', name: 'Punjabi', native: 'ਪੰਜਾਬੀ', code: 'in', nativeInitial: 'ਪ', locale: 'pa-IN' },
  { id: 'spanish-es', name: 'Spanish (Spain)', native: 'Español de España', code: 'es', nativeInitial: 'Ñ', locale: 'es-ES' },
  { id: 'spanish-mx', name: 'Spanish (Mexico)', native: 'Español de México', code: 'mx', nativeInitial: 'Ñ', locale: 'es-MX' },
  { id: 'french', name: 'French', native: 'Français', code: 'fr', nativeInitial: 'Ç', locale: 'fr-FR' },
  { id: 'german', name: 'German', native: 'Deutsch', code: 'de', nativeInitial: 'Ä', locale: 'de-DE' },
  { id: 'italian', name: 'Italian', native: 'Italiano', code: 'it', nativeInitial: 'It', locale: 'it-IT' },
  { id: 'japanese', name: 'Japanese', native: '日本語', code: 'jp', nativeInitial: 'あ', locale: 'ja-JP' },
  { id: 'chinese', name: 'Chinese', native: '中文', code: 'cn', nativeInitial: '文', locale: 'zh-CN' },
  { id: 'portuguese-br', name: 'Portuguese (Brazil)', native: 'Português do Brasil', code: 'br', nativeInitial: 'Ã', locale: 'pt-BR' },
  { id: 'russian', name: 'Russian', native: 'Русский', code: 'ru', nativeInitial: 'Я', locale: 'ru-RU' },
  { id: 'arabic', name: 'Arabic', native: 'العربية', code: 'sa', nativeInitial: 'ض', locale: 'ar-SA' },
];

const SettingsPage = () => {
  const router = useRouter();
  const { state, dispatch } = useAppContext();

  // Initialize from user state
  const [speakingSpeed, setSpeakingSpeed] = useState<'slow' | 'normal' | 'fast'>(state.user?.speakingSpeed || 'normal');
  const [textSize, setTextSize] = useState(state.user?.textSize || 'default');
  const [hapticFeedback, setHapticFeedback] = useState(state.user?.hapticFeedback ?? true);
  const [notifications, setNotifications] = useState(state.user?.notifications ?? true);

  // Modals
  const [showLanguageModal, setShowLanguageModal] = useState(false);
  const [showCompanionModal, setShowCompanionModal] = useState(false);

  // Helper to find lang object safely
  const currentLang = LANGUAGES.find(l => l.name === state.nativeLanguage) || LANGUAGES[0];

  // Persistence Helper
  const persistSettings = (updates: any) => {
    if (!state.user) return;
    const { syncUserProfile } = require('@/lib/user');
    const updatedUser = { ...state.user, ...updates };

    // Optimistic Update
    dispatch({ type: 'SET_USER', payload: updatedUser });

    // Sync to DB
    syncUserProfile(updatedUser).catch((err: any) => {
      console.error('Failed to sync settings:', err);
      // Optional: Revert on failure
    });
  };

  const handleLanguageSelect = (langName: string) => {
    dispatch({ type: 'UPDATE_NATIVE_LANGUAGE', payload: langName });
    persistSettings({ nativeLanguage: langName });
    setShowLanguageModal(false);
  };

  const handleSpeedChange = (speed: 'slow' | 'normal' | 'fast') => {
    setSpeakingSpeed(speed);
    dispatch({ type: 'UPDATE_SPEAKING_SPEED', payload: speed });
    persistSettings({ speakingSpeed: speed });
  };

  const handleHapticToggle = () => {
    const newValue = !hapticFeedback;
    setHapticFeedback(newValue);
    dispatch({ type: 'TOGGLE_HAPTIC_FEEDBACK' });
    persistSettings({ hapticFeedback: newValue });
  };

  const handleNotificationToggle = () => {
    const newValue = !notifications;
    setNotifications(newValue);
    dispatch({ type: 'TOGGLE_NOTIFICATIONS' });
    persistSettings({ notifications: newValue });
  };

  const handleCompanionSelect = (name: string) => {
    persistSettings({ aiCompanion: name });
    setShowCompanionModal(false);
  };

  return (
    <div className="min-h-screen w-full bg-[#0f0c15] text-white selection:bg-purple-500/30">
      {/* 🌌 Background Ambience */}
      <div className="fixed inset-0 pointer-events-none">
        <div className="absolute top-[-20%] left-1/4 w-[800px] h-[800px] bg-purple-900/10 blur-[150px] rounded-full"></div>
      </div>

      <div className="relative z-10 max-w-4xl mx-auto p-4 lg:p-12 pb-24">

        {/* Header */}
        <div className="flex items-center gap-4 mb-8">
          <button onClick={() => router.back()} className="p-3 rounded-full bg-white/5 hover:bg-white/10 transition-colors border border-white/5">
            <span className="material-symbols-outlined text-gray-300">arrow_back</span>
          </button>
          <h1 className="text-3xl font-bold">Settings</h1>
        </div>

        <div className="grid grid-cols-1 gap-8">

          {/* 🧠 Section: Learning Environment */}
          <section className="space-y-4">
            <h2 className="text-sm font-bold text-gray-400 uppercase tracking-widest px-2">Learning Environment</h2>
            <div className="bg-white/5 border border-white/5 backdrop-blur-xl rounded-[2rem] overflow-hidden">

              {/* Native Language (My Language) */}
              <div
                className="p-6 flex items-center justify-between border-b border-white/5 hover:bg-white/5 transition-colors cursor-pointer group relative"
                onClick={() => setShowLanguageModal(true)}
              >
                <div className="flex items-center gap-4">
                  {/* Language Avatar Badge */}
                  <div className="relative size-12 flex-shrink-0">
                    <div className="size-12 rounded-full bg-blue-500/20 flex items-center justify-center border border-blue-500/30 text-blue-300 font-bold text-lg">
                      {currentLang.nativeInitial}
                    </div>
                    {/* Small Flag Badge */}
                    <div className="absolute -bottom-1 -right-1 size-5 rounded-full border border-[#0f0c15] overflow-hidden">
                      <img
                        src={`https://flagcdn.com/w40/${currentLang.code}.png`}
                        alt={currentLang.name}
                        className="w-full h-full object-cover"
                      />
                    </div>
                  </div>

                  <div>
                    <h3 className="font-bold text-lg group-hover:text-blue-300 transition-colors">My Language</h3>
                    <p className="text-sm text-gray-400">
                      {state.nativeLanguage || 'English (US)'}
                    </p>
                  </div>
                </div>
                <span className="material-symbols-outlined text-gray-500 group-hover:translate-x-1 transition-transform">chevron_right</span>
              </div>

              {/* AI Companion */}
              <div
                className="p-6 flex items-center justify-between hover:bg-white/5 transition-colors cursor-pointer group"
                onClick={() => setShowCompanionModal(true)}
              >
                <div className="flex items-center gap-4">
                  <div className="relative size-12 rounded-2xl overflow-hidden border border-white/10">
                    <img src={`/avatars/${state.user?.aiCompanion?.toLowerCase() || 'maya'}.png`} alt="AI" className="w-full h-full object-cover" onError={(e) => (e.target as HTMLImageElement).src = '/avatars/maya.png'} />
                    <div className="absolute top-0 right-0 size-3 bg-green-500 rounded-bl-lg"></div>
                  </div>
                  <div>
                    <h3 className="font-bold text-lg group-hover:text-purple-300 transition-colors">AI Companion</h3>
                    <div className="flex items-center gap-2 text-sm text-gray-400">
                      <span className="text-purple-400 font-bold">{state.user?.aiCompanion || 'Maya'}</span>
                      <span>•</span>
                      <span>Patient & Friendly</span>
                    </div>
                  </div>
                </div>
                <span className="material-symbols-outlined text-gray-500 group-hover:translate-x-1 transition-transform">chevron_right</span>
              </div>
            </div>
          </section>

          {/* 🎛️ Section: Speaking & Audio */}
          <section className="space-y-4">
            <h2 className="text-sm font-bold text-gray-400 uppercase tracking-widest px-2">Voice & Audio</h2>
            <div className="bg-white/5 border border-white/5 backdrop-blur-xl rounded-[2rem] overflow-hidden p-6 space-y-6">

              {/* Speed Control */}
              <div>
                <div className="flex items-center gap-3 mb-4">
                  <span className="material-symbols-outlined text-orange-400">speed</span>
                  <span className="font-bold">Speaking Speed</span>
                </div>
                <div className="grid grid-cols-3 gap-2 bg-[#0f0c15] p-1.5 rounded-xl border border-white/5">
                  {['slow', 'normal', 'fast'].map((speed) => (
                    <button
                      key={speed}
                      onClick={() => handleSpeedChange(speed as any)}
                      className={`py-2 rounded-lg text-sm font-bold capitalize transition-all ${speakingSpeed === speed ? 'bg-white/10 text-white shadow-sm' : 'text-gray-500 hover:text-gray-300'}`}
                    >
                      {speed}
                    </button>
                  ))}
                </div>
              </div>

              {/* Haptics Toggle */}
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <span className="material-symbols-outlined text-pink-400">vibration</span>
                  <div>
                    <h3 className="font-bold">Haptic Feedback</h3>
                    <p className="text-xs text-gray-500">Vibrate on success/error</p>
                  </div>
                </div>
                <button onClick={handleHapticToggle} className={`w-12 h-7 rounded-full transition-colors relative ${hapticFeedback ? 'bg-green-500' : 'bg-gray-700'}`}>
                  <div className={`absolute top-1 left-1 size-5 bg-white rounded-full transition-transform ${hapticFeedback ? 'translate-x-5' : 'translate-x-0'}`}></div>
                </button>
              </div>
            </div>
          </section>

          {/* ⚙️ Section: Account */}
          <section className="space-y-4">
            <h2 className="text-sm font-bold text-gray-400 uppercase tracking-widest px-2">Account</h2>
            <div className="bg-white/5 border border-white/5 backdrop-blur-xl rounded-[2rem] overflow-hidden divide-y divide-white/5">
              <button
                onClick={handleNotificationToggle}
                className="w-full p-6 flex items-center justify-between hover:bg-white/5 transition-colors text-left group"
              >
                <span className="font-bold group-hover:text-white transition-colors">Notifications</span>
                <div className={`w-10 h-6 rounded-full transition-colors relative ${notifications ? 'bg-purple-500' : 'bg-gray-700'}`}>
                  <div className={`absolute top-1 left-1 size-4 bg-white rounded-full transition-transform ${notifications ? 'translate-x-4' : 'translate-x-0'}`}></div>
                </div>
              </button>
              <button
                onClick={() => router.push('/privacy')}
                className="w-full p-6 flex items-center justify-between hover:bg-white/5 transition-colors text-left group"
              >
                <span className="font-bold group-hover:text-white transition-colors">Privacy & Data</span>
                <span className="material-symbols-outlined text-gray-500">chevron_right</span>
              </button>
              <button
                onClick={async () => {
                  const { supabase } = require('@/lib/supabase');
                  await supabase.auth.signOut();
                  dispatch({ type: 'RESET_APP' });
                  router.replace('/login');
                }}
                className="w-full p-6 flex items-center justify-between hover:bg-red-500/10 transition-colors text-left group"
              >
                <span className="font-bold text-red-400">Log Out</span>
                <span className="material-symbols-outlined text-red-400 opacity-50 group-hover:opacity-100">logout</span>
              </button>
            </div>
          </section>

          <div className="text-center pt-8">
            <p className="text-xs text-gray-600 font-mono">Stitch App v2.4.0 (Beta)</p>
          </div>

        </div>
      </div>

      {/* Language Selection Modal */}
      {showLanguageModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm animate-in fade-in duration-200">
          <div className="bg-[#1a1625] w-full max-w-lg rounded-[2rem] border border-white/10 shadow-2xl overflow-hidden flex flex-col max-h-[80vh]">
            <div className="p-6 border-b border-white/5 flex items-center justify-between">
              <h2 className="text-xl font-bold">Select Your Language</h2>
              <button onClick={() => setShowLanguageModal(false)} className="p-2 rounded-full hover:bg-white/10 transition-colors">
                <span className="material-symbols-outlined">close</span>
              </button>
            </div>

            <div className="overflow-y-auto p-4 space-y-2">
              {LANGUAGES.map((lang) => (
                <button
                  key={lang.name}
                  onClick={() => handleLanguageSelect(lang.name)}
                  className={`w-full p-3 rounded-2xl flex items-center justify-between transition-all ${state.nativeLanguage === lang.name
                    ? 'bg-blue-500/20 border border-blue-500/50'
                    : 'bg-white/5 border border-transparent hover:bg-white/10'
                    }`}
                >
                  <div className="flex items-center gap-4">
                    {/* Consistent Icon Style */}
                    <div className="relative size-10 flex-shrink-0">
                      <div className="size-10 rounded-full bg-white/10 flex items-center justify-center text-white font-bold">
                        {lang.nativeInitial}
                      </div>
                      <div className="absolute -bottom-1 -right-1 size-4 rounded-full border border-[#1a1625] overflow-hidden">
                        <img src={`https://flagcdn.com/w40/${lang.code}.png`} alt={lang.name} className="w-full h-full object-cover" />
                      </div>
                    </div>

                    <span className={`font-medium ${state.nativeLanguage === lang.name ? 'text-blue-300' : 'text-gray-200'}`}>
                      {lang.name}
                    </span>
                  </div>
                  {state.nativeLanguage === lang.name && (
                    <span className="material-symbols-outlined text-blue-400">check_circle</span>
                  )}
                </button>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* AI Companion Modal */}
      {showCompanionModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm animate-in fade-in duration-200">
          <div className="bg-[#1a1625] w-full max-w-md rounded-[2rem] border border-white/10 shadow-2xl overflow-hidden">
            <div className="p-6 border-b border-white/5 flex items-center justify-between">
              <h2 className="text-xl font-bold">Select Voice Companion</h2>
              <button onClick={() => setShowCompanionModal(false)} className="p-2 rounded-full hover:bg-white/10 transition-colors">
                <span className="material-symbols-outlined">close</span>
              </button>
            </div>

            <div className="p-4 space-y-3">
              {[
                { name: 'Maya', desc: 'Patient & Friendly', color: 'bg-gradient-to-br from-pink-500 to-rose-500' },
                { name: 'Leo', desc: 'Calm & Structured', color: 'bg-gradient-to-br from-blue-500 to-cyan-500' },
                { name: 'Sam', desc: 'Casual & Fun', color: 'bg-gradient-to-br from-amber-500 to-orange-500' },
                { name: 'Sophie', desc: 'Sweet & Playful', color: 'bg-gradient-to-br from-purple-400 to-pink-400' }
              ].map((companion) => (
                <button
                  key={companion.name}
                  onClick={() => handleCompanionSelect(companion.name)}
                  className={`w-full p-4 rounded-2xl border transition-all flex items-center gap-4 ${state.user?.aiCompanion === companion.name ? 'bg-white/10 border-purple-500' : 'bg-white/5 border-transparent hover:bg-white/10'}`}
                >
                  <div className={`size-12 rounded-xl ${companion.color} flex items-center justify-center overflow-hidden border border-white/10`}>
                    <img src={`/avatars/${companion.name.toLowerCase()}.png`} alt={companion.name} className="w-full h-full object-cover" onError={(e) => (e.target as HTMLImageElement).src = '/avatars/maya.png'} />
                  </div>
                  <div className="text-left">
                    <h3 className="font-bold text-lg">{companion.name}</h3>
                    <p className="text-xs text-gray-400">{companion.desc}</p>
                  </div>
                  {state.user?.aiCompanion === companion.name && (
                    <span className="material-symbols-outlined text-purple-400 ml-auto">check_circle</span>
                  )}
                </button>
              ))}
            </div>
          </div>
        </div>
      )}
    </div>
  );
};


export default SettingsPage;