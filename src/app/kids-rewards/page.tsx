'use client';

import { useRouter } from 'next/navigation';

const KidsRewardsScreen = () => {
  const router = useRouter();

  const rewards = [
    {
      id: 'sticker',
      name: 'Animal Sticker Pack',
      description: '20 cute animal stickers',
      cost: 5,
      emoji: '🐯',
      unlocked: true
    },
    {
      id: 'badge',
      name: 'Speaking Champion Badge',
      description: 'Show off your skills!',
      cost: 10,
      emoji: '🏆',
      unlocked: true
    },
    {
      id: 'character',
      name: 'Super Hero Avatar',
      description: 'Unlock a new character',
      cost: 15,
      emoji: '🦸',
      unlocked: false
    },
    {
      id: 'song',
      name: 'Learning Song',
      description: 'Fun educational music',
      cost: 8,
      emoji: '🎵',
      unlocked: true
    }
  ];

  const currentStars = 12;

  return (
    <div className="relative min-h-screen bg-gradient-to-b from-yellow-100 via-orange-50 to-pink-100">
      {/* Header */}
      <header className="flex items-center justify-between p-4 md:p-5 pt-8">
        <button
          onClick={() => router.back()}
          className="w-10 h-10 bg-white/80 backdrop-blur-sm rounded-full flex items-center justify-center shadow-md"
        >
          <span className="material-symbols-outlined text-orange-600">arrow_back</span>
        </button>
        <div className="text-center">
          <h1 className="text-2xl font-bold text-orange-800">Your Rewards</h1>
          <div className="flex items-center justify-center gap-1 mt-1">
            <span className="text-3xl">⭐</span>
            <span className="text-xl font-bold text-orange-700">{currentStars} Stars</span>
          </div>
        </div>
        <div className="w-10"></div>
      </header>

      {/* Main Content */}
      <main className="px-4 md:px-5 pb-24">
        {/* Stars Display */}
        <section className="mb-8">
          <div className="bg-white/90 backdrop-blur-sm rounded-3xl p-6 shadow-xl text-center">
            <h2 className="text-xl font-bold text-orange-800 mb-4">Star Collection</h2>
            <div className="flex justify-center gap-2 mb-4">
              {[...Array(20)].map((_, i) => (
                <span
                  key={i}
                  className={`text-2xl ${i < currentStars ? 'text-yellow-400' : 'text-gray-300'}`}
                >
                  ⭐
                </span>
              ))}
            </div>
            <p className="text-orange-700 font-semibold">
              {20 - currentStars} more stars to fill your collection!
            </p>
          </div>
        </section>

        {/* Rewards Shop */}
        <section className="mb-8">
          <h2 className="text-xl font-bold text-orange-800 mb-4">Rewards Shop</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {rewards.map((reward) => (
              <div
                key={reward.id}
                className={`bg-white/90 backdrop-blur-sm rounded-2xl p-6 shadow-lg border-2 ${
                  reward.unlocked
                    ? 'border-green-300 bg-green-50/50'
                    : currentStars >= reward.cost
                    ? 'border-orange-300 hover:border-orange-400 cursor-pointer'
                    : 'border-gray-300 opacity-60'
                }`}
              >
                <div className="flex items-center gap-4 mb-3">
                  <div className="text-4xl">{reward.emoji}</div>
                  <div className="flex-1">
                    <h3 className="font-bold text-lg text-orange-800">{reward.name}</h3>
                    <p className="text-sm text-orange-600">{reward.description}</p>
                  </div>
                </div>

                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-1">
                    <span className="text-lg">⭐</span>
                    <span className="font-bold text-orange-700">{reward.cost}</span>
                  </div>

                  {reward.unlocked ? (
                    <div className="bg-green-100 text-green-700 px-3 py-1 rounded-full text-sm font-bold">
                      ✓ Unlocked
                    </div>
                  ) : currentStars >= reward.cost ? (
                    <button className="bg-orange-500 text-white px-4 py-2 rounded-full text-sm font-bold hover:bg-orange-600 transition-colors">
                      Redeem
                    </button>
                  ) : (
                    <div className="bg-gray-200 text-gray-500 px-3 py-1 rounded-full text-sm font-bold">
                      Need {reward.cost - currentStars} more
                    </div>
                  )}
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Achievement Streak */}
        <section className="mb-8">
          <div className="bg-gradient-to-r from-purple-400 to-pink-400 rounded-2xl p-6 shadow-xl text-white">
            <h2 className="text-xl font-bold mb-4">Achievement Streak</h2>
            <div className="flex items-center justify-center gap-2 mb-4">
              {[...Array(7)].map((_, i) => (
                <div
                  key={i}
                  className={`w-8 h-8 rounded-full flex items-center justify-center text-sm font-bold ${
                    i < 5 ? 'bg-yellow-300 text-orange-700' : 'bg-white/30 text-white'
                  }`}
                >
                  {i < 5 ? '✓' : i + 1}
                </div>
              ))}
            </div>
            <p className="text-center font-semibold">5 days in a row! Keep it up! 🎉</p>
          </div>
        </section>

        {/* Back to Learning */}
        <section>
          <button
            onClick={() => router.push('/kids-home')}
            className="w-full bg-gradient-to-r from-green-400 to-blue-500 text-white font-bold py-4 px-6 rounded-2xl shadow-lg hover:shadow-xl transition-all active:scale-95"
          >
            Continue Learning →
          </button>
        </section>
      </main>
    </div>
  );
};

export default KidsRewardsScreen;
