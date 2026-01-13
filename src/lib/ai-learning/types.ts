// Type Definitions for AI Language Learning System

export type UserType = 'kid' | 'adult';
export type SkillType = 'speaking' | 'listening' | 'pronunciation';
export type LevelType = 'beginner' | 'intermediate' | 'advanced';
export type FeedbackTone = 'encouraging' | 'neutral';
export type CorrectionStyle = 'implicit' | 'explicit';
export type SentenceLength = 'short' | 'medium' | 'long';
export type VocabularyComplexity = 'simple' | 'mixed' | 'advanced';

export interface BlueprintConfig {
    language: string;
    level: LevelType;
    skill: SkillType;
    userType: UserType;
    lessonGoal: string;
    difficultyRules: {
        sentenceLength: SentenceLength;
        vocabularyComplexity: VocabularyComplexity;
        grammarExplanationAllowed: boolean;
    };
    lessonStructure: {
        warmUpCount: number;
        practiceQuestionsCount: number;
        roleplayCount: number;
        pronunciationTipsCount: number;
    };
    feedbackRules: {
        maxMistakesToCorrect: number;
        tone: FeedbackTone;
        correctionStyle: CorrectionStyle;
    };
}

export interface RoleplayScenario {
    scenario: string;
    aiLines: string[];
    expectedUserLines: string[];
}

export interface GeneratedLesson {
    warmUp: string[];
    practiceQuestions: string[];
    roleplay: RoleplayScenario;
    pronunciationTips: string[];
    feedbackGuidelines: string[];
}

export interface LessonGenerationRequest {
    language: string;
    level: LevelType;
    skill: SkillType;
    userType: UserType;
    lessonGoal: string;
    customConfig?: Partial<BlueprintConfig>;
}

export interface ValidationResult {
    isValid: boolean;
    errors: string[];
    warnings: string[];
}

// Kids Safety Configuration
export interface KidsSafetyConfig {
    maxSentenceLength: number;
    allowedTopics: string[];
    forbiddenWords: string[];
    requireAdultSupervision: boolean;
}
