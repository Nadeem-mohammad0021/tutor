import { GeneratedStory, StoryValidationResult } from './types';

/**
 * StoryValidator - Validates AI-generated stories for kids safety
 * CRITICAL: This ensures NO inappropriate content reaches children
 */
export class StoryValidator {
    // Hard safety constraints
    private static readonly MAX_SENTENCE_LENGTH = 6; // words
    private static readonly MAX_TOTAL_WORDS = 100; // entire story

    private static readonly FORBIDDEN_WORDS = [
        'scary', 'afraid', 'fight', 'hurt', 'sad', 'cry', 'angry',
        'monster', 'ghost', 'dark', 'alone', 'lost', 'bad',
        'weapon', 'gun', 'knife', 'blood', 'death', 'kill',
    ];

    private static readonly FORBIDDEN_THEMES = [
        'violence', 'fear', 'separation', 'danger', 'conflict',
        'death', 'injury', 'abandonment', 'darkness',
    ];

    private static readonly REQUIRED_POSITIVE_WORDS = [
        'happy', 'fun', 'play', 'friend', 'smile', 'laugh',
        'love', 'kind', 'help', 'share', 'nice', 'good',
    ];

    private static readonly SAFE_CHARACTERS = [
        'cat', 'dog', 'rabbit', 'bird', 'robot', 'bear',
        'lion', 'elephant', 'monkey', 'penguin', 'owl',
    ];

    /**
     * Validate complete story for kids safety
     */
    static validateStory(story: any): StoryValidationResult {
        const errors: string[] = [];
        const warnings: string[] = [];
        let safetyScore = 100;

        // Structure validation
        if (!story || typeof story !== 'object') {
            return {
                isValid: false,
                errors: ['Invalid story format'],
                warnings: [],
                safetyScore: 0,
            };
        }

        if (!story.title || !story.character || !Array.isArray(story.scenes)) {
            errors.push('Missing required fields: title, character, or scenes');
            safetyScore -= 50;
        }

        // Validate scenes
        if (story.scenes) {
            if (story.scenes.length < 1 || story.scenes.length > 5) {
                errors.push('Story must have 1-5 scenes (recommended: 3)');
                safetyScore -= 20;
            }

            story.scenes.forEach((scene: any, index: number) => {
                const sceneValidation = this.validateScene(scene, index + 1);
                errors.push(...sceneValidation.errors);
                warnings.push(...sceneValidation.warnings);
                safetyScore -= (100 - sceneValidation.safetyScore) / story.scenes.length;
            });
        }

        // Content safety checks
        const allText = this.extractAllText(story);

        // Check for forbidden words
        const forbiddenFound = this.checkForbiddenWords(allText);
        if (forbiddenFound.length > 0) {
            errors.push(`Forbidden words detected: ${forbiddenFound.join(', ')}`);
            safetyScore -= 30;
        }

        // Check for positive content
        const hasPositiveWords = this.REQUIRED_POSITIVE_WORDS.some(word =>
            allText.toLowerCase().includes(word)
        );
        if (!hasPositiveWords) {
            warnings.push('Story lacks positive/encouraging words');
            safetyScore -= 10;
        }

        // Character safety check
        if (story.character) {
            const characterSafe = this.SAFE_CHARACTERS.some(char =>
                story.character.toLowerCase().includes(char)
            );
            if (!characterSafe) {
                warnings.push('Character may not be child-friendly');
                safetyScore -= 5;
            }
        }

        // Total word count check
        const wordCount = allText.split(/\s+/).length;
        if (wordCount > this.MAX_TOTAL_WORDS) {
            warnings.push(`Story is too long (${wordCount} words, max ${this.MAX_TOTAL_WORDS})`);
            safetyScore -= 10;
        }

        return {
            isValid: errors.length === 0 && safetyScore >= 70,
            errors,
            warnings,
            safetyScore: Math.max(0, Math.min(100, safetyScore)),
        };
    }

    /**
     * Validate individual scene
     */
    private static validateScene(scene: any, sceneNumber: number): StoryValidationResult {
        const errors: string[] = [];
        const warnings: string[] = [];
        let safetyScore = 100;

        const requiredFields = ['narration', 'aiDialogue', 'prompt', 'expectedAnswer', 'encouragement'];

        for (const field of requiredFields) {
            if (!scene[field]) {
                errors.push(`Scene ${sceneNumber}: Missing ${field}`);
                safetyScore -= 15;
            }
        }

        // Sentence length validation
        if (scene.narration) {
            const wordCount = scene.narration.split(/\s+/).length;
            if (wordCount > this.MAX_SENTENCE_LENGTH) {
                errors.push(`Scene ${sceneNumber}: Narration too long (${wordCount} words, max ${this.MAX_SENTENCE_LENGTH})`);
                safetyScore -= 10;
            }
        }

        if (scene.aiDialogue) {
            const wordCount = scene.aiDialogue.split(/\s+/).length;
            if (wordCount > this.MAX_SENTENCE_LENGTH) {
                errors.push(`Scene ${sceneNumber}: AI dialogue too long (${wordCount} words, max ${this.MAX_SENTENCE_LENGTH})`);
                safetyScore -= 10;
            }
        }

        if (scene.prompt) {
            const wordCount = scene.prompt.split(/\s+/).length;
            if (wordCount > this.MAX_SENTENCE_LENGTH + 2) { // Allow slightly longer for questions
                warnings.push(`Scene ${sceneNumber}: Prompt is long (${wordCount} words)`);
                safetyScore -= 5;
            }
        }

        return { isValid: errors.length === 0, errors, warnings, safetyScore };
    }

    /**
     * Extract all text from story for analysis
     */
    private static extractAllText(story: GeneratedStory): string {
        const texts: string[] = [story.title, story.character];

        if (story.scenes) {
            story.scenes.forEach(scene => {
                texts.push(
                    scene.narration,
                    scene.aiDialogue,
                    scene.prompt,
                    scene.expectedAnswer,
                    scene.encouragement
                );
            });
        }

        return texts.join(' ');
    }

    /**
     * Check for forbidden words in text
     */
    private static checkForbiddenWords(text: string): string[] {
        const lowerText = text.toLowerCase();
        return this.FORBIDDEN_WORDS.filter(word => lowerText.includes(word));
    }

    /**
     * Parse and validate JSON response
     */
    static parseAndValidate(response: string): {
        story: GeneratedStory | null;
        validation: StoryValidationResult;
    } {
        try {
            // Clean response
            let cleanResponse = response.trim();
            if (cleanResponse.startsWith('```')) {
                cleanResponse = cleanResponse
                    .replace(/^```json\s*/, '')
                    .replace(/^```\s*/, '')
                    .replace(/```\s*$/, '')
                    .trim();
            }

            const parsed = JSON.parse(cleanResponse);
            const validation = this.validateStory(parsed);

            if (validation.isValid) {
                return { story: parsed as GeneratedStory, validation };
            }

            return { story: null, validation };
        } catch (error) {
            return {
                story: null,
                validation: {
                    isValid: false,
                    errors: [`JSON parsing failed: ${error instanceof Error ? error.message : 'Unknown error'}`],
                    warnings: [],
                    safetyScore: 0,
                },
            };
        }
    }
}
