'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';

const SubscriptionScreen = () => {
  const router = useRouter();
  const [selectedPlan, setSelectedPlan] = useState('monthly');

  const plans = [
    {
      id: 'monthly',
      name: 'Monthly',
      price: '$9.99',
      period: 'month',
      description: 'Perfect for trying out Stitch',
      features: ['Unlimited speaking practice', 'Basic avatar customization', 'Progress tracking', 'Email support'],
      popular: false,
      color: 'from-blue-500 to-cyan-500'
    },
    {
      id: 'yearly',
      name: 'Yearly',
      price: '$79.99',
      period: 'year',
      originalPrice: '$119.88',
      savings: 'Save 33%',
      description: 'Best value for serious learners',
      features: ['Everything in Monthly', 'Advanced avatar customization', 'Priority support', 'Offline mode', 'Export certificates'],
      popular: true,
      color: 'from-purple-500 to-indigo-600'
    },
    {
      id: 'lifetime',
      name: 'Lifetime',
      price: '$199.99',
      period: 'one-time',
      description: 'Learn forever with one payment',
      features: ['Everything in Yearly', 'All future features', 'VIP support', 'Custom AI companion', 'White-label option'],
      popular: false,
      color: 'from-orange-400 to-red-600'
    }
  ];

  return (
    <div className="relative flex min-h-screen w-full flex-col bg-[#0f0c15] text-white overflow-hidden">
      {/* Background Ambience */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden">
        <div className="absolute top-[-10%] left-[30%] w-[600px] h-[600px] bg-purple-600/10 blur-[150px] rounded-full"></div>
        <div className="absolute bottom-[0%] right-[-10%] w-[500px] h-[500px] bg-cyan-600/10 blur-[150px] rounded-full"></div>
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
          <div className="flex items-center gap-2">
            <h1 className="text-2xl font-bold tracking-tight bg-clip-text text-transparent bg-gradient-to-r from-white to-gray-400">Premium</h1>
            <span className="px-2 py-0.5 rounded-full bg-gradient-to-r from-yellow-400 to-orange-500 text-[10px] font-black text-black uppercase tracking-wider">Pro</span>
          </div>
          <p className="text-sm text-gray-500 font-medium">Unlock your full potential</p>
        </div>
      </header>

      {/* Main Content */}
      <main className="flex-1 px-6 pb-24 z-10 max-w-5xl mx-auto w-full">
        <div className="flex flex-col lg:flex-row gap-8">

          {/* Left Column: Value Prop */}
          <div className="lg:w-1/3 space-y-6">
            {/* Current Status */}
            {/* Current Status - REMOVED Free Trial as per request */}
            <div className="hidden lg:block space-y-4">
              <h3 className="font-bold text-gray-300 uppercase text-xs tracking-widest pl-2">Why Go Premium?</h3>
              <ul className="space-y-4">
                {[
                  { icon: 'smart_toy', text: 'Unlimited AI Conversations', color: 'text-purple-400' },
                  { icon: 'record_voice_over', text: 'Advanced Pronunciation Feedback', color: 'text-blue-400' },
                  { icon: 'offline_bolt', text: 'Offline Mode for Travel', color: 'text-yellow-400' },
                  { icon: 'card_membership', text: 'Official Certificates', color: 'text-green-400' },
                ].map((feature, i) => (
                  <li key={i} className="flex items-center gap-4 p-4 rounded-2xl bg-white/5 border border-white/5">
                    <span className={`material-symbols-outlined ${feature.color}`}>{feature.icon}</span>
                    <span className="font-medium text-sm text-gray-300">{feature.text}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* Right Column: Plans */}
          <div className="lg:flex-1 grid grid-cols-1 md:grid-cols-3 lg:grid-cols-1 xl:grid-cols-3 gap-6">
            {plans.map((plan) => (
              <div
                key={plan.id}
                onClick={() => setSelectedPlan(plan.id)}
                className={`
                            relative flex flex-col p-6 rounded-[2rem] border-2 transition-all cursor-pointer overflow-hidden
                            ${selectedPlan === plan.id
                    ? 'border-purple-500 bg-[#1a1625] shadow-[0_0_30px_rgba(168,85,247,0.15)] scale-[1.02]'
                    : 'border-white/5 bg-white/5 hover:bg-white/10 hover:border-white/10'
                  }
                        `}
              >
                {plan.popular && (
                  <div className="absolute top-0 right-0 bg-gradient-to-bl from-purple-500 to-indigo-600 text-white text-[10px] font-bold px-4 py-1.5 rounded-bl-xl uppercase tracking-wider">
                    Most Popular
                  </div>
                )}

                <div className="mb-4">
                  <h3 className="text-lg font-bold text-white">{plan.name}</h3>
                  <p className="text-xs text-gray-400 mt-1 h-8">{plan.description}</p>
                </div>

                <div className="mb-6">
                  <div className="flex items-baseline gap-1">
                    {plan.originalPrice && (
                      <span className="text-sm text-gray-500 line-through decoration-red-500/50 decoration-2">{plan.originalPrice}</span>
                    )}
                    <span className="text-3xl font-black text-white tracking-tight">{plan.price}</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <span className="text-xs text-gray-500 uppercase font-bold">{plan.period === 'one-time' ? 'One-time payment' : `Per ${plan.period}`}</span>
                    {plan.savings && <span className="text-xs font-bold text-green-400 bg-green-400/10 px-2 py-0.5 rounded">{plan.savings}</span>}
                  </div>
                </div>

                <ul className="flex-1 space-y-3 mb-8">
                  {plan.features.slice(0, 4).map((feature, i) => (
                    <li key={i} className="flex items-start gap-3 text-xs text-gray-300">
                      <span className="material-symbols-outlined text-green-400 text-sm shrink-0">check</span>
                      <span className="leading-snug">{feature}</span>
                    </li>
                  ))}
                  {plan.features.length > 4 && (
                    <li className="text-xs text-gray-500 pl-7 font-medium">+ {plan.features.length - 4} more features</li>
                  )}
                </ul>

                <div className={`
                            w-6 h-6 rounded-full border-2 absolute top-6 right-6 flex items-center justify-center transition-colors
                            ${selectedPlan === plan.id ? 'border-purple-500 bg-purple-500' : 'border-gray-600'}
                         `}>
                  {selectedPlan === plan.id && <span className="material-symbols-outlined text-white text-sm font-bold">check</span>}
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Sticky Bottom Bar for Mobile / Floating Action for Desktop */}
        <div className="fixed bottom-0 left-0 w-full p-4 lg:hidden bg-[#0f0c15]/80 backdrop-blur-xl border-t border-white/10 z-50">
          <button className="w-full bg-white text-black font-black py-4 rounded-xl shadow-lg hover:bg-gray-200 transition-colors uppercase tracking-wide text-sm">
            Subscribe to {plans.find(p => p.id === selectedPlan)?.name}
          </button>
        </div>

        {/* Desktop CTA */}
        <div className="hidden lg:flex justify-end mt-8 border-t border-white/5 pt-8">
          <div className="flex items-center gap-6">
            <p className="text-xs text-gray-500 max-w-xs text-right">
              By confirming, you agree to our Terms of Service. Cancel anytime from your account settings.
            </p>
            <button className="bg-white text-black font-black py-4 px-12 rounded-2xl shadow-[0_0_20px_rgba(255,255,255,0.2)] hover:scale-105 transition-all uppercase tracking-wide text-sm">
              Confirm Subscription
            </button>
          </div>
        </div>

      </main>
    </div>
  );
};

export default SubscriptionScreen;
