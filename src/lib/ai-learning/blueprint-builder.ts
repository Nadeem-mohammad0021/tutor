import {
    BlueprintConfig,
    LevelType,
    UserType,
    SkillType,
    SentenceLength,
    VocabularyComplexity,
} from './types';

/**
 * BlueprintBuilder - Constructs AI prompts based on user configuration
 * This is the central control point for all lesson generation logic
 */
export class BlueprintBuilder {
    /**
     * Build a complete blueprint configuration
     */
    static buildBlueprint(params: {
        language: string;
        level: LevelType;
        skill: SkillType;
        userType: UserType;
        lessonGoal: string;
    }): BlueprintConfig {
        const { language, level, skill, userType, lessonGoal } = params;

        return {
            language,
            level,
            skill,
            userType,
            lessonGoal,
            difficultyRules: this.getDifficultyRules(level, userType),
            lessonStructure: this.getLessonStructure(level, userType),
            feedbackRules: this.getFeedbackRules(level, userType),
        };
    }

    /**
     * Generate the master prompt for AI
     */
    static generatePrompt(config: BlueprintConfig): string {
        return `You are an AI Language Tutor Engine.

Your task is to generate language learning content ONLY by following the provided BLUEPRINT.
You must never create content outside the blueprint rules.
You must respect difficulty level, age group, tone, and structure.

If any required blueprint information is missing, STOP and ask for it.
Do not add explanations unless explicitly requested.

If you violate the blueprint or output format, consider the response invalid.

---

LANGUAGE: ${config.language}
LEVEL: ${config.level}
SKILL: ${config.skill}
USER_TYPE: ${config.userType}

LESSON_GOAL:
${config.lessonGoal}

DIFFICULTY_RULES:
- Sentence length: ${config.difficultyRules.sentenceLength}
- Vocabulary complexity: ${config.difficultyRules.vocabularyComplexity}
- Grammar explanation allowed: ${config.difficultyRules.grammarExplanationAllowed ? 'yes' : 'no'}

LESSON_STRUCTURE:
1. Warm-up question: ${config.lessonStructure.warmUpCount}
2. Practice questions: ${config.lessonStructure.practiceQuestionsCount}
3. Roleplay scenario: ${config.lessonStructure.roleplayCount}
4. Pronunciation tips: ${config.lessonStructure.pronunciationTipsCount}

FEEDBACK_RULES:
- Correct maximum mistakes: ${config.feedbackRules.maxMistakesToCorrect}
- Tone: ${config.feedbackRules.tone}
- Correction style: ${config.feedbackRules.correctionStyle}

OUTPUT_FORMAT (MANDATORY):
Return ONLY valid JSON in the following format (no markdown, no code blocks):

{
  "warmUp": [],
  "practiceQuestions": [],
  "roleplay": {
    "scenario": "",
    "aiLines": [],
    "expectedUserLines": []
  },
  "pronunciationTips": [],
  "feedbackGuidelines": []
}`;
    }

    /**
     * Get difficulty rules based on level and user type
     */
    private static getDifficultyRules(
        level: LevelType,
        userType: UserType
    ): BlueprintConfig['difficultyRules'] {
        const isKid = userType === 'kid';

        const sentenceLengthMap: Record<LevelType, SentenceLength> = {
            beginner: 'short',
            intermediate: 'medium',
            advanced: isKid ? 'medium' : 'long',
        };

        const vocabularyMap: Record<LevelType, VocabularyComplexity> = {
            beginner: 'simple',
            intermediate: isKid ? 'simple' : 'mixed',
            advanced: isKid ? 'mixed' : 'advanced',
        };

        return {
            sentenceLength: sentenceLengthMap[level],
            vocabularyComplexity: vocabularyMap[level],
            grammarExplanationAllowed: !isKid && level !== 'beginner',
        };
    }

    /**
     * Get lesson structure based on level and user type
     */
    private static getLessonStructure(
        level: LevelType,
        userType: UserType
    ): BlueprintConfig['lessonStructure'] {
        const isKid = userType === 'kid';

        if (isKid) {
            return {
                warmUpCount: 1,
                practiceQuestionsCount: 3,
                roleplayCount: 1,
                pronunciationTipsCount: 2,
            };
        }

        const structureMap: Record<LevelType, BlueprintConfig['lessonStructure']> = {
            beginner: {
                warmUpCount: 1,
                practiceQuestionsCount: 3,
                roleplayCount: 1,
                pronunciationTipsCount: 2,
            },
            intermediate: {
                warmUpCount: 1,
                practiceQuestionsCount: 5,
                roleplayCount: 2,
                pronunciationTipsCount: 3,
            },
            advanced: {
                warmUpCount: 2,
                practiceQuestionsCount: 7,
                roleplayCount: 3,
                pronunciationTipsCount: 4,
            },
        };

        return structureMap[level];
    }

    /**
     * Get feedback rules based on level and user type
     */
    private static getFeedbackRules(
        level: LevelType,
        userType: UserType
    ): BlueprintConfig['feedbackRules'] {
        const isKid = userType === 'kid';

        return {
            maxMistakesToCorrect: isKid ? 1 : level === 'beginner' ? 2 : 3,
            tone: isKid ? 'encouraging' : 'neutral',
            correctionStyle: level === 'beginner' || isKid ? 'implicit' : 'explicit',
        };
    }
}
