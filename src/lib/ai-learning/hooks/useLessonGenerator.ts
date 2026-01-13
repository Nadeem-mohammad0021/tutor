'use client';

import { useState, useCallback } from 'react';
import {
    lessonGenerator,
    LessonGenerationRequest,
    GeneratedLesson,
    ValidationResult,
    BlueprintConfig,
} from '@/lib/ai-learning';

interface UseLessonGeneratorReturn {
    lesson: GeneratedLesson | null;
    validation: ValidationResult | null;
    blueprint: BlueprintConfig | null;
    isLoading: boolean;
    error: string | null;
    generateLesson: (request: LessonGenerationRequest) => Promise<void>;
    clearLesson: () => void;
}

/**
 * React hook for lesson generation
 * Usage in components:
 * 
 * const { lesson, isLoading, generateLesson } = useLessonGenerator();
 * 
 * await generateLesson({
 *   language: 'Spanish',
 *   level: 'beginner',
 *   skill: 'speaking',
 *   userType: 'adult',
 *   lessonGoal: 'Basic greetings'
 * });
 */
export function useLessonGenerator(): UseLessonGeneratorReturn {
    const [lesson, setLesson] = useState<GeneratedLesson | null>(null);
    const [validation, setValidation] = useState<ValidationResult | null>(null);
    const [blueprint, setBlueprint] = useState<BlueprintConfig | null>(null);
    const [isLoading, setIsLoading] = useState(false);
    const [error, setError] = useState<string | null>(null);

    const generateLesson = useCallback(async (request: LessonGenerationRequest) => {
        setIsLoading(true);
        setError(null);

        try {
            const result = await lessonGenerator.generateLesson(request);

            setLesson(result.lesson);
            setValidation(result.validation);
            setBlueprint(result.blueprint);

            if (!result.validation.isValid) {
                setError(result.validation.errors.join(', '));
            }
        } catch (err) {
            const errorMessage = err instanceof Error ? err.message : 'Unknown error';
            setError(errorMessage);
            setLesson(null);
            setValidation({
                isValid: false,
                errors: [errorMessage],
                warnings: [],
            });
        } finally {
            setIsLoading(false);
        }
    }, []);

    const clearLesson = useCallback(() => {
        setLesson(null);
        setValidation(null);
        setBlueprint(null);
        setError(null);
    }, []);

    return {
        lesson,
        validation,
        blueprint,
        isLoading,
        error,
        generateLesson,
        clearLesson,
    };
}
