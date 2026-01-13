import { PerformanceAnalyzer } from './performance-analyzer';
import {
    UserPerformanceMetrics,
    AdaptiveLevelConfig,
    LevelNode,
    AdaptiveLevelPath,
    LevelStrategy,
    LessonDepth,
} from './types';

/**
 * AdaptiveLevelGenerator - Creates personalized learning paths
 * AI controls: how many levels, difficulty, pacing, unlocks
 * UI just visualizes what AI decides
 */
export class AdaptiveLevelGenerator {
    /**
     * Generate adaptive level path for user
     */
    static generateLevelPath(
        userId: string,
        language: string,
        performanceMetrics: UserPerformanceMetrics,
        userType: 'kid' | 'adult' = 'adult'
    ): AdaptiveLevelPath {
        // Step 1: Analyze performance
        const analysis = PerformanceAnalyzer.analyzePerformance(performanceMetrics);

        // Step 2: Build strategy config
        const strategy = this.buildStrategy(analysis.recommendedStrategy, userType);

        // Step 3: Generate level nodes
        const levels = this.generateLevels(strategy, language, analysis);

        return {
            userId,
            language,
            currentLevel: 0,
            levels,
            strategy,
            performanceHistory: [performanceMetrics],
            lastUpdated: new Date(),
            nextRecommendation: analysis.suggestedAdjustments[0] || 'Continue learning',
        };
    }

    /**
     * Build adaptive strategy configuration
     */
    private static buildStrategy(
        recommendedStrategy: LevelStrategy,
        userType: 'kid' | 'adult'
    ): AdaptiveLevelConfig {
        const strategies: Record<LevelStrategy, AdaptiveLevelConfig> = {
            accelerated: {
                levelStrategy: 'accelerated',
                totalLevels: 5,
                skipBasics: true,
                extraPracticeLevels: false,
                lessonDepth: 'medium',
                unlockSpeed: 'fast',
                difficultyProgression: 'linear',
                insertRevisionLevels: false,
                mergeSimpleLevels: true,
            },
            standard: {
                levelStrategy: 'standard',
                totalLevels: 8,
                skipBasics: false,
                extraPracticeLevels: false,
                lessonDepth: 'medium',
                unlockSpeed: 'normal',
                difficultyProgression: 'linear',
                insertRevisionLevels: true,
                mergeSimpleLevels: false,
            },
            reinforcement: {
                levelStrategy: 'reinforcement',
                totalLevels: 12,
                skipBasics: false,
                extraPracticeLevels: true,
                lessonDepth: 'deep',
                unlockSpeed: 'slow',
                difficultyProgression: 'plateau',
                insertRevisionLevels: true,
                mergeSimpleLevels: false,
            },
            kids_adaptive: {
                levelStrategy: 'kids_adaptive',
                totalLevels: userType === 'kid' ? 10 : 8,
                skipBasics: false,
                extraPracticeLevels: true,
                lessonDepth: 'shallow',
                unlockSpeed: 'slow',
                difficultyProgression: 'adaptive',
                insertRevisionLevels: false, // Hidden as story chapters
                mergeSimpleLevels: false,
            },
        };

        return strategies[recommendedStrategy];
    }

    /**
     * Generate level nodes based on strategy
     */
    private static generateLevels(
        strategy: AdaptiveLevelConfig,
        language: string,
        analysis: any
    ): LevelNode[] {
        const levels: LevelNode[] = [];
        const baseTopics = this.getBaseTopics(language);

        let levelIndex = 0;

        for (let i = 0; i < strategy.totalLevels; i++) {
            // Skip basics if strategy allows
            if (strategy.skipBasics && i < 2) {
                continue;
            }

            // Calculate difficulty
            const difficulty = this.calculateDifficulty(
                i,
                strategy.totalLevels,
                strategy.difficultyProgression
            );

            // Create main level
            const level = this.createLevelNode(
                levelIndex++,
                baseTopics[i % baseTopics.length],
                difficulty,
                strategy,
                false,
                false
            );

            levels.push(level);

            // Insert practice level if needed
            if (strategy.extraPracticeLevels && (i + 1) % 3 === 0) {
                const practiceLevel = this.createLevelNode(
                    levelIndex++,
                    `${baseTopics[i % baseTopics.length]} Practice`,
                    difficulty - 1,
                    strategy,
                    false,
                    true
                );
                levels.push(practiceLevel);
            }

            // Insert revision level if needed
            if (strategy.insertRevisionLevels && (i + 1) % 4 === 0) {
                const revisionLevel = this.createLevelNode(
                    levelIndex++,
                    'Review & Practice',
                    difficulty,
                    strategy,
                    true,
                    false
                );
                levels.push(revisionLevel);
            }
        }

        // Set first level as current
        if (levels.length > 0) {
            levels[0].status = 'current';
        }

        return levels;
    }

