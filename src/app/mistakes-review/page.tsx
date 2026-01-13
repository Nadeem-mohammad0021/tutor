'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { useAppContext } from '@/context/AppContext';

const MistakesReviewScreen = () => {
  const router = useRouter();
  const [selectedMistake, setSelectedMistake] = useState<string | null>(null);

  const { state } = useAppContext();
  const targetLang = state.user?.targetLanguage || 'Spanish';

  // Dynamic content generator
  const getMistakesForLang = (lang: string) => {
    const isSpanish = lang.includes('Spanish');
    const isFrench = lang.includes('French');
    const isGerman = lang.includes('German');

    if (isFrench) return [
      { id: 'pronunciation', title: 'Nasal Sounds', description: 'Difficulty with "on", "an", "in"', examples: ['"Bon" vs "Beau"', '"Pain" vs "Pan"', 'Silent endings'], tips: ['Practice nasal resonance', 'Listen to French news', ' exaggerate sounds initially'], color: 'border-l-4 border-red-500 bg-red-500/10 text-red-200' },
      { id: 'grammar', title: 'Gendered Nouns', description: 'Mixing le/la/un/une', examples: ['"Le table" (wrong)', '"La problème" (wrong)', 'Adjective agreement'], tips: ['Memorize gender with noun', 'Look for endings (-tion is feminine)', 'Practice patterns'], color: 'border-l-4 border-blue-500 bg-blue-500/10 text-blue-200' },
      { id: 'vocabulary', title: 'False Friends', description: 'Cognates with different meanings', examples: ['"Attendre" (wait) vs Attend', '"Blessé" (hurt) vs Blessed', '"Journée" vs "Jour"'], tips: ['Create a false friends list', 'Context clues', 'Use monolingual dictionary'], color: 'border-l-4 border-green-500 bg-green-500/10 text-green-200' },
      { id: 'fluency', title: 'Liaisons', description: 'Connecting words smoothly', examples: ['"Les_amis"', '"Petit_enfant"', '"C\'est_un"'], tips: ['Practice shadowing', 'Mark liaisons in text', 'Sing along to songs'], color: 'border-l-4 border-orange-500 bg-orange-500/10 text-orange-200' }
    ];

    // Default to Spanish or generic if other
    return [
      { id: 'pronunciation', title: 'Pronunciation Issues', description: `Common mispronunciations in ${lang}`, examples: isSpanish ? ['"Hello" → "Jello"', '"R" rolling', '"LL" sound'] : ['Accent stress', 'Vowel sounds', 'Consonant clusters'], tips: ['Practice tongue placement', 'Listen to native speakers', 'Record and compare'], color: 'border-l-4 border-red-500 bg-red-500/10 text-red-200' },
      { id: 'grammar', title: 'Grammar Errors', description: 'Frequently made grammatical mistakes', examples: isSpanish ? ['Ser vs Estar', 'Por vs Para', 'Gender agreement'] : ['Wrong verb tense', 'Incorrect article usage', 'Improper sentence structure'], tips: ['Study verb conjugations', 'Practice with sentences', 'Use grammar apps'], color: 'border-l-4 border-blue-500 bg-blue-500/10 text-blue-200' },
      { id: 'vocabulary', title: 'Vocabulary Gaps', description: 'Words and phrases you struggle with', examples: ['Business terminology', 'Idiomatic expressions', 'Technical vocabulary'], tips: ['Create vocabulary lists', 'Use flashcards', 'Read in target language'], color: 'border-l-4 border-green-500 bg-green-500/10 text-green-200' },
      { id: 'fluency', title: 'Fluency Breaks', description: 'Hesitations and pauses during speech', examples: ['Long pauses mid-sentence', 'Searching for words', 'Incomplete thoughts'], tips: ['Practice speaking daily', 'Use conversation partners', 'Record yourself speaking'], color: 'border-l-4 border-orange-500 bg-orange-500/10 text-orange-200' }
    ];
  };

  const commonMistakes = getMistakesForLang(targetLang);

  return (
    <div className="relative flex min-h-screen w-full flex-col bg-[#0f0c15] text-white">
      {/* Background Ambience */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-[-10%] left-[-10%] w-[500px] h-[500px] bg-red-500/5 blur-[100px] rounded-full"></div>
        <div className="absolute bottom-[-10%] right-[-10%] w-[500px] h-[500px] bg-blue-500/5 blur-[100px] rounded-full"></div>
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
          <h1 className="text-2xl font-bold tracking-tight bg-clip-text text-transparent bg-gradient-to-r from-white to-gray-400">Mistakes Review</h1>
          <p className="text-sm text-gray-500 font-medium">Analyze and improve your weak points</p>
        </div>
      </header>

      {/* Main Content */}
      <main className="flex-1 px-6 pb-24 z-10 max-w-4xl mx-auto w-full">
        {/* Overview Stats */}
        <section className="mb-8 grid grid-cols-1 md:grid-cols-3 gap-4">
          <div className="bg-[#1a1625]/50 backdrop-blur-md border border-white/5 p-6 rounded-2xl flex flex-col items-center justify-center gap-2 group hover:border-red-500/30 transition-colors">
            <div className="text-4xl font-black text-red-400 group-hover:scale-110 transition-transform">24</div>
            <div className="text-xs font-bold text-gray-500 uppercase tracking-widest">Mistakes This Week</div>
          </div>
          <div className="bg-[#1a1625]/50 backdrop-blur-md border border-white/5 p-6 rounded-2xl flex flex-col items-center justify-center gap-2 group hover:border-blue-500/30 transition-colors">
            <div className="text-4xl font-black text-blue-400 group-hover:scale-110 transition-transform">156</div>
            <div className="text-xs font-bold text-gray-500 uppercase tracking-widest">Total Resolved</div>
          </div>
          <div className="bg-[#1a1625]/50 backdrop-blur-md border border-white/5 p-6 rounded-2xl flex flex-col items-center justify-center gap-2 group hover:border-green-500/30 transition-colors">
            <div className="text-4xl font-black text-green-400 group-hover:scale-110 transition-transform">68%</div>
            <div className="text-xs font-bold text-gray-500 uppercase tracking-widest">Improvement Rate</div>
          </div>
        </section>

        {/* Common Mistakes List */}
        <section className="space-y-4">
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-lg font-bold text-white">Focus Areas</h2>
            <button className="text-xs font-bold text-purple-400 hover:text-purple-300 uppercase tracking-wider">View All Analysis</button>
          </div>

          {commonMistakes.map((mistake) => (
            <div
              key={mistake.id}
              className={`
                  relative overflow-hidden rounded-2xl transition-all duration-300 cursor-pointer border border-white/5
                  ${selectedMistake === mistake.id ? 'bg-[#1a1625] shadow-xl scale-[1.02]' : 'bg-[#1a1625]/40 hover:bg-[#1a1625] hover:scale-[1.01]'}
              `}
              onClick={() => setSelectedMistake(selectedMistake === mistake.id ? null : mistake.id)}
            >
              <div className={`p-5 flex items-center justify-between z-10 relative ${mistake.color}`}>
                <div className="flex items-center gap-4">
                  <div className="p-2 rounded-lg bg-black/20 backdrop-blur-sm">
                    <span className="material-symbols-outlined text-xl">
                      {mistake.id === 'pronunciation' ? 'graphic_eq' :
                        mistake.id === 'grammar' ? 'spellcheck' :
                          mistake.id === 'vocabulary' ? 'book' : 'shutter_speed'}
                    </span>
                  </div>
                  <div>
                    <h3 className="font-bold text-lg">{mistake.title}</h3>
                    <p className="text-sm opacity-80 font-medium">{mistake.description}</p>
                  </div>
                </div>
                <button className={`transition-transform duration-300 ${selectedMistake === mistake.id ? 'rotate-180' : ''}`}>
                  <span className="material-symbols-outlined">expand_more</span>
                </button>
              </div>

              {selectedMistake === mistake.id && (
                <div className="p-6 pt-2 border-t border-white/5 bg-[#1a1625] animate-in slide-in-from-top-2 fade-in duration-300">
                  <div className="grid md:grid-cols-2 gap-6">
                    {/* Examples */}
                    <div>
                      <h4 className="font-bold text-xs uppercase tracking-wider text-gray-400 mb-3">Common Examples</h4>
                      <div className="flex flex-wrap gap-2">
                        {mistake.examples.map((example, index) => (
                          <span
                            key={index}
                            className="px-3 py-1.5 bg-red-500/10 border border-red-500/20 text-red-300 rounded-lg text-xs font-medium"
                          >
                            {example}
                          </span>
                        ))}
                      </div>
                    </div>

                    {/* Tips */}
                    <div>
                      <h4 className="font-bold text-xs uppercase tracking-wider text-gray-400 mb-3">How to Improve</h4>
                      <ul className="space-y-2">
                        {mistake.tips.map((tip, index) => (
                          <li key={index} className="flex items-center gap-2 text-sm text-gray-300">
                            <span className="material-symbols-outlined text-green-400 text-sm">check_circle</span>
                            {tip}
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>

                  {/* Practice Button */}
                  <div className="mt-6 flex justify-end">
                    <button
                      onClick={(e) => {
                        e.stopPropagation();
                        router.push('/speak');
                      }}
                      className="px-6 py-2 rounded-xl bg-white text-black font-bold text-sm hover:scale-105 transition-transform flex items-center gap-2"
                    >
                      <span className="material-symbols-outlined text-lg">mic</span>
                      Practice Now
                    </button>
                  </div>
                </div>
              )}
            </div>
          ))}
        </section>

        {/* Practice Again Section */}
        <section className="mt-8">
          <div className="relative overflow-hidden rounded-3xl p-8 text-center group">
            <div className="absolute inset-0 bg-gradient-to-r from-purple-600 to-indigo-600 opacity-90 group-hover:scale-105 transition-transform duration-700"></div>
            <div className="relative z-10">
              <h3 className="text-2xl font-bold text-white mb-2">Eliminate These Mistakes!</h3>
              <p className="text-purple-100 text-sm mb-6 max-w-lg mx-auto">Specific practice session designed to target these exact error patterns.</p>
              <button
                onClick={() => router.push('/speak')}
                className="bg-white text-purple-600 font-bold py-3 px-8 rounded-xl hover:bg-white/90 transition-all shadow-lg hover:shadow-xl hover:scale-105 active:scale-95"
              >
                Start Focused Practice
              </button>
            </div>
          </div>
        </section>
      </main>
    </div>
  );
};

export default MistakesReviewScreen;
