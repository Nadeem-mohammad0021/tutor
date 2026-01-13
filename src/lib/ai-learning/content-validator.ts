import { GeneratedLesson, ValidationResult, KidsSafetyConfig } from './types';

/**
 * ContentValidator - Validates AI-generated content for safety and structure
 */
export class ContentValidator {
    private static readonly KIDS_SAFETY_CONFIG: KidsSafetyConfig = {
        maxSentenceLength: 50,
        allowedTopics: [
            'greetings',
            'family',
            'colors',
            'numbers',
            'animals',
            'food',
            'school',
            'hobbies',
            'weather',
            'daily routine',
        ],
        forbiddenWords: [
            // Add language-specific forbidden words here
            'violence',
            'weapon',
            'scary',
            'dangerous',
        ],
        requireAdultSupervision: true,
    };

    /**
     * Validate generated lesson structure and content
     */
    static validateLesson(
        lesson: any,
        isKid: boolean = false
    ): ValidationResult {
        const errors: string[] = [];
        const warnings: string[] = [];

        // Structure validation
        if (!lesson || typeof lesson !== 'object') {
            errors.push('Invalid lesson format: must be an object');
            return { isValid: false, errors, warnings };
        }

        // Required fields
        const requiredFields = [
            'warmUp',
            'practiceQuestions',
            'roleplay',
            'pronunciationTips',
            'feedbackGuidelines',
        ];

        for (const field of requiredFields) {
            if (!(field in lesson)) {
                errors.push(`Missing required field: ${field}`);
            }
        }

        // Array validations
        if (!Array.isArray(lesson.warmUp)) {
            errors.push('warmUp must be an array');
        }
        if (!Array.isArray(lesson.practiceQuestions)) {
            errors.push('practiceQuestions must be an array');
        }
        if (!Array.isArray(lesson.pronunciationTips)) {
            errors.push('pronunciationTips must be an array');
        }
        if (!Array.isArray(lesson.feedbackGuidelines)) {
            errors.push('feedbackGuidelines must be an array');
        }

        // Roleplay validation
        if (!lesson.roleplay || typeof lesson.roleplay !== 'object') {
            errors.push('roleplay must be an object');
        } else {
            if (!lesson.roleplay.scenario) {
                errors.push('roleplay.scenario is required');
            }
            if (!Array.isArray(lesson.roleplay.aiLines)) {
                errors.push('roleplay.aiLines must be an array');
            }
            if (!Array.isArray(lesson.roleplay.expectedUserLines)) {
                errors.push('roleplay.expectedUserLines must be an array');
            }
        }

        // Kids safety validation
        if (isKid && errors.length === 0) {
            const safetyResult = this.validateKidsSafety(lesson);
            errors.push(...safetyResult.errors);
            warnings.push(...safetyResult.warnings);
        }

        return {
            isValid: errors.length === 0,
            errors,
            warnings,
        };
    }

    /**
     * Validate content for kids safety
     */
    private static validateKidsSafety(lesson: GeneratedLesson): ValidationResult {
        const errors: string[] = [];
        const warnings: string[] = [];

        // Check all text content
        const allContent = [
            ...lesson.warmUp,
            ...lesson.practiceQuestions,
            lesson.roleplay.scenario,
            ...lesson.roleplay.aiLines,
            ...lesson.roleplay.expectedUserLines,
            ...lesson.pronunciationTips,
            ...lesson.feedbackGuidelines,
        ];

        for (const content of allContent) {
            // Sentence length check
            if (content.length > this.KIDS_SAFETY_CONFIG.maxSentenceLength) {
                warnings.push(
                    `Sentence too long for kids: "${content.substring(0, 30)}..."`
                );
            }

            // Forbidden words check
            const lowerContent = content.toLowerCase();
            for (const word of this.KIDS_SAFETY_CONFIG.forbiddenWords) {
                if (lowerContent.includes(word.toLowerCase())) {
                    errors.push(`Forbidden word detected for kids: "${word}"`);
                }
            }
        }

        return { isValid: errors.length === 0, errors, warnings };
    }

    /**
     * Parse and validate JSON response from AI
     */
    static parseAndValidate(
        response: string,
        isKid: boolean = false
    ): { lesson: GeneratedLesson | null; validation: ValidationResult } {
        try {
            // Remove markdown code blocks if present
            let cleanResponse = response.trim();
            if (cleanResponse.startsWith('```')) {
                cleanResponse = cleanResponse
                    .replace(/^```json\s*/, '')
                    .replace(/^```\s*/, '')
                    .replace(/```\s*$/, '')
                    .trim();
            }

            const parsed = JSON.parse(cleanResponse);
            const validation = this.validateLesson(parsed, isKid);

            if (validation.isValid) {
                return {
                    lesson: parsed as GeneratedLesson,
                    validation,
                };
            }

            return { lesson: null, validation };
        } catch (error) {
            return {
                lesson: null,
                validation: {
                    isValid: false,
                    errors: [`JSON parsing failed: ${error instanceof Error ? error.message : 'Unknown error'}`],
                    warnings: [],
                },
            };
        }
    }
}
