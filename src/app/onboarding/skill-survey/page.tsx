'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { useAppContext } from '@/context/AppContext';

const questions = [
  {
    id: 'goal',
    question: "What's your main goal?",
    subtitle: "We'll tailor your lessons to help you achieve this.",
    options: [
      { label: "Travel", icon: "flight_takeoff", desc: "Order food and navigate easily" },
      { label: "Career", icon: "work", desc: "Professional growth and networking" },
      { label: "School", icon: "school", desc: "Ace your exams and assignments" },
      { label: "Just for fun", icon: "celebration", desc: "Explore a new culture casually" }
    ] as { label: string; icon: string; desc: string; value?: number }[]
  },
  {
    id: 'level',
    question: "How much do you know?",
    subtitle: "Don't worry, we have content for every stage.",
    options: [
      { label: "I'm a beginner", icon: "baby_changing_station", desc: "Starting from scratch" },
      { label: "I know some words", icon: "menu_book", desc: "I can introduce myself" },
      { label: "Conversation ready", icon: "forum", desc: "I can talk about basic topics" }
    ] as { label: string; icon: string; desc: string; value?: number }[]
  },
  {
    id: 'commitment',
    question: "Your daily goal?",
    subtitle: "Consistency is the key to mastery.",
    options: [
      { label: "5 mins/day", icon: "bolt", desc: "Lite & steady", value: 5 },
      { label: "15 mins/day", icon: "star", desc: "Regular progress", value: 15 },
      { label: "30 mins/day", icon: "rocket_launch", desc: "Fast-track learning", value: 30 }
    ] as { label: string; icon: string; desc: string; value?: number }[]
  }
];

export default function SkillSurveyScreen() {
  const router = useRouter();
  const { state, dispatch } = useAppContext();
  const [step, setStep] = useState(0);
  const [answers, setAnswers] = useState<Record<string, string>>({});

  const currentQ = questions[step];

  const handleSelect = (option: string, value?: any) => {
    const newAnswers = { ...answers, [currentQ.id]: value !== undefined ? value : option };
    setAnswers(newAnswers);

    if (step < questions.length - 1) {
      setTimeout(() => setStep(step + 1), 400);
    } else {
      finishSurvey(newAnswers);
    }
  };

  const handleSkip = () => {
    finishSurvey({ skipped: 'true' });
  };

  const finishSurvey = (finalAnswers: any) => {
    dispatch({
      type: 'SET_USER',
      payload: {
        ...state.user,
        learningGoal: finalAnswers.goal,
        initialProficiencyLevel: finalAnswers.level,
        dailyGoal: finalAnswers.commitment || 15
      } as any
    });
    router.push('/onboarding/loading');
  };

  return (
    <div className="min-h-screen w-full flex flex-col bg-[#0a0a0c] text-white overflow-hidden relative font-sans">

      {/* 🔮 Immersive Background Decor */}
      <div className="absolute inset-0 pointer-events-none z-0">
        <div className="absolute top-[-10%] right-[-10%] w-[500px] h-[500px] bg-purple-600/10 blur-[120px] rounded-full"></div>
        <div className="absolute bottom-[-10%] left-[-10%] w-[500px] h-[500px] bg-blue-600/10 blur-[120px] rounded-full"></div>
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full h-full bg-[radial-gradient(circle_at_center,rgba(168,85,247,0.05)_0%,transparent_70%)]"></div>
      </div>

      <div className="relative z-10 flex-1 flex flex-col max-w-2xl mx-auto w-full px-6">

        {/* Top Header Section */}
        <div className="pt-10 mb-12">
          <div className="flex items-center justify-between mb-8">
            <div className="flex-1 flex gap-2">
              {questions.map((_, i) => (
                <div key={i} className="h-2 flex-1 rounded-full overflow-hidden bg-white/5">
                  <div
                    className={`h-full bg-gradient-to-r from-purple-500 to-blue-500 transition-all duration-700 ease-out ${i <= step ? 'w-full' : 'w-0'}`}
                  ></div>
                </div>
              ))}
            </div>
            <button
              onClick={handleSkip}
              className="ml-6 flex items-center gap-1 text-gray-400 hover:text-white transition-colors font-bold uppercase tracking-widest text-[11px]"
            >
              Skip
              <span className="material-symbols-outlined text-sm">chevron_right</span>
            </button>
          </div>

          <div className="text-center md:text-left transition-all duration-500">
            <h1 className="text-4xl md:text-5xl font-black mb-3 tracking-tight">
              {currentQ.question}
            </h1>
            <p className="text-gray-400 text-lg">{currentQ.subtitle}</p>
          </div>
        </div>

        {/* Options Grid */}
        <div className="flex-1 flex flex-col gap-4 pb-12">
          {currentQ.options.map((opt, i) => (
            <button
              key={opt.label}
              onClick={() => handleSelect(opt.label, opt.value)}
              className="group relative w-full text-left"
              style={{
                animation: `fadeInUp 0.6s ease-out forwards ${i * 0.1}s`,
                opacity: 0
              }}
            >
              <div className="relative overflow-hidden rounded-3xl bg-white/5 border border-white/5 hover:border-white/20 transition-all duration-300 p-1">
                {/* Hover Glow */}
                <div className="absolute inset-0 bg-gradient-to-br from-purple-600/0 via-purple-600/0 to-purple-600/0 group-hover:from-purple-600/5 group-hover:to-blue-600/5 transition-all"></div>

                <div className="relative z-10 flex items-center gap-5 p-5">
                  <div className="w-14 h-14 rounded-2xl bg-white/5 flex items-center justify-center group-hover:scale-110 transition-transform duration-500 border border-white/5">
                    <span className="material-symbols-outlined text-3xl text-purple-400 group-hover:text-purple-300 transition-colors">
                      {opt.icon}
                    </span>
                  </div>
                  <div className="flex-1">
                    <h3 className="text-xl font-bold mb-0.5 group-hover:text-white transition-colors">{opt.label}</h3>
                    <p className="text-gray-500 text-sm group-hover:text-gray-300 transition-colors">{opt.desc}</p>
                  </div>
                  <div className="w-8 h-8 rounded-full border-2 border-white/5 flex items-center justify-center group-hover:border-purple-500/50 group-hover:bg-purple-500/10 transition-all">
                    <span className="material-symbols-outlined text-lg opacity-0 group-hover:opacity-100 transition-all text-purple-400">arrow_forward</span>
                  </div>
                </div>
              </div>
            </button>
          ))}
        </div>
      </div>

      <style jsx global>{`
        @keyframes fadeInUp {
          from { opacity: 0; transform: translateY(20px); }
          to { opacity: 1; transform: translateY(0); }
        }
      `}</style>
    </div>
  );
}
