import {
    UserPerformanceMetrics,
    PerformanceAnalysis,
    LevelStrategy,
} from './types';

/**
 * PerformanceAnalyzer - Evaluates user performance and recommends learning strategy
 * This is the "brain" that decides how the learning path should adapt
 */
export class PerformanceAnalyzer {
    /**
     * Analyze user performance and recommend strategy
     */
    static analyzePerformance(metrics: UserPerformanceMetrics): PerformanceAnalysis {
        const scores = {
            speed: this.scoreSpeed(metrics.speakingSpeed),
            fluency: this.scoreFluency(metrics.pauseFrequency),
            pronunciation: metrics.pronunciationScore,
            grammar: this.scoreGrammar(metrics.grammarErrorCount),
            confidence: metrics.confidenceRating,
            consistency: this.scoreConsistency(metrics.previousLevelRetries),
        };

        const overallScore = Object.values(scores).reduce((sum, score) => sum + score, 0) / Object.keys(scores).length;

        const strengths = this.identifyStrengths(scores);
        const weaknesses = this.identifyWeaknesses(scores);
        const recommendedStrategy = this.recommendStrategy(overallScore, scores);
        const confidenceLevel = this.assessConfidence(scores.confidence, scores.consistency);
        const suggestedAdjustments = this.generateAdjustments(scores, recommendedStrategy);

        return {
            overallScore,
            strengths,
            weaknesses,
            recommendedStrategy,
            suggestedAdjustments,
            confidenceLevel,
        };
    }

    /**
     * Score speaking speed (words per minute)
     */
    private static scoreSpeed(wpm: number): number {
        // Optimal: 100-150 wpm for language learners
        if (wpm >= 100 && wpm <= 150) return 100;
        if (wpm >= 80 && wpm < 100) return 80;
        if (wpm >= 60 && wpm < 80) return 60;
        if (wpm < 60) return 40;
        if (wpm > 150) return 70; // Too fast might indicate rushing
        return 50;
    }

    /**
     * Score fluency based on pause frequency
     */
    private static scoreFluency(pausesPerMinute: number): number {
        // Fewer pauses = better fluency
        if (pausesPerMinute <= 2) return 100;
        if (pausesPerMinute <= 4) return 80;
        if (pausesPerMinute <= 6) return 60;
        if (pausesPerMinute <= 8) return 40;
        return 20;
    }

    /**
     * Score grammar based on error count
     */
    private static scoreGrammar(errorCount: number): number {
        if (errorCount === 0) return 100;
        if (errorCount <= 2) return 85;
        if (errorCount <= 4) return 70;
        if (errorCount <= 6) return 50;
        return 30;
    }

    /**
     * Score consistency based on retries
     */
    private static scoreConsistency(retries: number): number {
        if (retries === 0) return 100;
        if (retries === 1) return 80;
        if (retries === 2) return 60;
        if (retries <= 4) return 40;
        return 20;
    }

    /**
     * Identify user strengths
     */
    private static identifyStrengths(scores: Record<string, number>): string[] {
        const strengths: string[] = [];
        if (scores.pronunciation >= 80) strengths.push('Excellent pronunciation');
        if (scores.speed >= 80) strengths.push('Good speaking pace');
        if (scores.fluency >= 80) strengths.push('Fluent speech');
        if (scores.grammar >= 80) strengths.push('Strong grammar');
        if (scores.confidence >= 80) strengths.push('High confidence');
        return strengths;
    }

    /**
     * Identify user weaknesses
     */
    private static identifyWeaknesses(scores: Record<string, number>): string[] {
        const weaknesses: string[] = [];
        if (scores.pronunciation < 60) weaknesses.push('Pronunciation needs practice');
        if (scores.speed < 60) weaknesses.push('Speaking speed could improve');
        if (scores.fluency < 60) weaknesses.push('Reduce hesitations');
        if (scores.grammar < 60) weaknesses.push('Grammar practice needed');
        if (scores.confidence < 60) weaknesses.push('Build confidence');
        return weaknesses;
    }

    /**
     * Recommend learning strategy based on performance
     */
    private static recommendStrategy(
        overallScore: number,
        scores: Record<string, number>
    ): LevelStrategy {
        // High performers: accelerated path
        if (overallScore >= 85 && scores.consistency >= 80) {
            return 'accelerated';
        }

        // Struggling learners: reinforcement
        if (overallScore < 60 || scores.consistency < 50) {
            return 'reinforcement';
        }

        // Kids or low confidence: adaptive kids mode
        if (scores.confidence < 50) {
            return 'kids_adaptive';
        }

        // Default: standard progression
        return 'standard';
    }

    /**
     * Assess confidence level
     */
    private static assessConfidence(
        confidenceScore: number,
        consistencyScore: number
    ): 'low' | 'medium' | 'high' {
        const avg = (confidenceScore + consistencyScore) / 2;
        if (avg >= 75) return 'high';
        if (avg >= 50) return 'medium';
        return 'low';
    }

    /**
     * Generate specific adjustment recommendations
     */
    private static generateAdjustments(
        scores: Record<string, number>,
        strategy: LevelStrategy
    ): string[] {
        const adjustments: string[] = [];

        if (strategy === 'accelerated') {
            adjustments.push('Skip basic pronunciation drills');
            adjustments.push('Merge simple grammar levels');
            adjustments.push('Unlock levels faster');
        }

        if (strategy === 'reinforcement') {
            adjustments.push('Add extra practice levels');
            adjustments.push('Insert revision checkpoints');
            adjustments.push('Slow down progression');
            adjustments.push('Increase lesson depth');
        }

        if (scores.pronunciation < 60) {
            adjustments.push('Focus on pronunciation exercises');
        }

        if (scores.grammar < 60) {
            adjustments.push('Add grammar reinforcement');
        }

        if (scores.fluency < 60) {
            adjustments.push('Practice speaking without pauses');
        }

        return adjustments;
    }
}
