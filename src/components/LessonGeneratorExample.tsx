'use client';

import { useState } from 'react';
import { useLessonGenerator } from '@/lib/ai-learning/hooks/useLessonGenerator';
import { LevelType, SkillType, UserType } from '@/lib/ai-learning';

/**
 * Example component showing how to use the AI Learning System
 * This can be integrated into your /speak page or used as a standalone lesson generator
 */
export default function LessonGeneratorExample() {
    const { lesson, isLoading, error, generateLesson, validation } = useLessonGenerator();

    const [config, setConfig] = useState({
        language: 'Spanish',
        level: 'beginner' as LevelType,
        skill: 'speaking' as SkillType,
        userType: 'adult' as UserType,
        lessonGoal: 'Basic greetings and self-introduction',
    });

    const handleGenerate = async () => {
        await generateLesson(config);
    };

    return (
        <div className="min-h-screen bg-[#0f0c15] text-white p-8">
            <div className="max-w-4xl mx-auto">
                <h1 className="text-3xl font-bold mb-8">AI Lesson Generator</h1>

                {/* Configuration Form */}
                <div className="bg-white/5 rounded-2xl p-6 mb-6 space-y-4">
                    <div>
                        <label className="block text-sm font-bold mb-2">Language</label>
                        <input
                            type="text"
                            value={config.language}
                            onChange={(e) => setConfig({ ...config, language: e.target.value })}
                            className="w-full bg-white/10 rounded-lg px-4 py-2 border border-white/20"
                        />
                    </div>

                    <div className="grid grid-cols-3 gap-4">
                        <div>
                            <label className="block text-sm font-bold mb-2">Level</label>
                            <select
                                value={config.level}
                                onChange={(e) => setConfig({ ...config, level: e.target.value as LevelType })}
                                className="w-full bg-white/10 rounded-lg px-4 py-2 border border-white/20"
                            >
                                <option value="beginner">Beginner</option>
                                <option value="intermediate">Intermediate</option>
                                <option value="advanced">Advanced</option>
                            </select>
                        </div>

                        <div>
                            <label className="block text-sm font-bold mb-2">Skill</label>
                            <select
                                value={config.skill}
                                onChange={(e) => setConfig({ ...config, skill: e.target.value as SkillType })}
                                className="w-full bg-white/10 rounded-lg px-4 py-2 border border-white/20"
                            >
                                <option value="speaking">Speaking</option>
                                <option value="listening">Listening</option>
                                <option value="pronunciation">Pronunciation</option>
                            </select>
                        </div>

                        <div>
                            <label className="block text-sm font-bold mb-2">User Type</label>
                            <select
                                value={config.userType}
                                onChange={(e) => setConfig({ ...config, userType: e.target.value as UserType })}
                                className="w-full bg-white/10 rounded-lg px-4 py-2 border border-white/20"
                            >
                                <option value="adult">Adult</option>
                                <option value="kid">Kid</option>
                            </select>
                        </div>
                    </div>

                    <div>
                        <label className="block text-sm font-bold mb-2">Lesson Goal</label>
                        <textarea
                            value={config.lessonGoal}
                            onChange={(e) => setConfig({ ...config, lessonGoal: e.target.value })}
                            className="w-full bg-white/10 rounded-lg px-4 py-2 border border-white/20 h-20"
                            placeholder="What should this lesson teach?"
                        />
                    </div>

                    <button
                        onClick={handleGenerate}
                        disabled={isLoading}
                        className="w-full bg-gradient-to-r from-purple-500 to-indigo-600 text-white font-bold py-3 rounded-lg hover:opacity-90 transition-opacity disabled:opacity-50"
                    >
                        {isLoading ? 'Generating...' : 'Generate Lesson'}
                    </button>
                </div>

                {/* Error Display */}
                {error && (
                    <div className="bg-red-500/10 border border-red-500/20 rounded-lg p-4 mb-6">
                        <p className="text-red-400 font-bold">Error: {error}</p>
                    </div>
                )}

                {/* Validation Warnings */}
                {validation && validation.warnings.length > 0 && (
                    <div className="bg-yellow-500/10 border border-yellow-500/20 rounded-lg p-4 mb-6">
                        <p className="text-yellow-400 font-bold mb-2">Warnings:</p>
                        <ul className="list-disc list-inside text-yellow-300 text-sm">
                            {validation.warnings.map((warning, i) => (
                                <li key={i}>{warning}</li>
                            ))}
                        </ul>
                    </div>
                )}

                {/* Generated Lesson Display */}
                {lesson && (
                    <div className="space-y-6">
                        {/* Warm Up */}
                        <div className="bg-white/5 rounded-2xl p-6">
                            <h2 className="text-xl font-bold mb-4 text-purple-400">🔥 Warm Up</h2>
                            <div className="space-y-2">
                                {lesson.warmUp.map((question, i) => (
                                    <div key={i} className="bg-white/5 rounded-lg p-3">
                                        <p className="text-lg">{question}</p>
                                    </div>
                                ))}
                            </div>
                        </div>

                        {/* Practice Questions */}
                        <div className="bg-white/5 rounded-2xl p-6">
                            <h2 className="text-xl font-bold mb-4 text-blue-400">💪 Practice Questions</h2>
                            <div className="space-y-2">
                                {lesson.practiceQuestions.map((question, i) => (
                                    <div key={i} className="bg-white/5 rounded-lg p-3">
                                        <span className="text-blue-300 font-bold mr-2">{i + 1}.</span>
                                        <span>{question}</span>
                                    </div>
                                ))}
                            </div>
                        </div>

                        {/* Roleplay */}
                        <div className="bg-white/5 rounded-2xl p-6">
                            <h2 className="text-xl font-bold mb-4 text-green-400">🎭 Roleplay</h2>
                            <div className="bg-white/5 rounded-lg p-4 mb-4">
                                <p className="text-sm text-gray-400 mb-2">Scenario:</p>
                                <p className="text-lg">{lesson.roleplay.scenario}</p>
                            </div>
                            <div className="grid grid-cols-2 gap-4">
                                <div>
                                    <p className="text-sm text-gray-400 mb-2">AI Lines:</p>
                                    {lesson.roleplay.aiLines.map((line, i) => (
                                        <div key={i} className="bg-purple-500/10 rounded-lg p-2 mb-2">
                                            <p className="text-sm">{line}</p>
                                        </div>
                                    ))}
                                </div>
                                <div>
                                    <p className="text-sm text-gray-400 mb-2">Your Lines:</p>
                                    {lesson.roleplay.expectedUserLines.map((line, i) => (
                                        <div key={i} className="bg-indigo-500/10 rounded-lg p-2 mb-2">
                                            <p className="text-sm">{line}</p>
                                        </div>
                                    ))}
                                </div>
                            </div>
                        </div>

                        {/* Pronunciation Tips */}
                        <div className="bg-white/5 rounded-2xl p-6">
                            <h2 className="text-xl font-bold mb-4 text-orange-400">🗣️ Pronunciation Tips</h2>
                            <div className="space-y-2">
                                {lesson.pronunciationTips.map((tip, i) => (
                                    <div key={i} className="bg-white/5 rounded-lg p-3 flex items-start gap-3">
                                        <span className="text-orange-400 font-bold">{i + 1}.</span>
                                        <p>{tip}</p>
                                    </div>
                                ))}
                            </div>
                        </div>

                        {/* Feedback Guidelines */}
                        <div className="bg-white/5 rounded-2xl p-6">
                            <h2 className="text-xl font-bold mb-4 text-pink-400">📝 Feedback Guidelines</h2>
                            <div className="space-y-2">
                                {lesson.feedbackGuidelines.map((guideline, i) => (
                                    <div key={i} className="bg-white/5 rounded-lg p-3">
                                        <p className="text-sm text-gray-300">{guideline}</p>
                                    </div>
                                ))}
                            </div>
                        </div>
                    </div>
                )}
            </div>
        </div>
    );
}
