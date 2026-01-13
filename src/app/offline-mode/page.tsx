'use client';

import { useRouter } from 'next/navigation';
import { useState, useEffect } from 'react';

const OfflineModeScreen = () => {
  const router = useRouter();
  const [isOnline, setIsOnline] = useState(false);

  useEffect(() => {
    // Check connection status
    const checkOnline = () => {
      setIsOnline(navigator.onLine);
    };

    checkOnline();
    window.addEventListener('online', checkOnline);
    window.addEventListener('offline', checkOnline);

    return () => {
      window.removeEventListener('online', checkOnline);
      window.removeEventListener('offline', checkOnline);
    };
  }, []);

  const offlineLessons = [
    {
      id: 'basic_greetings',
      title: 'Basic Greetings',
      description: 'Hello, goodbye, thank you',
      duration: '5 min',
      difficulty: 'Beginner',
      icon: '👋'
    },
    {
      id: 'numbers',
      title: 'Numbers 1-20',
      description: 'Count in Spanish',
      duration: '8 min',
      difficulty: 'Beginner',
      icon: '🔢'
    },
    {
      id: 'family',
      title: 'Family Members',
      description: 'Learn family vocabulary',
      duration: '6 min',
      difficulty: 'Beginner',
      icon: '👨‍👩‍👧'
    },
    {
      id: 'colors',
      title: 'Colors & Shapes',
      description: 'Basic colors and forms',
      duration: '7 min',
      difficulty: 'Beginner',
      icon: '🌈'
    }
  ];

  return (
    <div className="relative min-h-screen bg-gradient-to-b from-blue-50 via-indigo-50 to-purple-50">
      {/* Header */}
      <header className="flex items-center justify-between p-4 md:p-5 pt-8">
        <button
          onClick={() => router.back()}
          className="w-10 h-10 bg-white/80 backdrop-blur-sm rounded-full flex items-center justify-center shadow-md"
        >
          <span className="material-symbols-outlined text-blue-600">arrow_back</span>
        </button>
        <div className="text-center">
          <h1 className="text-xl font-bold text-blue-800">Offline Mode</h1>
          <div className={`inline-flex items-center gap-2 px-3 py-1 rounded-full text-sm font-semibold ${
            isOnline ? 'bg-green-100 text-green-700' : 'bg-orange-100 text-orange-700'
          }`}>
            <div className={`w-2 h-2 rounded-full ${isOnline ? 'bg-green-500' : 'bg-orange-500'}`}></div>
            {isOnline ? 'Online' : 'Offline'}
          </div>
        </div>
        <button
          onClick={() => window.location.reload()}
          className="w-10 h-10 bg-white/80 backdrop-blur-sm rounded-full flex items-center justify-center shadow-md"
        >
          <span className="material-symbols-outlined text-blue-600">refresh</span>
        </button>
      </header>

      {/* Connection Status */}
      <section className="px-4 md:px-5 mb-6">
        <div className={`rounded-2xl p-6 shadow-lg ${
          isOnline
            ? 'bg-green-50 border border-green-200'
            : 'bg-orange-50 border border-orange-200'
        }`}>
          <div className="flex items-center gap-4">
            <div className={`w-12 h-12 rounded-full flex items-center justify-center ${
              isOnline ? 'bg-green-100' : 'bg-orange-100'
            }`}>
              <span className="material-symbols-outlined text-2xl">
                {isOnline ? 'wifi' : 'wifi_off'}
              </span>
            </div>
            <div>
              <h3 className={`font-bold text-lg ${isOnline ? 'text-green-800' : 'text-orange-800'}`}>
                {isOnline ? 'Back Online!' : 'Offline Mode Active'}
              </h3>
              <p className={`text-sm ${isOnline ? 'text-green-600' : 'text-orange-600'}`}>
                {isOnline
                  ? 'All features are available. You can sync your progress.'
                  : 'Continue learning with downloaded content. Progress will sync when online.'
                }
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Offline Lessons */}
      <main className="px-4 md:px-5 pb-24">
        <section className="mb-8">
          <h2 className="text-xl font-bold text-blue-800 mb-4">Available Offline</h2>

          <div className="space-y-4">
            {offlineLessons.map((lesson) => (
              <div
                key={lesson.id}
                className="bg-white/90 backdrop-blur-sm rounded-2xl p-5 shadow-lg hover:shadow-xl transition-all cursor-pointer"
              >
                <div className="flex items-center gap-4">
                  <div className="text-3xl">{lesson.icon}</div>
                  <div className="flex-1">
                    <div className="flex items-center justify-between mb-1">
                      <h3 className="font-bold text-lg text-blue-800">{lesson.title}</h3>
                      <span className="text-sm font-semibold text-blue-600 bg-blue-100 px-2 py-1 rounded-full">
                        {lesson.difficulty}
                      </span>
                    </div>
                    <p className="text-blue-600 text-sm mb-2">{lesson.description}</p>
                    <div className="flex items-center gap-4 text-xs text-blue-500">
                      <span className="flex items-center gap-1">
                        <span className="material-symbols-outlined text-sm">schedule</span>
                        {lesson.duration}
                      </span>
                      <span className="flex items-center gap-1">
                        <span className="material-symbols-outlined text-sm">download_done</span>
                        Downloaded
                      </span>
                    </div>
                  </div>
                  <button className="w-12 h-12 bg-blue-500 text-white rounded-full flex items-center justify-center hover:bg-blue-600 transition-colors">
                    <span className="material-symbols-outlined">play_arrow</span>
                  </button>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Offline Features */}
        <section className="mb-8">
          <h2 className="text-xl font-bold text-blue-800 mb-4">Offline Features</h2>

          <div className="grid grid-cols-2 gap-4">
            <div className="bg-white/90 backdrop-blur-sm rounded-2xl p-4 shadow-lg text-center">
              <div className="w-12 h-12 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-3">
                <span className="material-symbols-outlined text-green-600">mic</span>
              </div>
              <h3 className="font-bold text-blue-800 text-sm">Voice Practice</h3>
              <p className="text-blue-600 text-xs mt-1">Practice pronunciation</p>
            </div>

            <div className="bg-white/90 backdrop-blur-sm rounded-2xl p-4 shadow-lg text-center">
              <div className="w-12 h-12 bg-purple-100 rounded-full flex items-center justify-center mx-auto mb-3">
                <span className="material-symbols-outlined text-purple-600">school</span>
              </div>
              <h3 className="font-bold text-blue-800 text-sm">Vocabulary</h3>
              <p className="text-blue-600 text-xs mt-1">Learn new words</p>
            </div>

            <div className="bg-white/90 backdrop-blur-sm rounded-2xl p-4 shadow-lg text-center">
              <div className="w-12 h-12 bg-orange-100 rounded-full flex items-center justify-center mx-auto mb-3">
                <span className="material-symbols-outlined text-orange-600">quiz</span>
              </div>
              <h3 className="font-bold text-blue-800 text-sm">Quizzes</h3>
              <p className="text-blue-600 text-xs mt-1">Test your knowledge</p>
            </div>

            <div className="bg-white/90 backdrop-blur-sm rounded-2xl p-4 shadow-lg text-center">
              <div className="w-12 h-12 bg-pink-100 rounded-full flex items-center justify-center mx-auto mb-3">
                <span className="material-symbols-outlined text-pink-600">auto_stories</span>
              </div>
              <h3 className="font-bold text-blue-800 text-sm">Stories</h3>
              <p className="text-blue-600 text-xs mt-1">Interactive reading</p>
            </div>
          </div>
        </section>

        {/* Sync Status */}
        <section className="mb-8">
          <div className="bg-white/90 backdrop-blur-sm rounded-2xl p-6 shadow-lg">
            <div className="flex items-center justify-between mb-4">
              <h3 className="font-bold text-blue-800">Sync Status</h3>
              <span className="text-sm text-blue-600 bg-blue-100 px-3 py-1 rounded-full">
                Last synced: 2h ago
              </span>
            </div>

            <div className="space-y-3">
              <div className="flex items-center justify-between">
                <span className="text-sm text-blue-700">Progress data</span>
                <span className="text-green-600 text-sm font-semibold">Synced</span>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-sm text-blue-700">Audio recordings</span>
                <span className="text-orange-600 text-sm font-semibold">Pending (3)</span>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-sm text-blue-700">Certificates</span>
                <span className="text-green-600 text-sm font-semibold">Synced</span>
              </div>
            </div>

            {isOnline && (
              <button className="w-full mt-4 bg-blue-500 text-white font-semibold py-3 px-4 rounded-xl hover:bg-blue-600 transition-colors">
                Sync Now
              </button>
            )}
          </div>
        </section>

        {/* Back to Home */}
        <section>
          <button
            onClick={() => router.push('/home')}
            className="w-full bg-gradient-to-r from-blue-500 to-indigo-600 text-white font-bold py-4 px-6 rounded-2xl shadow-lg hover:shadow-xl transition-all active:scale-95"
          >
            Back to Home
          </button>
        </section>
      </main>
    </div>
  );
};

export default OfflineModeScreen;
