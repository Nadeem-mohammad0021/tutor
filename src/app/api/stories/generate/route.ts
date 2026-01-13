import { NextRequest, NextResponse } from 'next/server';
import { storyGenerator, StoryGenerationRequest } from '@/lib/ai-learning/story-mode';

export async function POST(request: NextRequest) {
    try {
        const body: StoryGenerationRequest = await request.json();

        // Validate request
        if (!body.language || !body.childAge || !body.level) {
            return NextResponse.json(
                { error: 'Missing required fields: language, childAge, level' },
                { status: 400 }
            );
        }

        // Age validation for safety
        if (body.childAge < 3 || body.childAge > 12) {
            return NextResponse.json(
                { error: 'Child age must be between 3 and 12' },
                { status: 400 }
            );
        }

        // Generate story
        const result = await storyGenerator.generateStory(body);

        if (!result.validation.isValid) {
            return NextResponse.json(
                {
                    error: 'Story validation failed',
                    details: result.validation.errors,
                    warnings: result.validation.warnings,
                    safetyScore: result.validation.safetyScore,
                },
                { status: 422 }
            );
        }

        // Additional safety check
        if (result.validation.safetyScore < 80) {
            return NextResponse.json(
                {
                    error: 'Story safety score too low',
                    safetyScore: result.validation.safetyScore,
                    warnings: result.validation.warnings,
                },
                { status: 422 }
            );
        }

        return NextResponse.json({
            story: result.story,
            validation: result.validation,
        });
    } catch (error) {
        console.error('Story generation API error:', error);
        return NextResponse.json(
            { error: 'Internal server error' },
            { status: 500 }
        );
    }
}
