'use client';

import { useRouter } from 'next/navigation';
import { useState } from 'react';

const ErrorRetryScreen = () => {
  const router = useRouter();
  const [retryCount, setRetryCount] = useState(0);

  const handleRetry = () => {
    setRetryCount(retryCount + 1);
    // Simulate retry logic
    setTimeout(() => {
      if (retryCount < 2) {
        // Show success after a few retries
        router.back();
      }
    }, 2000);
  };

  const handleContactSupport = () => {
    // In a real app, this would open email or support chat
    alert('Support contact would open here');
  };

  return (
    <div className="relative min-h-screen bg-gradient-to-b from-red-50 via-orange-50 to-yellow-50 flex items-center justify-center p-4">
      <div className="max-w-md w-full">
        {/* Error Icon */}
        <div className="text-center mb-8">
          <div className="w-24 h-24 bg-red-100 rounded-full flex items-center justify-center mx-auto mb-6 shadow-lg">
            <span className="material-symbols-outlined text-4xl text-red-600">error_outline</span>
          </div>

          <h1 className="text-3xl font-bold text-red-800 mb-4">Oops! Something went wrong</h1>
          <p className="text-red-700 text-lg font-medium mb-2">We encountered an error</p>
          <p className="text-red-600 text-sm">
            Don't worry, this happens sometimes. Let's try to fix it.
          </p>
        </div>

        {/* Error Details */}
        <div className="bg-white/90 backdrop-blur-sm rounded-2xl p-6 shadow-lg mb-6">
          <h3 className="font-bold text-red-800 mb-3">What happened?</h3>
          <div className="space-y-2 text-sm text-red-700">
            <div className="flex items-center gap-2">
              <span className="material-symbols-outlined text-red-500 text-sm">info</span>
              <span>Connection to our servers was interrupted</span>
            </div>
            <div className="flex items-center gap-2">
              <span className="material-symbols-outlined text-red-500 text-sm">info</span>
              <span>Your progress is safely saved locally</span>
            </div>
            <div className="flex items-center gap-2">
              <span className="material-symbols-outlined text-red-500 text-sm">info</span>
              <span>Error Code: NET_001</span>
            </div>
          </div>
        </div>

        {/* Action Buttons */}
        <div className="space-y-4 mb-8">
          <button
            onClick={handleRetry}
            className="w-full bg-gradient-to-r from-blue-500 to-indigo-600 text-white font-bold py-4 px-6 rounded-2xl shadow-lg hover:shadow-xl transition-all active:scale-95 flex items-center justify-center gap-2"
          >
            <span className="material-symbols-outlined">refresh</span>
            Try Again {retryCount > 0 && `(${retryCount})`}
          </button>

          <button
            onClick={() => router.push('/offline-mode')}
            className="w-full bg-orange-500 text-white font-bold py-4 px-6 rounded-2xl shadow-lg hover:bg-orange-600 transition-all active:scale-95 flex items-center justify-center gap-2"
          >
            <span className="material-symbols-outlined">wifi_off</span>
            Continue Offline
          </button>
        </div>

        {/* Help Options */}
        <div className="bg-white/90 backdrop-blur-sm rounded-2xl p-6 shadow-lg mb-6">
          <h3 className="font-bold text-red-800 mb-4">Need Help?</h3>

          <div className="space-y-3">
            <button
              onClick={handleContactSupport}
              className="w-full flex items-center gap-3 p-3 rounded-xl hover:bg-red-50 transition-colors text-left"
            >
              <div className="w-10 h-10 bg-red-100 rounded-full flex items-center justify-center">
                <span className="material-symbols-outlined text-red-600">support</span>
              </div>
              <div>
                <div className="font-semibold text-red-800">Contact Support</div>
                <div className="text-sm text-red-600">Get help from our team</div>
              </div>
            </button>

            <button
              onClick={() => router.push('/home')}
              className="w-full flex items-center gap-3 p-3 rounded-xl hover:bg-red-50 transition-colors text-left"
            >
              <div className="w-10 h-10 bg-red-100 rounded-full flex items-center justify-center">
                <span className="material-symbols-outlined text-red-600">home</span>
              </div>
              <div>
                <div className="font-semibold text-red-800">Go Home</div>
                <div className="text-sm text-red-600">Return to the main screen</div>
              </div>
            </button>
          </div>
        </div>

        {/* Fun Message */}
        <div className="text-center">
          <div className="inline-flex items-center gap-2 bg-white/80 backdrop-blur-sm px-4 py-2 rounded-full shadow-md">
            <span className="text-2xl">😊</span>
            <span className="text-red-700 font-semibold text-sm">Everything will be okay!</span>
          </div>
        </div>

        {/* Loading State */}
        {retryCount > 0 && retryCount < 3 && (
          <div className="fixed inset-0 bg-black/50 backdrop-blur-sm flex items-center justify-center z-50">
            <div className="bg-white rounded-2xl p-8 shadow-2xl text-center">
              <div className="animate-spin w-12 h-12 border-4 border-blue-500 border-t-transparent rounded-full mx-auto mb-4"></div>
              <p className="text-blue-800 font-semibold">Trying to reconnect...</p>
              <p className="text-blue-600 text-sm mt-1">Please wait</p>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default ErrorRetryScreen;
