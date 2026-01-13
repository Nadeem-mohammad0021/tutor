'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { useAppContext } from '@/context/AppContext';

const LessonCompletePage = () => {
  const router = useRouter();
  const { state, dispatch } = useAppContext();

  // Update user stats when lesson is completed
  const handleContinueLearning = () => {
    // Update user stats
    dispatch({ type: 'UPDATE_USER_XP', payload: state.user?.xp ? state.user.xp + 50 : 50 });
    dispatch({ type: 'UPDATE_USER_CONFIDENCE', payload: state.user?.confidenceScore ? state.user.confidenceScore + 2 : 65 });
    dispatch({ type: 'UPDATE_USER_PRONUNCIATION', payload: state.user?.pronunciationScore ? state.user.pronunciationScore + 5 : 90 });
    
    router.push('/home');
  };

  const handleStopForToday = () => {
    router.push('/home');
  };

  return (
    <div className="relative flex h-screen w-full max-w-md flex-col overflow-y-auto pb-[100px] group/design-root bg-background-light dark:bg-background-dark">
      {/* Top App Bar */}
      <div className="sticky top-0 z-10 bg-background-light/95 dark:bg-background-dark/95 backdrop-blur-sm p-4 pt-12 pb-2 flex items-center justify-between">
        <div className="w-10"></div> {/* Spacer for balance */}
        <h2 className="text-lg font-bold leading-tight tracking-tight text-center text-text-main dark:text-text-primary-dark">Lesson Complete!</h2>
        <div className="w-10 flex justify-end">
          <button 
            className="text-text-secondary-light dark:text-text-secondary-dark"
            onClick={() => router.push('/home')}
          >
            <span className="material-symbols-outlined">close</span>
          </button>
        </div>
      </div>

      {/* Hero Section */}
      <div className="flex flex-col items-center justify-center pt-4 pb-6 px-6">
        {/* Hero Image */}
        <div className="w-48 h-48 mb-6 rounded-full bg-surface-light dark:bg-surface-dark flex items-center justify-center shadow-soft relative overflow-hidden" 
             style={{background: 'radial-gradient(circle at center, #2bbdee22 0%, transparent 70%)'}}>
          {/* Abstract Representation of 'High Five' or Success */}
          <div className="w-32 h-32 bg-contain bg-center bg-no-repeat" 
               style={{backgroundImage: 'url(https://lh3.googleusercontent.com/aida-public/AB6AXuBApGIw09yOgo8-j15QHon6hqERqAymjktcqJ80bY_HBDspVSHNMC7Da_LxSryF1wwfCNXeO7zON9ngWEmku75hzB4vZAfPG5V8zrS0wnRDawT4UW3FDeiD0XORbXGa9h1PmAnQD1ttNsUMk_sb6xlcf2kZuiRmLhLobby1w9i1V9MwdRyGos7_uJib3xcjn9KJ9oX-wt4esfXlsiVoSEeZAX_rfM_9tAbUbWb2wc24_VH0KVkwoOpL6w_kZ-Edo7KoVV-42UHPD-o)'}}>
          </div>
        </div>
        
        {/* Headline */}
        <h1 className="text-[32px] font-extrabold leading-tight text-center tracking-tight mb-2 text-text-primary-light dark:text-text-primary-dark">You sounded great!</h1>
        <p className="text-text-secondary-light dark:text-text-secondary-dark text-center max-w-[280px] leading-relaxed">
          Your pronunciation accuracy was 95% in this session.
        </p>
      </div>

      {/* Stats Grid (XP & Streak) */}
      <div className="grid grid-cols-2 gap-4 px-6 mb-6">
        {/* XP Card */}
        <div className="flex flex-col gap-3 rounded-2xl bg-surface-light dark:bg-surface-dark p-5 items-center text-center shadow-sm border border-transparent dark:border-white/5">
          <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center text-primary">
            <span className="material-symbols-outlined text-[28px] fill-current">bolt</span>
          </div>
          <div>
            <p className="text-3xl font-extrabold leading-none text-primary">+50</p>
            <p className="text-text-secondary-light dark:text-text-secondary-dark text-xs font-bold uppercase tracking-wider mt-1">XP Earned</p>
          </div>
        </div>
        
        {/* Streak Card */}
        <div className="flex flex-col gap-3 rounded-2xl bg-surface-light dark:bg-surface-dark p-5 items-center text-center shadow-sm border border-transparent dark:border-white/5">
          <div className="w-12 h-12 rounded-full bg-accent-orange/10 flex items-center justify-center text-accent-orange">
            <span className="material-symbols-outlined text-[28px]">local_fire_department</span>
          </div>
          <div>
            <p className="text-3xl font-extrabold leading-none text-accent-orange">7 Day</p>
            <p className="text-text-secondary-light dark:text-text-secondary-dark text-xs font-bold uppercase tracking-wider mt-1">Streak</p>
          </div>
        </div>
      </div>

      {/* Confidence Meter Section */}
      <div className="px-6 mb-8">
        <div className="bg-surface-light dark:bg-surface-dark rounded-[2rem] p-6 shadow-sm border border-transparent dark:border-white/5">
          <div className="flex gap-4 justify-between items-end mb-4">
            <div className="flex flex-col gap-1">
              <p className="text-lg font-bold leading-normal text-text-main dark:text-text-primary-dark">Speaking Confidence</p>
              <p className="text-text-secondary-light dark:text-text-secondary-dark text-sm font-medium">Level 4: Conversationalist</p>
            </div>
            <div className="flex items-center gap-1.5 text-primary bg-primary/10 px-3 py-1.5 rounded-full self-start">
              <span className="material-symbols-outlined text-base">trending_up</span>
              <p className="text-xs font-bold leading-none">+2%</p>
            </div>
          </div>
          
          {/* Progress Bar */}
          <div className="relative h-4 w-full rounded-full bg-background-light dark:bg-gray-800 overflow-hidden">
            <div className="absolute top-0 left-0 h-full rounded-full bg-primary" style={{width: '75%'}}></div>
            {/* Shine effect on bar */}
            <div className="absolute top-0 left-0 h-full w-full opacity-20 bg-gradient-to-r from-transparent via-white to-transparent" style={{width: '75%'}}></div>
          </div>
          
          <div className="mt-4 flex gap-3">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-lg bg-background-light dark:bg-background-dark border border-transparent dark:border-white/5">
              <span className="material-symbols-outlined text-primary text-sm">check_circle</span>
              <span className="text-xs font-medium text-text-secondary-light dark:text-text-secondary-dark">"Restaurant"</span>
            </div>
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-lg bg-background-light dark:bg-background-dark border border-transparent dark:border-white/5">
              <span className="material-symbols-outlined text-primary text-sm">check_circle</span>
              <span className="text-xs font-medium text-text-secondary-light dark:text-text-secondary-dark">"Menu"</span>
            </div>
          </div>
        </div>
      </div>

      {/* Action Buttons */}
      <div className="flex flex-col gap-4 px-6 mt-auto">
        <button 
          className="group w-full bg-primary hover:bg-primary/90 active:scale-[0.98] text-white font-bold h-[60px] rounded-full flex items-center justify-center gap-3 shadow-lg shadow-primary/30 transition-all duration-200"
          onClick={handleContinueLearning}
        >
          <span className="text-lg">Continue Learning</span>
          <span className="material-symbols-outlined group-hover:translate-x-1 transition-transform">arrow_forward</span>
        </button>
        <button 
          className="w-full text-text-secondary-light dark:text-text-secondary-dark hover:text-text-primary-light dark:hover:text-text-primary-dark font-semibold h-12 rounded-full flex items-center justify-center transition-colors"
          onClick={handleStopForToday}
        >
          Stop for today
        </button>
      </div>
      
      {/* Space for Fixed Nav */}
      <div className="h-6"></div>
      
      {/* Bottom Navigation Bar */}
      <div className="fixed bottom-0 left-0 w-full bg-surface-light/95 dark:bg-surface-dark/95 backdrop-blur-md border-t border-gray-100 dark:border-white/5 pb-8 pt-2 px-2 flex justify-around items-end z-50 h-[90px]">
        {/* Nav Item: Home */}
        <button 
          className="flex flex-col items-center gap-1 w-16 group text-text-secondary-light dark:text-text-secondary-dark hover:text-primary transition-colors"
          onClick={() => router.push('/home')}
        >
          <span className="material-symbols-outlined text-[28px] group-hover:-translate-y-0.5 transition-transform">home</span>
          <span className="text-[10px] font-bold">Home</span>
        </button>
        
        {/* Nav Item: Speak (Active/Central) */}
        <div className="relative -top-6">
          <button 
            className="flex flex-col items-center justify-center w-[72px] h-[72px] bg-primary rounded-full text-white shadow-xl shadow-primary/40 border-[6px] border-background-light dark:border-background-dark hover:scale-105 transition-transform active:scale-95"
            onClick={() => router.push('/speak')}
          >
            <span className="material-symbols-outlined text-[32px]">mic</span>
          </button>
          <span className="absolute -bottom-5 left-1/2 -translate-x-1/2 text-[10px] font-bold text-primary">Speak</span>
        </div>
        
        {/* Nav Item: Progress */}
        <button 
          className="flex flex-col items-center gap-1 w-16 group text-text-secondary-light dark:text-text-secondary-dark hover:text-primary transition-colors"
          onClick={() => router.push('/progress')}
        >
          <span className="material-symbols-outlined text-[28px] group-hover:-translate-y-0.5 transition-transform">bar_chart</span>
          <span className="text-[10px] font-bold">Progress</span>
        </button>
        
        {/* Nav Item: Profile */}
        <button 
          className="flex flex-col items-center gap-1 w-16 group text-text-secondary-light dark:text-text-secondary-dark hover:text-primary transition-colors"
          onClick={() => router.push('/profile')}
        >
          <span className="material-symbols-outlined text-[28px] group-hover:-translate-y-0.5 transition-transform">person</span>
          <span className="text-[10px] font-bold">Profile</span>
        </button>
      </div>
    </div>
  );
};

export default LessonCompletePage;