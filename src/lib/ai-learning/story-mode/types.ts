// Kids Story Mode Type Definitions

export interface StoryScene {
    scene: number;
    narration: string;
    aiDialogue: string;
    prompt: string;
    expectedAnswer: string;
    encouragement: string;
}

export interface GeneratedStory {
    title: string;
    character: string;
    scenes: StoryScene[];
}

export interface StoryGenerationRequest {
    language: string;
    childAge: number;
    level: 'beginner' | 'intermediate';
    theme?: string; // Optional: 'animals', 'colors', 'family', etc.
}

export interface StoryProgress {
    storyId: string;
    currentScene: number;
    completedScenes: number[];
    totalScenes: number;
    startedAt: Date;
    completedAt?: Date;
    rewardsEarned: string[];
}

export interface StoryValidationResult {
    isValid: boolean;
    errors: string[];
    warnings: string[];
    safetyScore: number; // 0-100
}

// Avatar reaction types for story mode
export type StoryAvatarReaction =
    | 'smile_clap'
    | 'wave_gentle'
    | 'happy_jump'
    | 'celebration_dance'
    | 'thinking'
    | 'encouraging_nod';

// Reward types
export interface StoryReward {
    id: string;
    type: 'hat' | 'dress' | 'emote' | 'pet' | 'accessory';
    name: string;
    icon: string;
    unlockCondition: 'complete_story' | 'perfect_scene' | 'streak_3';
}
