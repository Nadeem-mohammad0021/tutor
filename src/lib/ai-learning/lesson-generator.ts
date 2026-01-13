import Groq from 'groq-sdk';
import { BlueprintBuilder } from './blueprint-builder';
import { ContentValidator } from './content-validator';
import {
    LessonGenerationRequest,
    GeneratedLesson,
    ValidationResult,
    BlueprintConfig,
} from './types';

/**
 * LessonGenerator - Main service for AI-powered lesson generation
 * Uses Groq API with strict blueprint-based prompting
 */
export class LessonGenerator {
    private groq: Groq;

    constructor(apiKey?: string) {
        this.groq = new Groq({
            apiKey: apiKey || process.env.GROQ_API_KEY,
        });
    }

    /**
     * Generate a complete lesson based on user requirements
     */
    async generateLesson(
        request: LessonGenerationRequest
    ): Promise<{
        lesson: GeneratedLesson | null;
        validation: ValidationResult;
        blueprint: BlueprintConfig;
    }> {
        try {
            // Step 1: Build blueprint
            const blueprint = BlueprintBuilder.buildBlueprint({
                language: request.language,
                level: request.level,
                skill: request.skill,
                userType: request.userType,
                lessonGoal: request.lessonGoal,
            });

            // Apply custom config if provided
            if (request.customConfig) {
                Object.assign(blueprint, request.customConfig);
            }

            // Step 2: Generate prompt
            const prompt = BlueprintBuilder.generatePrompt(blueprint);

            // Step 3: Call AI
            const completion = await this.groq.chat.completions.create({
                messages: [
                    {
                        role: 'user',
                        content: prompt,
                    },
                ],
                model: 'llama-3.3-70b-versatile',
                temperature: 0.3, // Lower temperature for more consistent output
                max_tokens: 2048,
            });

            const response = completion.choices[0]?.message?.content;

            if (!response) {
                return {
                    lesson: null,
                    validation: {
                        isValid: false,
                        errors: ['No response from AI'],
                        warnings: [],
                    },
                    blueprint,
                };
            }

            // Step 4: Parse and validate
            const { lesson, validation } = ContentValidator.parseAndValidate(
                response,
                request.userType === 'kid'
            );

            return {
                lesson,
                validation,
                blueprint,
            };
        } catch (error) {
            console.error('Lesson generation error:', error);
            return {
                lesson: null,
                validation: {
                    isValid: false,
                    errors: [
                        `Generation failed: ${error instanceof Error ? error.message : 'Unknown error'}`,
                    ],
                    warnings: [],
                },
                blueprint: BlueprintBuilder.buildBlueprint({
                    language: request.language,
                    level: request.level,
                    skill: request.skill,
                    userType: request.userType,
                    lessonGoal: request.lessonGoal,
                }),
            };
        }
    }

    /**
     * Generate multiple lessons in batch (for caching/offline mode)
     */
    async generateLessonBatch(
        requests: LessonGenerationRequest[]
    ): Promise<
        Array<{
            request: LessonGenerationRequest;
            lesson: GeneratedLesson | null;
            validation: ValidationResult;
        }>
    > {
        const results = await Promise.allSettled(
            requests.map(async (request) => {
                const result = await this.generateLesson(request);
                return {
                    request,
                    lesson: result.lesson,
                    validation: result.validation,
                };
            })
        );

        return results.map((result, index) => {
            if (result.status === 'fulfilled') {
                return result.value;
            }
            return {
                request: requests[index],
                lesson: null,
                validation: {
                    isValid: false,
                    errors: [`Batch generation failed: ${result.reason}`],
                    warnings: [],
                },
            };
        });
    }

    /**
     * Validate an existing lesson (useful for cached content)
     */
    validateLesson(
        lesson: any,
        userType: 'kid' | 'adult'
    ): ValidationResult {
        return ContentValidator.validateLesson(lesson, userType === 'kid');
    }
}

// Export singleton instance
export const lessonGenerator = new LessonGenerator();
