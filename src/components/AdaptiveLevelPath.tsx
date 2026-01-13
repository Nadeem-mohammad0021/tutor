'use client';

import { useAdaptiveLevels } from '@/lib/ai-learning/adaptive/hooks/useAdaptiveLevels';
import { LevelNode } from '@/lib/ai-learning/adaptive/types';
import { useAppContext } from '@/context/AppContext';
import { useEffect, useRef, useState } from 'react';
import { useRouter } from 'next/navigation';

/**
 * AdaptiveLevelPath - "Candy Crush" Style
 * Visual representation of personalized learning journey with winding path and game elements.
 */
export default function AdaptiveLevelPath({ targetLanguage }: { targetLanguage?: string }) {
    const { levelPath, currentLevel, completeLevel, unlockNextLevel, generatePath } = useAdaptiveLevels();
    const { state } = useAppContext();
    const router = useRouter();
    const containerRef = useRef<HTMLDivElement>(null);

    // Ensure path exists and matches language
    useEffect(() => {
        const langToUse = targetLanguage || state.user?.targetLanguage || 'Spanish';

        // If no path OR path exists but for wrong language, generate/load new one
        if (!levelPath || levelPath.language !== langToUse) {
            generatePath(
                state.user?.id || 'default-user',
                langToUse,
                {
                    speakingSpeed: 120,
                    pauseFrequency: 0,
                    pronunciationScore: 0,
                    grammarErrorCount: 0,
                    confidenceRating: 50,
                    sessionCompletionTime: 0,
                    previousLevelRetries: 0,
                    averageResponseTime: 0
                }
            );
        }
    }, [levelPath, generatePath, state.user, targetLanguage]);

    // Navigate to Speak Page
    const handleStartLevel = (level: LevelNode) => {
        if (level.status === 'locked') return;

        const params = new URLSearchParams({
            levelId: level.id,
            topic: level.title,
            difficulty: level.difficulty.toString(),
            lang: levelPath?.language || targetLanguage || 'Spanish'
        });
        router.push(`/speak?${params.toString()}`);
    };

    if (!levelPath) {
        return (
            <div className="flex flex-col items-center justify-center p-12 text-white space-y-4">
                <div className="w-12 h-12 border-4 border-yellow-400 border-t-transparent rounded-full animate-spin"></div>
                <p className="text-yellow-200 font-bold animate-pulse text-lg">Designing your adventure...</p>
            </div>
        );
    }

    // Helper: Calculate zig-zag positions
    // We'll oscillate left and right
    const getLevelPosition = (index: number) => {
        const amplitude = 80; // Distance from center
        const verticalSpacing = 160;
        const x = Math.sin(index) * amplitude;
        const y = index * verticalSpacing;
        return { x, y };
    };

    // Render SVG Path connecting nodes
    const renderPath = () => {
        let pathD = "";

        levelPath.levels.forEach((_, index) => {
            if (index === 0) return;

            const prev = getLevelPosition(index - 1);
            const curr = getLevelPosition(index);

            // Adjust for container center (handled by CSS translation usually, but for SVG path we assume 0,0 is center of top node basically)
            // Actually, let's map these to actual coordinates relative to SVG container width
            // Assuming container width 300px, center 150

            const pX = 150 + prev.x;
            const pY = prev.y + 40; // +40 to start from bottom of node

            const cX = 150 + curr.x;
            const cY = curr.y - 40; // -40 to end at top of node

            if (index === 1) {
                pathD += `M ${pX} ${pY}`;
            }

            // Curve control points
            const cp1X = pX;
            const cp1Y = pY + 60;
            const cp2X = cX;
            const cp2Y = cY - 60;

            pathD += ` C ${cp1X} ${cp1Y}, ${cp2X} ${cp2Y}, ${cX} ${cY}`;
        });

        // Add line to start
        const startPos = getLevelPosition(0);
        pathD = `M ${150 + startPos.x} ${startPos.y} ` + pathD.substring(pathD.indexOf('C'));

        // Actually, let's just redraw loop correctly
        pathD = "";
        for (let i = 0; i < levelPath.levels.length - 1; i++) {
            const current = getLevelPosition(i);
            const next = getLevelPosition(i + 1);

            const x1 = 150 + current.x;
            const y1 = current.y;
            const x2 = 150 + next.x;
            const y2 = next.y;

            if (i === 0) pathD += `M ${x1} ${y1} `;

            pathD += `L ${x2} ${y2} `; // Simple linear for now to ensure connectivity, or strict Bezier below involves nice curves
        }

        // Better Weighted Bezier
        pathD = "";
        levelPath.levels.forEach((l, i) => {
            if (i === levelPath.levels.length - 1) return;
            const curr = getLevelPosition(i);
            const next = getLevelPosition(i + 1);
            const x1 = 150 + curr.x;
            const y1 = curr.y; // Centered vertically in node slot
            const x2 = 150 + next.x;
            const y2 = next.y;

            if (i === 0) pathD += `M ${x1} ${y1} `;

            // Control points for smooth S-curve
            pathD += `C ${x1} ${y1 + 80}, ${x2} ${y2 - 80}, ${x2} ${y2} `;
        });

        return (
            <svg className="absolute top-0 left-0 w-full h-full pointer-events-none overflow-visible z-0" style={{ height: `${levelPath.levels.length * 160}px` }}>
                {/* Outer Glow Path */}
                <path d={pathD} fill="none" stroke="rgba(255,255,255,0.2)" strokeWidth="20" strokeLinecap="round" />
                {/* Inner Dashed Path */}
                <path d={pathD} fill="none" stroke="#eab308" strokeWidth="6" strokeDasharray="15 15" strokeLinecap="round" className="animate-pulse" />
            </svg>
        );
    };

    return (
        <div className="min-h-screen bg-transparent p-4 pb-32">

            {/* Game Header */}
            <div className="sticky top-20 z-40 flex justify-center mb-12">
                <div className="bg-gradient-to-r from-purple-600 to-indigo-600 border-b-4 border-indigo-900 rounded-2xl px-8 py-3 shadow-[0_10px_0_rgb(30,27,75)] active:shadow-none active:translate-y-[10px] transition-all flex items-center gap-3">
                    <span className="text-2xl">👑</span>
                    <div>
                        <h1 className="text-xl font-black text-white uppercase tracking-wider text-shadow-sm">{levelPath.language} Saga</h1>
                        <p className="text-xs text-indigo-200 font-bold uppercase tracking-widest text-center">Level {currentLevel?.difficulty || 1}</p>
                    </div>
                </div>
            </div>

            <div className="relative max-w-[300px] mx-auto min-h-[1000px]" ref={containerRef}>

                {renderPath()}

                {/* Nodes */}
                {levelPath.levels.map((level, index) => {
                    const pos = getLevelPosition(index);
                    const isLocked = level.status === 'locked';
                    const isCurrent = level.status === 'current';
                    const isCompleted = level.status === 'completed' || level.status === 'perfect';
                    const isPerfect = level.status === 'perfect';

                    return (
                        <div
                            key={level.id}
                            className={`absolute w-full flex justify-center z-10 transition-all duration-500`}
                            style={{ top: `${pos.y}px`, transform: `translateX(${pos.x}px)` }}
                        >
                            <div className="relative group">
                                {/* Stars for completed levels */}
                                {(isCompleted || isPerfect) && (
                                    <div className="absolute -top-6 left-1/2 -translate-x-1/2 flex gap-1 animate-in zoom-in duration-300 delay-200">
                                        <span className="text-xl drop-shadow-md text-yellow-400">★</span>
                                        {isPerfect && <span className="text-2xl drop-shadow-md text-yellow-400 -mt-2">★</span>}
                                        <span className="text-xl drop-shadow-md text-yellow-400">★</span>
                                    </div>
                                )}

                                {/* Main Button Node */}
                                <button
                                    onClick={() => handleStartLevel(level)}
                                    disabled={isLocked}
                                    className={`
                                        w-20 h-20 rounded-[2rem] flex items-center justify-center
                                        transition-all duration-300 select-none
                                        ${isCurrent
                                            ? 'bg-gradient-to-b from-green-400 to-green-600 shadow-[0_8px_0_#15803d] translate-y-[-4px] animate-bounce-gentle'
                                            : isLocked
                                                ? 'bg-gray-700 shadow-[0_6px_0_#374151] grayscale opacity-80'
                                                : 'bg-gradient-to-b from-yellow-400 to-orange-500 shadow-[0_6px_0_#b45309]'
                                        }
                                        active:translate-y-[4px] active:shadow-none
                                    `}
                                >
                                    <div className="w-16 h-16 rounded-[1.5rem] border-2 border-white/20 flex items-center justify-center">
                                        {isLocked ? (
                                            <span className="material-symbols-outlined text-3xl text-gray-400">lock</span>
                                        ) : isCurrent ? (
                                            <span className="material-symbols-outlined text-4xl text-white drop-shadow-md">play_arrow</span>
                                        ) : (
                                            <span className="text-3xl font-black text-white drop-shadow-sm">{index + 1}</span>
                                        )}
                                    </div>
                                </button>

                                {/* Label tooltip */}
                                {isCurrent && (
                                    <div className="absolute top-24 left-1/2 -translate-x-1/2 bg-white text-black font-bold px-4 py-2 rounded-xl shadow-xl whitespace-nowrap z-20 animate-in fade-in slide-in-from-top-2">
                                        {level.title}
                                        <div className="absolute -top-2 left-1/2 -translate-x-1/2 w-4 h-4 bg-white rotate-45"></div>
                                    </div>
                                )}
                            </div>
                        </div>
                    );
                })}
            </div>

            <style jsx global>{`
                @keyframes bounce-gentle {
                    0%, 100% { transform: translateY(-4px); }
                    50% { transform: translateY(0); }
                }
                .animate-bounce-gentle {
                    animation: bounce-gentle 2s infinite ease-in-out;
                }
                .text-shadow-sm {
                   text-shadow: 0 2px 0 rgba(0,0,0,0.2); 
                }
            `}</style>
        </div>
    );
}
