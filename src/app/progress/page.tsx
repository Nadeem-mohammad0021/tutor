'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { useAppContext } from '@/context/AppContext';
import Header from '@/components/Header';
import Navigation from '@/components/Navigation';

const ProgressDashboard = () => {
  const router = useRouter();
  const { state } = useAppContext();
  const [activeTab, setActiveTab] = useState('overview');

  const navItems = [
    { name: 'Home', icon: 'home', path: '/home' },
    { name: 'Speak', icon: 'mic', path: '/speak' },
    { name: 'Progress', icon: 'bar_chart', path: '/progress', active: true },
    { name: 'Profile', icon: 'person', path: '/profile' },
  ];

  // Get daily speaking minutes from state
  const dailyMinutes = state.dailySpeakingMinutes || [40, 65, 30, 55, 90, 70, 45];
  const avgMinutes = Math.round(dailyMinutes.reduce((a, b) => a + b, 0) / dailyMinutes.length);
  
  // Get weekly focus areas from state
  const focusAreas = state.weeklyFocusAreas || ['Rhythm', 'Past Tense', 'Intonation'];

  return (
    <div className="bg-background-light dark:bg-background-dark text-slate-800 dark:text-slate-100 font-display min-h-screen flex flex-col relative overflow-x-hidden selection:bg-primary/30">
      {/* Top Bar */}
      <header className="sticky top-0 z-30 bg-background-light/80 dark:bg-background-dark/80 backdrop-blur-md px-6 py-4 flex items-center justify-between">
        <div className="w-8"></div> {/* Spacer for centering */}
        <h1 className="text-lg font-bold tracking-tight">Your Progress</h1>
        <button className="w-8 h-8 flex items-center justify-center rounded-full hover:bg-black/5 dark:hover:bg-white/10 transition-colors">
          <span className="material-symbols-outlined text-[20px]">settings</span>
        </button>
      </header>

      {/* Scrollable Content */}
      <main className="flex-1 px-5 pb-32 flex flex-col gap-6 w-full max-w-md mx-auto">
        {/* Motivational Headline */}
        <section className="mt-2 text-center">
          <div className="inline-flex items-center gap-2 bg-white dark:bg-surface-dark px-3 py-1 rounded-full shadow-sm mb-3">
            <span className="text-orange-500 text-sm material-symbols-outlined fill-1">local_fire_department</span>
            <span className="text-xs font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400">Stitch Streak</span>
          </div>
          <h2 className="text-3xl font-extrabold leading-tight text-slate-900 dark:text-white mb-2">
            You're finding <br/> <span className="text-primary relative inline-block">your voice!
              <svg className="absolute w-full h-2 bottom-1 left-0 text-secondary -z-10 opacity-60" preserveAspectRatio="none" viewBox="0 0 100 10">
                <path d="M0 5 Q 50 10 100 5" fill="none" stroke="currentColor" strokeWidth="8"></path>
              </svg>
            </span>
          </h2>
          <p className="text-slate-500 dark:text-slate-400 text-sm font-medium">Keep up the rhythm, you're doing great.</p>
        </section>

        {/* Stats Cards */}
        <section className="grid grid-cols-2 gap-4">
          {/* Stat 1 */}
          <div className="bg-surface-light dark:bg-surface-dark p-5 rounded-2xl shadow-soft flex flex-col items-start gap-3 group hover:scale-[1.02] transition-transform duration-300">
            <div className="w-10 h-10 rounded-full bg-primary/20 text-primary-dark dark:text-primary flex items-center justify-center">
              <span className="material-symbols-outlined">graphic_eq</span>
            </div>
            <div>
              <p className="text-slate-400 text-xs font-semibold uppercase tracking-wide">Spoken</p>
              <p className="text-2xl font-bold text-slate-800 dark:text-white">120 <span className="text-base font-semibold text-slate-400">min</span></p>
            </div>
          </div>
          {/* Stat 2 */}
          <div className="bg-surface-light dark:bg-surface-dark p-5 rounded-2xl shadow-soft flex flex-col items-start gap-3 group hover:scale-[1.02] transition-transform duration-300">
            <div className="w-10 h-10 rounded-full bg-orange-100 text-orange-500 dark:bg-orange-500/20 dark:text-orange-400 flex items-center justify-center">
              <span className="material-symbols-outlined">calendar_today</span>
            </div>
            <div>
              <p className="text-slate-400 text-xs font-semibold uppercase tracking-wide">Streak</p>
              <p className="text-2xl font-bold text-slate-800 dark:text-white">5 <span className="text-base font-semibold text-slate-400">days</span></p>
            </div>
          </div>
        </section>

        {/* Speaking Activity Chart (Bar) */}
        <section className="bg-surface-light dark:bg-surface-dark p-6 rounded-xl shadow-soft">
          <div className="flex justify-between items-end mb-6">
            <div>
              <h3 className="text-base font-bold text-slate-800 dark:text-white">Daily Speaking</h3>
              <p className="text-xs text-slate-400">Activity over last 7 days</p>
            </div>
            <div className="text-right">
              <span className="text-2xl font-bold text-slate-800 dark:text-white">{avgMinutes}</span>
              <span className="text-xs font-semibold text-slate-400">min avg</span>
            </div>
          </div>
          {/* Bar Chart Visualization */}
          <div className="h-40 flex items-end justify-between gap-2 px-2">
            {/* M */}
            <div className="flex flex-col items-center gap-2 w-full h-full justify-end group">
              <div className="w-full bg-slate-100 dark:bg-slate-700 rounded-t-lg relative h-full overflow-hidden">
                <div className="absolute bottom-0 w-full bg-primary/30 group-hover:bg-primary transition-all duration-300 rounded-t-lg bar-animate" style={{ height: `${(dailyMinutes[0] / 100) * 100}%`, animationDelay: '0.1s' }}></div>
              </div>
              <span className="text-[10px] font-bold text-slate-400">M</span>
            </div>
            {/* T */}
            <div className="flex flex-col items-center gap-2 w-full h-full justify-end group">
              <div className="w-full bg-slate-100 dark:bg-slate-700 rounded-t-lg relative h-full overflow-hidden">
                <div className="absolute bottom-0 w-full bg-primary/40 group-hover:bg-primary transition-all duration-300 rounded-t-lg bar-animate" style={{ height: `${(dailyMinutes[1] / 100) * 100}%`, animationDelay: '0.2s' }}></div>
              </div>
              <span className="text-[10px] font-bold text-slate-400">T</span>
            </div>
            {/* W */}
            <div className="flex flex-col items-center gap-2 w-full h-full justify-end group">
              <div className="w-full bg-slate-100 dark:bg-slate-700 rounded-t-lg relative h-full overflow-hidden">
                <div className="absolute bottom-0 w-full bg-primary/30 group-hover:bg-primary transition-all duration-300 rounded-t-lg bar-animate" style={{ height: `${(dailyMinutes[2] / 100) * 100}%`, animationDelay: '0.3s' }}></div>
              </div>
              <span className="text-[10px] font-bold text-slate-400">W</span>
            </div>
            {/* T */}
            <div className="flex flex-col items-center gap-2 w-full h-full justify-end group">
              <div className="w-full bg-slate-100 dark:bg-slate-700 rounded-t-lg relative h-full overflow-hidden">
                <div className="absolute bottom-0 w-full bg-primary/50 group-hover:bg-primary transition-all duration-300 rounded-t-lg bar-animate" style={{ height: `${(dailyMinutes[3] / 100) * 100}%`, animationDelay: '0.4s' }}></div>
              </div>
              <span className="text-[10px] font-bold text-slate-400">T</span>
            </div>
            {/* F */}
            <div className="flex flex-col items-center gap-2 w-full h-full justify-end group">
              <div className="w-full bg-slate-100 dark:bg-slate-700 rounded-t-lg relative h-full overflow-hidden">
                <div className="absolute bottom-0 w-full bg-primary group-hover:brightness-110 transition-all duration-300 rounded-t-lg bar-animate shadow-glow" style={{ height: `${(dailyMinutes[4] / 100) * 100}%`, animationDelay: '0.5s' }}></div>
              </div>
              <span className="text-[10px] font-bold text-slate-800 dark:text-primary">F</span>
            </div>
            {/* S */}
            <div className="flex flex-col items-center gap-2 w-full h-full justify-end group">
              <div className="w-full bg-slate-100 dark:bg-slate-700 rounded-t-lg relative h-full overflow-hidden">
                <div className="absolute bottom-0 w-full bg-primary/60 group-hover:bg-primary transition-all duration-300 rounded-t-lg bar-animate" style={{ height: `${(dailyMinutes[5] / 100) * 100}%`, animationDelay: '0.6s' }}></div>
              </div>
              <span className="text-[10px] font-bold text-slate-400">S</span>
            </div>
            {/* S */}
            <div className="flex flex-col items-center gap-2 w-full h-full justify-end group">
              <div className="w-full bg-slate-100 dark:bg-slate-700 rounded-t-lg relative h-full overflow-hidden">
                <div className="absolute bottom-0 w-full bg-primary/40 group-hover:bg-primary transition-all duration-300 rounded-t-lg bar-animate" style={{ height: `${(dailyMinutes[6] / 100) * 100}%`, animationDelay: '0.7s' }}></div>
              </div>
              <span className="text-[10px] font-bold text-slate-400">S</span>
            </div>
          </div>
        </section>

        {/* Focus Areas Chips */}
        <section>
          <div className="flex items-center justify-between mb-3 px-2">
            <h3 className="text-base font-bold text-slate-800 dark:text-white">Current Focus</h3>
            <a className="text-xs font-bold text-primary hover:text-primary-dark transition-colors" href="#">Edit</a>
          </div>
          <div className="flex flex-wrap gap-3">
            <button className="px-5 py-2.5 rounded-full bg-secondary/20 dark:bg-secondary/10 text-slate-800 dark:text-white text-sm font-semibold border-2 border-transparent hover:border-secondary transition-all duration-300 flex items-center gap-2">
              <span className="w-2 h-2 rounded-full bg-secondary"></span>
              {focusAreas[0]}
            </button>
            <button className="px-5 py-2.5 rounded-full bg-white dark:bg-surface-dark text-slate-600 dark:text-slate-300 text-sm font-semibold shadow-sm border border-slate-100 dark:border-slate-700 hover:border-primary/50 transition-all duration-300">
              {focusAreas[1]}
            </button>
            <button className="px-5 py-2.5 rounded-full bg-white dark:bg-surface-dark text-slate-600 dark:text-slate-300 text-sm font-semibold shadow-sm border border-slate-100 dark:border-slate-700 hover:border-primary/50 transition-all duration-300">
              {focusAreas[2]}
            </button>
          </div>
        </section>

        {/* Trends Charts Carousel/Stacked */}
        <section className="flex flex-col gap-4">
          {/* Pronunciation Card */}
          <div className="bg-surface-light dark:bg-surface-dark p-6 rounded-xl shadow-soft relative overflow-hidden">
            {/* Background decorative blob */}
            <div className="absolute -top-10 -right-10 w-32 h-32 bg-primary/5 rounded-full blur-2xl"></div>
            <div className="flex justify-between items-start mb-4 relative z-10">
              <div>
                <h3 className="text-base font-bold text-slate-800 dark:text-white">Pronunciation</h3>
                <p className="text-xs text-slate-400">Clarity score trend</p>
              </div>
              <div className="flex items-center gap-1 text-emerald-500 bg-emerald-50 dark:bg-emerald-500/10 px-2 py-1 rounded-lg">
                <span className="material-symbols-outlined text-sm">trending_up</span>
                <span className="text-xs font-bold">+12%</span>
              </div>
            </div>
            <div className="h-32 w-full relative z-10">
              <svg className="w-full h-full overflow-visible" preserveAspectRatio="none" viewBox="0 0 300 100">
                {/* Gradient Definition */}
                <defs>
                  <linearGradient id="gradientPronunciation" x1="0" x2="0" y1="0" y2="1">
                    <stop offset="0%" stopColor="#2bdeee" stopOpacity="0.2"></stop>
                    <stop offset="100%" stopColor="#2bdeee" stopOpacity="0"></stop>
                  </linearGradient>
                </defs>
                {/* Area */}
                <path d="M0,80 C50,80 80,40 150,50 C220,60 250,10 300,20 V100 H0 Z" fill="url(#gradientPronunciation)"></path>
                {/* Line */}
                <path className="chart-animate" d="M0,80 C50,80 80,40 150,50 C220,60 250,10 300,20" fill="none" stroke="#2bdeee" strokeLinecap="round" strokeWidth="3"></path>
                {/* Dots */}
                <circle className="fill-white dark:fill-surface-dark stroke-[#2bdeee] stroke-[3px]" cx="150" cy="50" r="3"></circle>
                <circle className="fill-[#2bdeee]" cx="300" cy="20" r="4"></circle>
              </svg>
            </div>
            <div className="flex justify-between mt-2 px-1">
              <span className="text-[10px] font-semibold text-slate-400">Wk 1</span>
              <span className="text-[10px] font-semibold text-slate-400">Wk 2</span>
              <span className="text-[10px] font-semibold text-slate-400">Wk 3</span>
              <span className="text-[10px] font-semibold text-slate-400">Now</span>
            </div>
          </div>
          
          {/* Confidence Card */}
          <div className="bg-surface-light dark:bg-surface-dark p-6 rounded-xl shadow-soft relative overflow-hidden">
            <div className="flex justify-between items-start mb-4">
              <div>
                <h3 className="text-base font-bold text-slate-800 dark:text-white">Confidence</h3>
                <p className="text-xs text-slate-400">Self-perceived level</p>
              </div>
              <div className="flex items-center gap-1 text-emerald-500 bg-emerald-50 dark:bg-emerald-500/10 px-2 py-1 rounded-lg">
                <span className="material-symbols-outlined text-sm">trending_up</span>
                <span className="text-xs font-bold">+8%</span>
              </div>
            </div>
            <div className="h-32 w-full">
              <svg className="w-full h-full overflow-visible" preserveAspectRatio="none" viewBox="0 0 300 100">
                <defs>
                  <linearGradient id="gradientConfidence" x1="0" x2="0" y1="0" y2="1">
                    <stop offset="0%" stopColor="#fcd34d" stopOpacity="0.2"></stop>
                    <stop offset="100%" stopColor="#fcd34d" stopOpacity="0"></stop>
                  </linearGradient>
                </defs>
                {/* Area */}
                <path d="M0,90 C60,90 90,70 150,65 C210,60 240,40 300,25 V100 H0 Z" fill="url(#gradientConfidence)"></path>
                {/* Line */}
                <path className="chart-animate" d="M0,90 C60,90 90,70 150,65 C210,60 240,40 300,25" fill="none" stroke="#fcd34d" strokeLinecap="round" strokeWidth="3" style={{ animationDelay: '0.3s' }}></path>
                {/* Dots */}
                <circle className="fill-[#fcd34d]" cx="300" cy="25" r="4"></circle>
              </svg>
            </div>
            <div className="flex justify-between mt-2 px-1">
              <span className="text-[10px] font-semibold text-slate-400">Wk 1</span>
              <span className="text-[10px] font-semibold text-slate-400">Wk 2</span>
              <span className="text-[10px] font-semibold text-slate-400">Wk 3</span>
              <span className="text-[10px] font-semibold text-slate-400">Now</span>
            </div>
          </div>
        </section>

        {/* CTA Action */}
        <button 
          className="mt-4 w-full py-4 bg-primary text-slate-900 font-bold rounded-full shadow-lg shadow-primary/30 active:scale-[0.98] transition-all flex items-center justify-center gap-2 group"
          onClick={() => router.push('/speak')}
        >
          <span className="material-symbols-outlined group-hover:animate-bounce">play_arrow</span>
          Start Today's Practice
        </button>
      </main>

      {/* Bottom Navigation */}
      <nav className="fixed bottom-6 left-1/2 -translate-x-1/2 w-[90%] max-w-md bg-white/90 dark:bg-surface-dark/95 backdrop-blur-xl border border-slate-100 dark:border-slate-700/50 shadow-2xl rounded-full px-2 py-2 flex justify-between items-center z-40">
        <a className="flex flex-col items-center justify-center w-14 h-14 rounded-full text-slate-400 hover:bg-slate-50 dark:hover:bg-white/5 transition-colors" href="/home">
          <span className="material-symbols-outlined text-[26px]">home</span>
        </a>
        <a className="flex flex-col items-center justify-center w-14 h-14 rounded-full text-slate-400 hover:bg-slate-50 dark:hover:bg-white/5 transition-colors" href="/speak">
          <span className="material-symbols-outlined text-[26px]">mic</span>
        </a>
        <a className="flex flex-col items-center justify-center w-16 h-12 rounded-full bg-primary/10 text-primary-dark dark:text-primary relative group" href="/progress">
          <span className="material-symbols-outlined text-[26px] font-bold filled">bar_chart</span>
          <span className="absolute -bottom-1 w-1 h-1 bg-current rounded-full"></span>
        </a>
        <a className="flex flex-col items-center justify-center w-14 h-14 rounded-full text-slate-400 hover:bg-slate-50 dark:hover:bg-white/5 transition-colors" href="/profile">
          {/* Profile Image Placeholder with data-alt */}
          <div className="w-8 h-8 rounded-full bg-slate-200 overflow-hidden relative">
            <img 
              alt="Profile Avatar" 
              className="w-full h-full object-cover" 
              data-alt="Small circular user avatar showing a smiling person" 
              src={state.user?.avatar || 'https://lh3.googleusercontent.com/aida-public/AB6AXuCMmCamyTtBoV89Tg6EdnybQaNHkxIdUIDNn-QFqoW43HdvYhG3n-n1Hx6dKlisLjPI37Xyb2z6aeF6ve4iXUJ7l_Z_k7NNaxyGw-Q65Ol3DGrp3f9Xjy1REPP9xTHrYJRLWq4fBBh4A_T-7H1M8t1AgQOT964hjE0QYqO2pLnrJ_yLVwgAJn_kvQBEUyzYml7w80fIZzCLG-ggdwko-iXChV0ypPVvEvRpKaJoTOai0e6ApcxD6gQkdWIr1WgCKctj44mpQzTT_eg'}
            />
          </div>
        </a>
      </nav>
    </div>
  );
};

export default ProgressDashboard;