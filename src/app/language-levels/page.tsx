'use client';

import { Suspense, useEffect } from 'react';
import { useRouter, useSearchParams } from 'next/navigation';
import { useAppContext } from '@/context/AppContext';
import AdaptiveLevelPath from '@/components/AdaptiveLevelPath';

const LanguageLevelsContent = () => {
    const router = useRouter();
    const searchParams = useSearchParams();
    const { state, dispatch } = useAppContext();

    // Default to user's target language code if available, otherwise 'es'
    const defaultCode = (() => {
        if (!state.user) return 'es';
        const target = state.user.targetLanguage;
        // Map target language name to code (simple mapping)
        if (target === 'English (US)') return 'english-us';
        if (target === 'English (UK)') return 'english-uk';
        const map: any = { 'Spanish': 'es', 'French': 'fr', 'German': 'de', 'Italian': 'it', 'Japanese': 'ja', 'Portuguese': 'pt', 'Russian': 'ru', 'Chinese': 'zh', 'Arabic': 'ar', 'Hindi': 'hi' };
        // Try to match start of string
        const key = Object.keys(map).find(k => target.startsWith(k));
        return key ? map[key] : 'es';
    })();

    const langId = searchParams.get('lang') || defaultCode;

    const languageData: Record<string, { name: string; flag: string; color: string }> = {
        es: { name: 'Spanish', flag: '🇪🇸', color: 'bg-pink-500' },
        fr: { name: 'French', flag: '🇫🇷', color: 'bg-blue-500' },
        ja: { name: 'Japanese', flag: '🇯🇵', color: 'bg-purple-500' },
        zh: { name: 'Chinese', flag: '🇨🇳', color: 'bg-red-500' },
        de: { name: 'German', flag: '🇩🇪', color: 'bg-yellow-500' },
        it: { name: 'Italian', flag: '🇮🇹', color: 'bg-green-500' },
        pt: { name: 'Portuguese', flag: '🇧🇷', color: 'bg-green-600' },
        ru: { name: 'Russian', flag: '🇷🇺', color: 'bg-blue-600' },
        ar: { name: 'Arabic', flag: '🇸🇦', color: 'bg-green-700' },
        hi: { name: 'Hindi', flag: '🇮🇳', color: 'bg-orange-500' },
        'english-us': { name: 'English (US)', flag: '🇺🇸', color: 'bg-blue-600' },
        'english-uk': { name: 'English (UK)', flag: '🇬🇧', color: 'bg-red-600' },
    };

    const currentLang = languageData[langId] || languageData.es;

    // Sync global state immediately

    useEffect(() => {
        if (state.user && state.user.targetLanguage !== currentLang.name) {
            dispatch({
                type: 'SET_USER',
                payload: { ...state.user, targetLanguage: currentLang.name }
            });
        }
    }, [currentLang.name, state.user, dispatch]);

    return (
        <div className="flex min-h-screen w-full flex-col bg-[#1a1625] overflow-hidden relative">
            {/* Playful Background Elements */}
            <div className="absolute inset-0 overflow-hidden pointer-events-none">
                <div className="absolute top-[-10%] left-[-10%] w-[40%] h-[40%] bg-pink-500/10 blur-[100px] rounded-full"></div>
                <div className="absolute bottom-[-10%] right-[-10%] w-[50%] h-[50%] bg-purple-500/10 blur-[120px] rounded-full"></div>
                {[...Array(10)].map((_, i) => (
                    <div
                        key={i}
                        className="absolute bg-white/5 rounded-full animate-float"
                        style={{
                            width: `${Math.random() * 50 + 20}px`,
                            height: `${Math.random() * 50 + 20}px`,
                            left: `${Math.random() * 100}%`,
                            top: `${Math.random() * 100}%`,
                            animationDelay: `${Math.random() * 5}s`,
                            animationDuration: `${Math.random() * 10 + 10}s`,
                        }}
                    ></div>
                ))}
            </div>

            {/* Header */}
            <header className="flex items-center justify-between p-4 md:p-6 pt-6 md:pt-8 z-30 sticky top-0 bg-[#1a1625]/80 backdrop-blur-md">
                <button
                    onClick={() => router.back()}
                    className="h-12 w-12 rounded-2xl bg-white/5 border border-white/10 flex items-center justify-center hover:bg-white/10 transition-all active:scale-95"
                >
                    <span className="material-symbols-outlined text-white">arrow_back</span>
                </button>
                <div className="flex flex-col items-center">
                    <div className="flex items-center gap-2">
                        <span className="text-2xl">{currentLang.flag}</span>
                        <h1 className="text-xl md:text-2xl font-black italic tracking-tighter text-transparent bg-clip-text bg-gradient-to-r from-pink-400 to-purple-400 uppercase">
                            {currentLang.name} Path
                        </h1>
                    </div>
                    <div className="h-1.5 w-32 bg-white/10 rounded-full mt-2 overflow-hidden">
                        <div className="h-full bg-gradient-to-r from-pink-500 to-purple-500 w-1/3"></div>
                    </div>
                </div>
                <div className="h-12 w-12 flex items-center justify-center">
                    <span className="material-symbols-outlined text-yellow-400 fill-1 text-3xl">emoji_events</span>
                </div>
            </header>

            {/* Winding Levels Path */}
            <main className="flex-1 px-4 py-8 relative z-20 overflow-y-auto no-scrollbar">
                <div className="max-w-md mx-auto relative flex flex-col items-center gap-8">
                    {/* 
                        Use the new AdaptiveLevelPath component. 
                        It handles its own state (using useAdaptiveLevels hook) and rendering.
                    */}
                    <AdaptiveLevelPath targetLanguage={currentLang.name} />

                    {/* Bottom Padding */}
                    <div className="h-32"></div>
                </div>
            </main>

            <style jsx global>{`
        @keyframes float {
          0%, 100% { transform: translateY(0) rotate(0deg); }
          50% { transform: translateY(-20px) rotate(10deg); }
        }
        .animate-float {
          animation: float 15s infinite ease-in-out;
        }
      `}</style>
        </div>
    );
};

const LanguageLevels = () => {
    return (
        <Suspense fallback={<div className="min-h-screen bg-[#1a1625] flex items-center justify-center text-white">Loading Path...</div>}>
            <LanguageLevelsContent />
        </Suspense>
    );
};

export default LanguageLevels;
