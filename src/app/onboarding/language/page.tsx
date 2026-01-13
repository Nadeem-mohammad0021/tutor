'use client';

import { useState, useRef } from 'react';
import { useRouter } from 'next/navigation';
import { useAppContext } from '@/context/AppContext';

const languages = [
  { id: 'english-us', name: 'English (US)', native: 'American English', code: 'us', nativeInitial: 'Aa', locale: 'en-US', popular: true, sample: 'Hi there! I\'ll be your guide. Are you ready to start your English adventure?' },
  { id: 'english-uk', name: 'English (UK)', native: 'British English', code: 'gb', nativeInitial: 'Aa', locale: 'en-GB', popular: true, sample: 'Hello! I\'m delighted to assist you. Shall we begin our first lesson together?' },
  { id: 'hindi', name: 'Hindi', native: 'हिन्दी', code: 'in', nativeInitial: 'अ', locale: 'hi-IN', popular: true, sample: 'नमस्ते! मैं आपकी मदद के लिए यहाँ हूँ। क्या आप हिंदी सीखने के लिए तैयार हैं?' },
  { id: 'telugu', name: 'Telugu', native: 'తెలుగు', code: 'in', nativeInitial: 'అ', locale: 'te-IN', popular: true, sample: 'నమస్కారం! భాష నేర్చుకోవడంలో మీకు సహాయం చేయడానికి నేను ఇక్కడ ఉన్నాను.' },
  { id: 'tamil', name: 'Tamil', native: 'தமிழ்', code: 'in', nativeInitial: 'அ', locale: 'ta-IN', popular: true, sample: 'வணக்கம்! தமிழ் மொழியை கற்க நான் మీకు உதவுவேன்.' },
  { id: 'kannada', name: 'Kannada', native: 'ಕನ್ನಡ', code: 'in', nativeInitial: 'ಅ', locale: 'kn-IN', popular: true, sample: 'ನಮಸ್ಕಾರ! ಕನ್ನಡ ಕಲಿಯಲು ನಿಮಗೆ ಸಹಾಯ ಮಾಡಲು ನಾನು ಇಲ್ಲಿದ್ದೇನೆ.' },
  { id: 'malayalam', name: 'Malayalam', native: 'മലയാളം', code: 'in', nativeInitial: 'അ', locale: 'ml-IN', popular: true, sample: 'നമസ്കാരം! മലയാളം പഠിക്കാൻ നിങ്ങളെ സഹായിക്കാൻ ഞാൻ ഇവിടെയുണ്ട്.' },
  { id: 'marathi', name: 'Marathi', native: 'मराठी', code: 'in', nativeInitial: 'म', locale: 'mr-IN', popular: true, sample: 'नमस्ते! मी तुम्हाला मराठी शिकण्यास मदत करीन.' },
  { id: 'bengali', name: 'Bengali', native: 'বাংলা', code: 'in', nativeInitial: 'অ', locale: 'bn-IN', popular: true, sample: 'নমস্কার! আমি আপনাকে বাংলা শিখতে সাহায্য করব।' },
  { id: 'gujarati', name: 'Gujarati', native: 'ગુજરાતી', code: 'in', nativeInitial: 'અ', locale: 'gu-IN', popular: true, sample: 'નમસ્તે! હું તમને ગુજરાતી શીખવવામાં મદદ કરીશ.' },
  { id: 'punjabi', name: 'Punjabi', native: 'ਪੰਜਾਬੀ', code: 'in', nativeInitial: 'ਪ', locale: 'pa-IN', popular: true, sample: 'ਸਤਿ ਸ਼੍ਰੀ ਅਕਾਲ! ਮੈਂ ਪੰਜਾਬੀ ਸਿੱਖਣ ਵਿੱਚ ਤੁਹਾਡੀ ਮਦਦ ਕਰਾਂਗਾ।' },
  { id: 'spanish-es', name: 'Spanish (Spain)', native: 'Español de España', code: 'es', nativeInitial: 'Ñ', locale: 'es-ES', popular: true, sample: '¡Hola! Qué alegría saludarte. ¿Te apetece empezar a practicar español conmigo?' },
  { id: 'spanish-mx', name: 'Spanish (Mexico)', native: 'Español de México', code: 'mx', nativeInitial: 'Ñ', locale: 'es-MX', popular: true, sample: '¡Qué onda! Soy tu tutor. ¡Vamos a echarle ganas para que aprendas español súper rápido!' },
  { id: 'french', name: 'French', native: 'Français', code: 'fr', nativeInitial: 'Ç', locale: 'fr-FR', popular: true, sample: 'Bonjour ! Enchanté de vous voir. Êtes-vous prêt pour une belle leçon de français ?' },
  { id: 'german', name: 'German', native: 'Deutsch', code: 'de', nativeInitial: 'Ä', locale: 'de-DE', popular: true, sample: 'Hallo! Ich freue mich, dich zu begleiten. Lass uns gleich mit dem Deutschlernen anfangen!' },
  { id: 'italian', name: 'Italian', native: 'Italiano', code: 'it', nativeInitial: 'It', locale: 'it-IT', popular: true, sample: 'Ciao! Sono qui per aiutarti a imparare l\'italiano.' },
  { id: 'japanese', name: 'Japanese', native: '日本語', code: 'jp', nativeInitial: 'あ', locale: 'ja-JP', popular: true, sample: 'こんにちは！一緒に楽しく日本語を学びましょう。準備はいいですか？' },
  { id: 'chinese', name: 'Chinese', native: '中文', code: 'cn', nativeInitial: '文', locale: 'zh-CN', popular: true, sample: '你好！很高兴能教你中文。我们现在就开始这趟学习之旅吧！' },
  { id: 'portuguese-br', name: 'Portuguese (Brazil)', native: 'Português do Brasil', code: 'br', nativeInitial: 'Ã', locale: 'pt-BR', popular: true, sample: 'Oi! Tudo bem? Fico muito feliz em te ajudar a dominar o português!' },
  { id: 'russian', name: 'Russian', native: 'Русский', code: 'ru', nativeInitial: 'Я', locale: 'ru-RU', popular: true, sample: 'Привет! Я здесь, чтобы помочь тебе выучить русский язык.' },
  { id: 'arabic', name: 'Arabic', native: 'العربية', code: 'sa', nativeInitial: 'ض', locale: 'ar-SA', popular: true, sample: 'أهلاً بك! أنا هنا لمساعدتك. هل أنت جاهز لرحلتنا في تعلم اللغة العربية؟' },
];

