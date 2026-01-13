'use client';

import { useState, useCallback, useEffect } from 'react';
import { AdaptiveLevelGenerator } from '../level-generator';
import {
    AdaptiveLevelPath,
    UserPerformanceMetrics,
    LevelNode,
} from '../types';

interface UseAdaptiveLevelsReturn {
    levelPath: AdaptiveLevelPath | null;
    currentLevel: LevelNode | null;
    isLoading: boolean;
    error: string | null;

    // Actions
    generatePath: (userId: string, language: string, metrics: UserPerformanceMetrics, userType?: 'kid' | 'adult') => void;
    updatePerformance: (metrics: UserPerformanceMetrics) => void;
    completeLevel: (levelId: string, score: number) => void;
    unlockNextLevel: () => void;
    loadPath: (userId: string, language: string) => boolean;
}

/**
 * React hook for adaptive level system
 * 
 * Usage:
 * const { levelPath, generatePath, completeLevel } = useAdaptiveLevels();
 * 
 * generatePath('user123', 'Spanish', performanceMetrics);
 */
export function useAdaptiveLevels(): UseAdaptiveLevelsReturn {
    const [levelPath, setLevelPath] = useState<AdaptiveLevelPath | null>(null);
    const [isLoading, setIsLoading] = useState(false);
    const [error, setError] = useState<string | null>(null);

    const currentLevel = levelPath?.levels.find(l => l.status === 'current') || null;

    // Load path from storage
    const loadPath = useCallback((userId: string, language: string) => {
        if (typeof window !== 'undefined') {
            const saved = localStorage.getItem(`level-path-${userId}-${language}`);
            if (saved) {
                try {
                    const parsed = JSON.parse(saved);
                    // Verify it matches requested language (double check)
                    if (parsed.language === language) {
                        setLevelPath(parsed);
                        return true;
                    }
                } catch (err) {
                    console.error('Failed to load saved level path:', err);
                }
            }
        }
        return false;
    }, []);

    const generatePath = useCallback((
        userId: string,
        language: string,
        metrics: UserPerformanceMetrics,
        userType: 'kid' | 'adult' = 'adult'
    ) => {
        setIsLoading(true);
        setError(null);

        // Try to load existing first
        if (loadPath(userId, language)) {
            setIsLoading(false);
            return;
        }

        try {
            const path = AdaptiveLevelGenerator.generateLevelPath(
                userId,
                language,
                metrics,
                userType
            );

            setLevelPath(path);

            if (typeof window !== 'undefined') {
                localStorage.setItem(`level-path-${userId}-${language}`, JSON.stringify(path));
            }
        } catch (err) {
            setError(err instanceof Error ? err.message : 'Failed to generate level path');
        } finally {
            setIsLoading(false);
        }
    }, [loadPath]);

    const updatePersistence = (path: AdaptiveLevelPath) => {
        if (typeof window !== 'undefined') {
            localStorage.setItem(`level-path-${path.userId}-${path.language}`, JSON.stringify(path));
        }
    };

    const updatePerformance = useCallback((metrics: UserPerformanceMetrics) => {
        if (!levelPath) return;

        try {
            const updatedPath = AdaptiveLevelGenerator.updateLevelPath(levelPath, metrics);
            setLevelPath(updatedPath);
            updatePersistence(updatedPath);
        } catch (err) {
            setError(err instanceof Error ? err.message : 'Failed to update performance');
        }
    }, [levelPath]);

    const completeLevel = useCallback((levelId: string, score: number) => {
        if (!levelPath) return;

        const updatedLevels = levelPath.levels.map(level => {
            if (level.id === levelId) {
                return {
                    ...level,
                    status: score >= level.requiredScore ? ('perfect' as const) : ('completed' as const),
                };
            }
            return level;
        });

        const updatedPath = {
            ...levelPath,
            levels: updatedLevels,
            currentLevel: levelPath.currentLevel + 1,
        };

        setLevelPath(updatedPath);
        updatePersistence(updatedPath);
    }, [levelPath]);

    const unlockNextLevel = useCallback(() => {
        if (!levelPath) return;

        const currentIndex = levelPath.levels.findIndex(l => l.status === 'current');
        if (currentIndex === -1 || currentIndex >= levelPath.levels.length - 1) return;

        const updatedLevels = levelPath.levels.map((level, index) => {
            if (index === currentIndex) {
                return { ...level, status: 'completed' as const };
            }
            if (index === currentIndex + 1) {
                return { ...level, status: 'current' as const };
            }
            return level;
        });

        const updatedPath = {
            ...levelPath,
            levels: updatedLevels,
            currentLevel: currentIndex + 1,
        };

        setLevelPath(updatedPath);
        updatePersistence(updatedPath);
    }, [levelPath]);

    return {
        levelPath,
        currentLevel,
        isLoading,
        error,
        generatePath,
        updatePerformance,
        completeLevel,
        unlockNextLevel,
        loadPath
    };
}
