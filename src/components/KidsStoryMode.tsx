'use client';

import { useState, useEffect } from 'react';
import { useStoryMode } from '@/lib/ai-learning/story-mode/hooks/useStoryMode';
import { RewardSystem } from '@/lib/ai-learning/story-mode';
import ModelViewer3D from '@/components/ModelViewer3D';

/**
 * Kids Story Mode Component
 * Interactive storytelling for language learning
 */
export default function KidsStoryMode() {
    const {
        story,
        currentScene,
        isLoading,
        error,
        avatarReaction,
        progress,
        generateStory,
        nextScene,
        completeScene,
        resetStory,
    } = useStoryMode();

    const [childAge, setChildAge] = useState(6);
    const [language, setLanguage] = useState('Spanish');
    const [showReward, setShowReward] = useState(false);

    // Map avatar reactions to emote animations
    const getAvatarAnimation = () => {
        if (!avatarReaction) return 'None';

        const reactionMap: Record<string, string> = {
            'smile_clap': 'Agree_Gesture',
            'wave_gentle': 'Alert',
            'happy_jump': 'Triple_Combo_Attack',
            'celebration_dance': 'Running',
            'thinking': 'Idle',
            'encouraging_nod': 'Agree_Gesture',
        };

        return reactionMap[avatarReaction] || 'None';
    };

    const handleGenerateStory = async () => {
        await generateStory({
            language,
            childAge,
            level: 'beginner',
            theme: 'animals and colors',
        });
    };

    const handleSceneComplete = (wasCorrect: boolean) => {
        completeScene(wasCorrect);

        // Show reward if story is complete
        if (progress && progress.completedScenes.length + 1 === progress.totalScenes) {
            const reward = RewardSystem.getRewardForCompletion('complete_story');
            if (reward) {
                RewardSystem.unlockReward(reward.id);
                setShowReward(true);
                setTimeout(() => setShowReward(false), 3000);
            }
        }
    };

    const currentSceneData = story?.scenes[currentScene];

    return (
        <div className="min-h-screen bg-gradient-to-b from-purple-900 via-blue-900 to-indigo-900 text-white p-4">
            <div className="max-w-4xl mx-auto">

                {/* Header */}
                <div className="text-center mb-8 pt-8">
                    <h1 className="text-4xl font-black mb-2">📖 Story Time!</h1>
                    <p className="text-purple-200">Learn {language} through fun stories</p>
                </div>

                {/* Reward Popup */}
                {showReward && (
                    <div className="fixed top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 z-50 animate-in zoom-in duration-500">
                        <div className="bg-gradient-to-r from-yellow-400 to-orange-500 rounded-3xl p-8 shadow-2xl text-center">
                            <div className="text-6xl mb-4">🎉</div>
                            <h2 className="text-3xl font-black text-white mb-2">You Did It!</h2>
                            <p className="text-white/90">You earned a new reward!</p>
                        </div>
                    </div>
                )}

                {/* Story Not Started */}
                {!story && !isLoading && (
                    <div className="bg-white/10 rounded-3xl p-8 backdrop-blur-lg border border-white/20">
                        <div className="text-center mb-6">
                            <div className="text-6xl mb-4">🌟</div>
                            <h2 className="text-2xl font-bold mb-4">Ready for a Story?</h2>
                        </div>

                        <div className="space-y-4 max-w-md mx-auto">
                            <div>
                                <label className="block text-sm font-bold mb-2">Your Age</label>
                                <input
                                    type="number"
                                    min="3"
                                    max="12"
                                    value={childAge}
                                    onChange={(e) => setChildAge(Number(e.target.value))}
                                    className="w-full bg-white/20 rounded-xl px-4 py-3 text-2xl text-center font-bold border-2 border-white/30"
                                />
                            </div>

                            <div>
                                <label className="block text-sm font-bold mb-2">Language</label>
                                <select
                                    value={language}
                                    onChange={(e) => setLanguage(e.target.value)}
                                    className="w-full bg-white/20 rounded-xl px-4 py-3 border-2 border-white/30 font-bold"
                                >
                                    <option value="Spanish">Spanish 🇪🇸</option>
                                    <option value="French">French 🇫🇷</option>
                                    <option value="German">German 🇩🇪</option>
                                    <option value="Italian">Italian 🇮🇹</option>
                                </select>
                            </div>

                            <button
                                onClick={handleGenerateStory}
                                className="w-full bg-gradient-to-r from-green-400 to-blue-500 text-white font-black text-xl py-4 rounded-xl hover:scale-105 transition-transform shadow-lg"
                            >
                                Start Story! 🚀
                            </button>
                        </div>
                    </div>
                )}

                {/* Loading */}
                {isLoading && (
                    <div className="bg-white/10 rounded-3xl p-12 backdrop-blur-lg border border-white/20 text-center">
                        <div className="animate-spin text-6xl mb-4">🌀</div>
                        <p className="text-xl font-bold">Creating your story...</p>
                    </div>
                )}

                {/* Error */}
                {error && (
                    <div className="bg-red-500/20 border-2 border-red-500 rounded-2xl p-6 mb-6">
                        <p className="text-red-200 font-bold">Oops! {error}</p>
                        <button
                            onClick={resetStory}
                            className="mt-4 bg-red-500 px-6 py-2 rounded-lg font-bold hover:bg-red-600"
                        >
                            Try Again
                        </button>
                    </div>
                )}

                {/* Story Display */}
                {story && currentSceneData && (
                    <div className="space-y-6">

                        {/* Story Title */}
                        <div className="bg-gradient-to-r from-pink-500 to-purple-500 rounded-2xl p-6 text-center">
                            <h2 className="text-3xl font-black">{story.title}</h2>
                            <p className="text-white/80 mt-2">with {story.character}</p>
                        </div>

                        {/* Progress Bar */}
                        <div className="bg-white/10 rounded-full h-4 overflow-hidden">
                            <div
                                className="bg-gradient-to-r from-green-400 to-blue-500 h-full transition-all duration-500"
                                style={{ width: `${((currentScene + 1) / story.scenes.length) * 100}%` }}
                            />
                        </div>

                        {/* Avatar */}
                        <div className="bg-white/5 rounded-3xl p-6 border border-white/10">
                            <div className="h-64 relative">
                                <ModelViewer3D animation={getAvatarAnimation()} />
                            </div>
                        </div>

                        {/* Scene Content */}
                        <div className="bg-white/10 rounded-3xl p-8 backdrop-blur-lg border border-white/20 space-y-6">

                            {/* Narration */}
                            <div className="bg-blue-500/20 rounded-2xl p-6 border-2 border-blue-400">
                                <p className="text-2xl font-bold text-center">{currentSceneData.narration}</p>
                            </div>

                            {/* AI Dialogue */}
                            <div className="bg-purple-500/20 rounded-2xl p-6 border-2 border-purple-400">
                                <div className="flex items-center gap-3 mb-2">
                                    <div className="text-3xl">{story.character.includes('Cat') ? '🐱' : '🤖'}</div>
                                    <p className="text-sm font-bold text-purple-200">{story.character} says:</p>
                                </div>
                                <p className="text-2xl font-bold">{currentSceneData.aiDialogue}</p>
                            </div>

                            {/* Speaking Prompt */}
                            <div className="bg-green-500/20 rounded-2xl p-6 border-2 border-green-400">
                                <p className="text-sm font-bold text-green-200 mb-2">Your turn to speak:</p>
                                <p className="text-2xl font-bold mb-4">{currentSceneData.prompt}</p>
                                <p className="text-lg text-green-100">Try saying: "{currentSceneData.expectedAnswer}"</p>
                            </div>

                            {/* Action Buttons */}
                            <div className="grid grid-cols-2 gap-4">
                                <button
                                    onClick={() => handleSceneComplete(true)}
                                    className="bg-gradient-to-r from-green-400 to-emerald-500 text-white font-black text-lg py-4 rounded-xl hover:scale-105 transition-transform shadow-lg"
                                >
                                    ✅ I Said It!
                                </button>
                                <button
                                    onClick={() => handleSceneComplete(false)}
                                    className="bg-gradient-to-r from-yellow-400 to-orange-500 text-white font-black text-lg py-4 rounded-xl hover:scale-105 transition-transform shadow-lg"
                                >
                                    🔄 Try Again
                                </button>
                            </div>

                            {/* Encouragement */}
                            <div className="text-center">
                                <p className="text-xl font-bold text-yellow-300">{currentSceneData.encouragement}</p>
                            </div>
                        </div>

                        {/* Navigation */}
                        <div className="flex justify-between items-center">
                            <button
                                onClick={resetStory}
                                className="bg-white/10 px-6 py-3 rounded-lg font-bold hover:bg-white/20 border border-white/20"
                            >
                                ← New Story
                            </button>

                            {currentScene < story.scenes.length - 1 && (
                                <button
                                    onClick={nextScene}
                                    className="bg-gradient-to-r from-blue-500 to-purple-500 px-8 py-3 rounded-lg font-bold hover:scale-105 transition-transform shadow-lg"
                                >
                                    Next Scene →
                                </button>
                            )}

                            {currentScene === story.scenes.length - 1 && (
                                <button
                                    onClick={resetStory}
                                    className="bg-gradient-to-r from-pink-500 to-red-500 px-8 py-3 rounded-lg font-bold hover:scale-105 transition-transform shadow-lg"
                                >
                                    🎉 Finish Story!
                                </button>
                            )}
                        </div>
                    </div>
                )}
            </div>
        </div>
    );
}
