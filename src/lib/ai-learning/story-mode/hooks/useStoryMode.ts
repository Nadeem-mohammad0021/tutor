'use client';

import { useState, useCallback } from 'react';
import {
    storyGenerator,
    StoryGenerationRequest,
    GeneratedStory,
    StoryValidationResult,
    StoryProgress,
    StoryAvatarReaction,
} from '@/lib/ai-learning/story-mode';

interface UseStoryModeReturn {
    story: GeneratedStory | null;
    validation: StoryValidationResult | null;
    progress: StoryProgress | null;
    currentScene: number;
    isLoading: boolean;
    error: string | null;
    avatarReaction: StoryAvatarReaction | null;

    // Actions
    generateStory: (request: StoryGenerationRequest) => Promise<void>;
    nextScene: () => void;
    previousScene: () => void;
    completeScene: (wasCorrect: boolean) => void;
    resetStory: () => void;
}

/**
 * React hook for Kids Story Mode
 * 
 * Usage:
 * const { story, currentScene, nextScene, generateStory } = useStoryMode();
 * 
 * await generateStory({
 *   language: 'Spanish',
 *   childAge: 6,
 *   level: 'beginner',
 *   theme: 'animals'
 * });
 */
export function useStoryMode(): UseStoryModeReturn {
    const [story, setStory] = useState<GeneratedStory | null>(null);
    const [validation, setValidation] = useState<StoryValidationResult | null>(null);
    const [progress, setProgress] = useState<StoryProgress | null>(null);
    const [currentScene, setCurrentScene] = useState(0);
    const [isLoading, setIsLoading] = useState(false);
    const [error, setError] = useState<string | null>(null);
    const [avatarReaction, setAvatarReaction] = useState<StoryAvatarReaction | null>(null);

    const generateStory = useCallback(async (request: StoryGenerationRequest) => {
        setIsLoading(true);
        setError(null);

        try {
            const result = await storyGenerator.generateStory(request);

            setStory(result.story);
            setValidation(result.validation);

            if (result.story && result.validation.isValid) {
                // Initialize progress
                setProgress({
                    storyId: `story-${Date.now()}`,
                    currentScene: 0,
                    completedScenes: [],
                    totalScenes: result.story.scenes.length,
                    startedAt: new Date(),
                    rewardsEarned: [],
                });
                setCurrentScene(0);
                setAvatarReaction('smile_clap');
            } else {
                setError(result.validation.errors.join(', '));
            }
        } catch (err) {
            const errorMessage = err instanceof Error ? err.message : 'Unknown error';
            setError(errorMessage);
            setStory(null);
        } finally {
            setIsLoading(false);
        }
    }, []);

    const nextScene = useCallback(() => {
        if (!story || currentScene >= story.scenes.length - 1) return;
        setCurrentScene(prev => prev + 1);
        setAvatarReaction('encouraging_nod');
    }, [story, currentScene]);

    const previousScene = useCallback(() => {
        if (currentScene <= 0) return;
        setCurrentScene(prev => prev - 1);
    }, [currentScene]);

    const completeScene = useCallback((wasCorrect: boolean) => {
        if (!progress || !story) return;

        const newCompletedScenes = [...progress.completedScenes, currentScene];
        const isStoryComplete = newCompletedScenes.length === story.scenes.length;

        setProgress({
            ...progress,
            completedScenes: newCompletedScenes,
            completedAt: isStoryComplete ? new Date() : undefined,
            rewardsEarned: isStoryComplete
                ? [...progress.rewardsEarned, 'story_complete_badge']
                : progress.rewardsEarned,
        });

        // Set avatar reaction
        if (isStoryComplete) {
            setAvatarReaction('celebration_dance');
        } else if (wasCorrect) {
            setAvatarReaction('happy_jump');
        } else {
            setAvatarReaction('wave_gentle');
        }

        // Save progress to localStorage
        if (typeof window !== 'undefined') {
            const allProgress = JSON.parse(localStorage.getItem('story-progress') || '[]');
            localStorage.setItem('story-progress', JSON.stringify([...allProgress, progress]));
        }
    }, [progress, story, currentScene]);

    const resetStory = useCallback(() => {
        setStory(null);
        setValidation(null);
        setProgress(null);
        setCurrentScene(0);
        setError(null);
        setAvatarReaction(null);
    }, []);

    return {
        story,
        validation,
        progress,
        currentScene,
        isLoading,
        error,
        avatarReaction,
        generateStory,
        nextScene,
        previousScene,
        completeScene,
        resetStory,
    };
}
