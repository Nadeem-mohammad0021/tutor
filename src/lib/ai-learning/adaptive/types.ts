// Adaptive Learning System - Type Definitions

export type LevelStrategy = 'accelerated' | 'standard' | 'reinforcement' | 'kids_adaptive';
export type LessonDepth = 'shallow' | 'medium' | 'deep';
export type LevelStatus = 'locked' | 'current' | 'completed' | 'perfect';

export interface UserPerformanceMetrics {
    speakingSpeed: number; // words per minute
    pauseFrequency: number; // pauses per minute
    pronunciationScore: number; // 0-100
    grammarErrorCount: number;
    confidenceRating: number; // 0-100
    sessionCompletionTime: number; // minutes
    previousLevelRetries: number;
    averageResponseTime: number; // seconds
}

export interface AdaptiveLevelConfig {
    levelStrategy: LevelStrategy;
    totalLevels: number;
    skipBasics: boolean;
    extraPracticeLevels: boolean;
    lessonDepth: LessonDepth;
    unlockSpeed: 'fast' | 'normal' | 'slow';
    difficultyProgression: 'linear' | 'adaptive' | 'plateau';
    insertRevisionLevels: boolean;
    mergeSimpleLevels: boolean;
}

export interface LevelNode {
    id: string;
    title: string;
    description: string;
    status: LevelStatus;
    difficulty: number; // 1-10
    estimatedTime: number; // minutes
    requiredScore: number; // 0-100 to unlock next
    lessonCount: number;
    isRevision: boolean;
    isPractice: boolean;
    rewards: string[];
    prerequisites: string[];
}

export interface AdaptiveLevelPath {
    userId: string;
    language: string;
    currentLevel: number;
    levels: LevelNode[];
    strategy: AdaptiveLevelConfig;
    performanceHistory: UserPerformanceMetrics[];
    lastUpdated: Date;
    nextRecommendation: string;
}

export interface PerformanceAnalysis {
    overallScore: number; // 0-100
    strengths: string[];
    weaknesses: string[];
    recommendedStrategy: LevelStrategy;
    suggestedAdjustments: string[];
    confidenceLevel: 'low' | 'medium' | 'high';
}
