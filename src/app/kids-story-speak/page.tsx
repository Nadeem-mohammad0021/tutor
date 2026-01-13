'use client';

import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';

const KidsStorySpeakScreen = () => {
  const router = useRouter();
  const [currentPhrase, setCurrentPhrase] = useState(0);
  const [isRecording, setIsRecording] = useState(false);
  const [showFeedback, setShowFeedback] = useState(false);

  const storyPhrases = [
    { text: "Hello!", translation: "¡Hola!", emoji: "👋" },
    { text: "My name is Alex", translation: "Me llamo Alex", emoji: "👦" },
    { text: "I like animals", translation: "Me gustan los animales", emoji: "🐾" },
    { text: "The lion is big", translation: "El león es grande", emoji: "🦁" },
    { text: "Thank you!", translation: "¡Gracias!", emoji: "🙏" }
  ];

  const handleRecord = () => {
    setIsRecording(true);
    // Simulate recording for 3 seconds
    setTimeout(() => {
      setIsRecording(false);
      setShowFeedback(true);
      setTimeout(() => setShowFeedback(false), 3000);
    }, 3000);
  };

  const nextPhrase = () => {
    if (currentPhrase < storyPhrases.length - 1) {
      setCurrentPhrase(currentPhrase + 1);
    } else {
      router.push('/kids-rewards');
    }
  };

  return (
    <div className="relative min-h-screen bg-gradient-to-b from-purple-100 via-pink-50 to-blue-100">
      {/* Header */}
      <header className="flex items-center justify-between p-4 md:p-5 pt-8">
        <button
          onClick={() => router.back()}
          className="w-10 h-10 bg-white/80 backdrop-blur-sm rounded-full flex items-center justify-center shadow-md"
        >
          <span className="material-symbols-outlined text-purple-600">arrow_back</span>
        </button>
        <div className="text-center">
          <h1 className="text-lg font-bold text-purple-800">Zoo Adventure</h1>
          <p className="text-sm text-purple-600">{currentPhrase + 1} of {storyPhrases.length}</p>
        </div>
        <div className="w-10"></div>
      </header>

      {/* Progress Bar */}
      <div className="px-4 md:px-5 mb-6">
        <div className="w-full bg-white/60 rounded-full h-3">
          <div
            className="bg-gradient-to-r from-purple-400 to-pink-400 h-3 rounded-full transition-all duration-500"
            style={{ width: `${((currentPhrase + 1) / storyPhrases.length) * 100}%` }}
          ></div>
        </div>
      </div>

      {/* Main Content */}
      <main className="px-4 md:px-5 pb-24 flex flex-col items-center">
        {/* Story Character */}
        <div className="mb-8">
          <div className="w-48 h-48 bg-white/90 backdrop-blur-sm rounded-3xl shadow-xl flex items-center justify-center">
            <div className="text-8xl animate-bounce">
              {storyPhrases[currentPhrase]?.emoji}
            </div>
          </div>
        </div>

        {/* Phrase to Speak */}
        <div className="bg-white/90 backdrop-blur-sm rounded-3xl p-8 shadow-xl mb-8 text-center max-w-md">
          <h2 className="text-3xl font-bold text-purple-800 mb-4">
            {storyPhrases[currentPhrase]?.text}
          </h2>
          <p className="text-xl text-pink-600 font-semibold">
            {storyPhrases[currentPhrase]?.translation}
          </p>
        </div>

        {/* Recording Button */}
        <div className="mb-8">
          <button
            onClick={handleRecord}
            disabled={isRecording}
            className={`w-24 h-24 rounded-full shadow-2xl transition-all ${isRecording
                ? 'bg-red-500 animate-pulse scale-110'
                : 'bg-gradient-to-r from-green-400 to-blue-500 hover:scale-105 active:scale-95'
              }`}
          >
            <span className={`material-symbols-outlined text-3xl text-white ${isRecording ? 'animate-pulse' : ''
              }`}>
              {isRecording ? 'mic' : 'mic_none'}
            </span>
          </button>
          <p className="text-center mt-4 text-purple-700 font-semibold">
            {isRecording ? 'Listening...' : 'Tap to speak!'}
          </p>
        </div>

        {/* Feedback */}
        {showFeedback && (
          <div className="bg-green-100 border-2 border-green-300 rounded-2xl p-6 mb-8 text-center animate-bounce">
            <div className="text-4xl mb-2">🎉</div>
            <p className="text-green-700 font-bold">Great job!</p>
            <p className="text-green-600 text-sm">You earned a star! ⭐</p>
          </div>
        )}

        {/* Navigation */}
        <div className="flex gap-4">
          <button
            onClick={() => setCurrentPhrase(Math.max(0, currentPhrase - 1))}
            disabled={currentPhrase === 0}
            className="px-6 py-3 bg-white/80 backdrop-blur-sm rounded-2xl font-bold text-purple-700 disabled:opacity-50 disabled:cursor-not-allowed hover:bg-white transition-colors"
          >
            ← Back
          </button>
          <button
            onClick={nextPhrase}
            className="px-6 py-3 bg-gradient-to-r from-purple-500 to-pink-500 text-white rounded-2xl font-bold hover:from-purple-600 hover:to-pink-600 transition-all active:scale-95"
          >
            {currentPhrase === storyPhrases.length - 1 ? 'Finish! 🎉' : 'Next →'}
          </button>
        </div>
      </main>
    </div>
  );
};

export default KidsStorySpeakScreen;