    /**
     * Create a single level node
     */
    private static createLevelNode(
        index: number,
        topic: string,
        difficulty: number,
        strategy: AdaptiveLevelConfig,
        isRevision: boolean,
        isPractice: boolean
    ): LevelNode {
        const lessonCounts: Record<LessonDepth, number> = {
            shallow: 3,
            medium: 5,
            deep: 8,
        };

        const estimatedTimes: Record<LessonDepth, number> = {
            shallow: 10,
            medium: 15,
            deep: 25,
        };

        return {
            id: `level-${index}`,
            title: topic,
            description: this.generateDescription(topic, difficulty, isRevision, isPractice),
            status: index === 0 ? 'current' : 'locked',
            difficulty,
            estimatedTime: estimatedTimes[strategy.lessonDepth],
            requiredScore: this.getRequiredScore(difficulty, strategy),
            lessonCount: lessonCounts[strategy.lessonDepth],
            isRevision,
            isPractice,
            rewards: this.generateRewards(index, difficulty),
            prerequisites: index > 0 ? [`level-${index - 1}`] : [],
        };
    }

    /**
     * Calculate difficulty for a level
     */
    private static calculateDifficulty(
        levelIndex: number,
        totalLevels: number,
        progression: AdaptiveLevelConfig['difficultyProgression']
    ): number {
        if (progression === 'linear') {
            return Math.min(10, Math.floor((levelIndex / totalLevels) * 10) + 1);
        }

        if (progression === 'plateau') {
            // Slower progression
            return Math.min(10, Math.floor((levelIndex / (totalLevels * 1.5)) * 10) + 1);
        }

        // Adaptive: varies based on performance
        return Math.min(10, Math.floor((levelIndex / totalLevels) * 8) + 2);
    }

    /**
     * Get required score to unlock next level
     */
    private static getRequiredScore(
        difficulty: number,
        strategy: AdaptiveLevelConfig
    ): number {
        const baseScore = 70;
        const difficultyBonus = difficulty * 2;
        const strategyModifier = strategy.unlockSpeed === 'fast' ? -10 : strategy.unlockSpeed === 'slow' ? 10 : 0;

        return Math.min(95, Math.max(60, baseScore + difficultyBonus + strategyModifier));
    }

    /**
     * Generate level description
     */
    private static generateDescription(
        topic: string,
        difficulty: number,
        isRevision: boolean,
        isPractice: boolean
    ): string {
        if (isRevision) return `Review everything you've learned so far`;
        if (isPractice) return `Extra practice for ${topic}`;

        const difficultyLabels = [
            'Introduction',
            'Basics',
            'Foundation',
            'Building',
            'Intermediate',
            'Advancing',
            'Advanced',
            'Mastery',
            'Expert',
            'Fluent',
        ];

        return `${difficultyLabels[difficulty - 1]} level for ${topic}`;
    }

    /**
     * Generate rewards for level
     */
    private static generateRewards(index: number, difficulty: number): string[] {
        const rewards: string[] = [];

        if (index % 3 === 0) rewards.push('badge');
        if (difficulty >= 5) rewards.push('achievement');
        if (index % 5 === 0) rewards.push('avatar_item');

        return rewards;
    }

    /**
     * Get base topics for language
     */
    private static getBaseTopics(language: string): string[] {
        return [
            'Greetings & Introductions',
            'Numbers & Counting',
            'Colors & Shapes',
            'Family & Friends',
            'Food & Drinks',
            'Daily Routine',
            'Shopping & Money',
            'Travel & Directions',
            'Weather & Seasons',
            'Hobbies & Interests',
            'Work & School',
            'Health & Body',
        ];
    }

    /**
     * Update level path based on new performance
     */
    static updateLevelPath(
        currentPath: AdaptiveLevelPath,
        newMetrics: UserPerformanceMetrics
    ): AdaptiveLevelPath {
        // Analyze new performance
        const analysis = PerformanceAnalyzer.analyzePerformance(newMetrics);

        // Check if strategy should change
        const shouldChangeStrategy = this.shouldChangeStrategy(
            currentPath.strategy.levelStrategy,
            analysis.recommendedStrategy
        );

        if (shouldChangeStrategy) {
            // Regenerate path with new strategy
            return this.generateLevelPath(
                currentPath.userId,
                currentPath.language,
                newMetrics,
                currentPath.strategy.levelStrategy === 'kids_adaptive' ? 'kid' : 'adult'
            );
        }

        // Just update performance history
        return {
            ...currentPath,
            performanceHistory: [...currentPath.performanceHistory, newMetrics],
            lastUpdated: new Date(),
            nextRecommendation: analysis.suggestedAdjustments[0] || currentPath.nextRecommendation,
        };
    }

    /**
     * Check if strategy should change
     */
    private static shouldChangeStrategy(
        current: LevelStrategy,
        recommended: LevelStrategy
    ): boolean {
        // Don't change kids mode
        if (current === 'kids_adaptive') return false;

        // Significant improvement: upgrade to accelerated
        if (current === 'standard' && recommended === 'accelerated') return true;

        // Struggling: downgrade to reinforcement
        if (current !== 'reinforcement' && recommended === 'reinforcement') return true;

        return false;
    }
}