const LanguageSelectionScreen = () => {
  const router = useRouter();
  const { state, dispatch } = useAppContext();
  const [selected, setSelected] = useState<string>('english-us');
  const [playing, setPlaying] = useState<string | null>(null);
  const scrollRef = useRef<HTMLDivElement>(null);

  const scroll = (direction: 'left' | 'right') => {
    if (scrollRef.current) {
      const { scrollLeft } = scrollRef.current;
      const scrollTo = direction === 'left' ? scrollLeft - 300 : scrollLeft + 300;
      scrollRef.current.scrollTo({ left: scrollTo, behavior: 'smooth' });
    }
  };

  const handlePlaySample = (langId: string) => {
    const lang = languages.find(l => l.id === langId);
    if (!lang) return;

    // Reset current playback
    window.speechSynthesis.cancel();
    setPlaying(null);

    // Give browser a moment to cancel
    setTimeout(() => {
      let voices = window.speechSynthesis.getVoices();

      // Retry getting voices if empty (sometimes needed for Chrome first load)
      if (voices.length === 0) {
        window.speechSynthesis.onvoiceschanged = () => {
          voices = window.speechSynthesis.getVoices();
        };
      }

      const utterance = new SpeechSynthesisUtterance(lang.sample);
      const targetLocale = lang.locale.toLowerCase().replace('_', '-');

      // 🎯 Robust Voice Matching
      // 1. Precise match (normalized)
      // 2. Loose match (start string same, e.g. 'en-US' matches 'en')
      // 3. Google/Microsoft preferred match for that language (heuristics)
      const voice = voices.find(v => {
        const vLang = v.lang.toLowerCase().replace('_', '-');
        return vLang === targetLocale;
      }) || voices.find(v => {
        const vLang = v.lang.toLowerCase().replace('_', '-');
        return vLang.startsWith(targetLocale.split('-')[0]);
      });

      console.log(`[Audio] Playing ${lang.id} (${lang.locale})`);

      if (voice) {
        console.log(`[Audio] Voice selected: ${voice.name} (${voice.lang})`);
        utterance.voice = voice;
        utterance.lang = voice.lang;
      } else {
        console.warn(`[Audio] No specific voice found for ${lang.locale}. Available voices: ${voices.length}`);
        utterance.lang = lang.locale;
      }

      utterance.rate = 0.9;
      utterance.volume = 1.0;

      // Visualizer Start
      setPlaying(langId);

      utterance.onend = () => setPlaying(null);
      utterance.onerror = (e) => {
        if (e.error === 'interrupted' || e.error === 'canceled' || e.error === 'not-allowed') return;
        console.error("Speech Error:", e.error);
        setPlaying(null);
      };

      window.speechSynthesis.speak(utterance);
    }, 50);
  };

  const handleSelect = (langId: string) => {
    setSelected(langId);
    handlePlaySample(langId);
  };

  const handleContinue = () => {
    window.speechSynthesis.cancel();
    dispatch({
      type: 'SET_USER',
      payload: { ...state.user, targetLanguage: languages.find(l => l.id === selected)?.name } as any
    });
    router.push('/onboarding/voice');
  };

  return (
    <div className="min-h-screen w-full flex flex-col bg-[#0f0c15] text-white overflow-hidden relative">

      {/* 🔮 Background Decor */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-[-10%] left-[-10%] w-[500px] h-[500px] bg-purple-600/10 blur-[120px] rounded-full"></div>
        <div className="absolute bottom-[-10%] right-[-10%] w-[500px] h-[500px] bg-blue-600/10 blur-[120px] rounded-full"></div>
      </div>

      <div className="relative z-10 flex-1 flex flex-col max-w-5xl mx-auto w-full px-6 pt-12">

        {/* Header */}
        <div className="mb-10 text-center lg:text-left">
          <h1 className="text-4xl font-extrabold tracking-tight mb-2">What's Your Language?</h1>
          <p className="text-gray-400">Choose the language you want to master.</p>
        </div>

        {/* 🌟 LANGUAGE SELECTION SCROLLER */}
        <div className="flex-1 flex flex-col justify-center mb-16 relative">
          <h2 className="text-xs font-bold uppercase tracking-[0.2em] text-purple-400 mb-8 px-1 text-center">Available Languages</h2>

          <div className="relative group px-0 lg:px-4">

            {/* Scroll Navigation Buttons */}
            <button
              onClick={() => scroll('left')}
              className="absolute -left-4 lg:left-0 top-1/2 -translate-y-1/2 z-50 w-12 h-12 rounded-full bg-white/10 border border-white/20 flex items-center justify-center backdrop-blur-xl hover:bg-white/20 transition-all shadow-2xl active:scale-90 pointer-events-auto"
            >
              <span className="material-symbols-outlined text-white">chevron_left</span>
            </button>
            <button
              onClick={() => scroll('right')}
              className="absolute -right-4 lg:right-0 top-1/2 -translate-y-1/2 z-50 w-12 h-12 rounded-full bg-white/10 border border-white/20 flex items-center justify-center backdrop-blur-xl hover:bg-white/20 transition-all shadow-2xl active:scale-90 pointer-events-auto"
            >
              <span className="material-symbols-outlined text-white">chevron_right</span>
            </button>

            {/* Scroller Container */}
            <div
              ref={scrollRef}
              className="flex overflow-x-auto no-scrollbar gap-5 pb-8 px-8 -mx-8 snap-x snap-mandatory items-center scroll-smooth"
            >
              {languages.map((lang) => {
                const isSelected = selected === lang.id;
                const isPlaying = playing === lang.id;

                return (
                  <button
                    key={lang.id}
                    onClick={() => handleSelect(lang.id)}
                    className={`relative flex-shrink-0 w-48 snap-center transition-all duration-500 ${isSelected ? 'scale-105' : 'opacity-50 scale-95 hover:opacity-100 hover:scale-[0.98]'}`}
                  >
                    <div className={`h-72 rounded-[40px] p-6 flex flex-col items-center justify-between border transition-all duration-500 ${isSelected ? 'bg-gradient-to-br from-purple-600 to-indigo-600 border-white/30 shadow-2xl shadow-purple-500/40 mt-[-10px]' : 'bg-white/5 border-white/5 backdrop-blur-md'}`}>

                      {/* 🚩 Language Initials Avatar + Flag Badge */}
                      <div className={`w-28 h-28 rounded-full border-4 shadow-lg group relative overflow-visible flex-shrink-0 transition-all duration-500 flex items-center justify-center ${isSelected ? 'border-white/50 scale-110 bg-white/20' : 'border-white/10 bg-white/5'}`}>

                        {/* Native Initial */}
                        <span className="text-5xl font-black text-white drop-shadow-md pb-1">
                          {lang.nativeInitial}
                        </span>

                        {/* Visualizer Overlay */}
                        {isPlaying && (
                          <div className="absolute inset-0 bg-purple-600/30 backdrop-blur-[2px] flex items-center justify-center rounded-full z-10 transition-all overflow-hidden">
                            <div className="flex items-end gap-[3px] h-10">
                              {[...Array(5)].map((_, i) => (
                                <div key={i} className="w-2 bg-white rounded-full animate-music-bar shadow-[0_0_15px_white]" style={{ height: `${40 + Math.random() * 60}%`, animationDelay: `${i * 0.1}s` }}></div>
                              ))}
                            </div>
                          </div>
                        )}

                        {/* 🇮🇳 Mini Flag Badge */}
                        <div className="absolute -bottom-2 -right-2 size-10 rounded-full border-2 border-[#0f0c15] shadow-lg overflow-hidden bg-black/50">
                          <img
                            src={`https://flagcdn.com/w80/${lang.code}.png`}
                            alt="flag"
                            className="w-full h-full object-cover"
                          />
                        </div>
                      </div>

                      <div className="text-center w-full mt-4">
                        <h3 className="font-extrabold text-xl mb-1 tracking-tight">{lang.name}</h3>
                        <p className="text-[12px] uppercase font-bold tracking-widest opacity-40">{lang.native}</p>
                      </div>

                      {/* Waveform UI */}
                      <div className="w-full h-12 flex items-center justify-center px-4 bg-black/20 rounded-2xl border border-white/5 overflow-hidden mt-2">
                        {isPlaying ? (
                          <div className="flex items-end gap-1.5 h-full py-3">
                            {[...Array(14)].map((_, i) => (
                              <div key={i} className="w-1 bg-gradient-to-t from-purple-400 to-white rounded-full animate-music-bar shadow-[0_0_8px_rgba(168,85,247,0.5)]" style={{ height: `${40 + (i % 3) * 20}%`, animationDelay: `${i * 0.08}s` }}></div>
                            ))}
                          </div>
                        ) : (
                          <div className={`w-full flex justify-center items-center gap-2 ${isSelected ? 'text-white' : 'text-white/20'}`}>
                            <span className="material-symbols-outlined text-xl">{isSelected ? 'check_circle' : 'play_circle'}</span>
                            <span className="text-[11px] font-black uppercase tracking-widest">{isSelected ? 'Selected' : 'Listen'}</span>
                          </div>
                        )}
                      </div>
                    </div>
                  </button>
                );
              })}
            </div>
          </div>
        </div>
      </div>

      {/* Footer */}
      <div className="fixed bottom-0 left-0 w-full p-6 bg-gradient-to-t from-[#0f0c15] via-[#0f0c15] to-transparent z-40">
        <div className="max-w-md mx-auto">
          <button
            onClick={handleContinue}
            className="w-full py-5 rounded-2xl bg-white text-black font-black text-xl hover:bg-gray-100 active:scale-[0.98] transition-all shadow-2xl flex items-center justify-center gap-3 border-b-4 border-gray-300"
          >
            Start Learning {languages.find(l => l.id === selected)?.name}
            <span className="material-symbols-outlined font-black">arrow_forward</span>
          </button>
        </div>
      </div>
    </div>
  );
};

export default LanguageSelectionScreen;
