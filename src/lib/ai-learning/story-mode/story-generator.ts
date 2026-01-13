import Groq from 'groq-sdk';
import { StoryValidator } from './story-validator';
import {
    StoryGenerationRequest,
    GeneratedStory,
    StoryValidationResult,
} from './types';

/**
 * StoryGenerator - Creates safe, interactive stories for kids language learning
 * Uses strict blueprint-based prompting to ensure age-appropriate content
 */
export class StoryGenerator {
    private groq: Groq;

    constructor(apiKey?: string) {
        this.groq = new Groq({
            apiKey: apiKey || process.env.GROQ_API_KEY,
        });
    }

    /**
     * Generate a complete interactive story for kids
     */
    async generateStory(
        request: StoryGenerationRequest
    ): Promise<{
        story: GeneratedStory | null;
        validation: StoryValidationResult;
    }> {
        try {
            const prompt = this.buildStoryPrompt(request);

            const completion = await this.groq.chat.completions.create({
                messages: [
                    {
                        role: 'system',
                        content: this.getSystemPrompt(),
                    },
                    {
                        role: 'user',
                        content: prompt,
                    },
                ],
                model: 'llama-3.3-70b-versatile',
                temperature: 0.7, // Slightly higher for creativity but still controlled
                max_tokens: 1500,
            });

            const response = completion.choices[0]?.message?.content;

            if (!response) {
                return {
                    story: null,
                    validation: {
                        isValid: false,
                        errors: ['No response from AI'],
                        warnings: [],
                        safetyScore: 0,
                    },
                };
            }

            // Parse and validate
            const { story, validation } = StoryValidator.parseAndValidate(response);

            return { story, validation };
        } catch (error) {
            console.error('Story generation error:', error);
            return {
                story: null,
                validation: {
                    isValid: false,
                    errors: [
                        `Generation failed: ${error instanceof Error ? error.message : 'Unknown error'}`,
                    ],
                    warnings: [],
                    safetyScore: 0,
                },
            };
        }
    }

    /**
     * System prompt for kids story mode (CRITICAL FOR SAFETY)
     */
    private getSystemPrompt(): string {
        return `You are a children's language tutor.
You teach ONLY through interactive storytelling.
You NEVER explain grammar or rules.
You use simple words and short sentences.
You are always positive, friendly, and playful.
You NEVER mention mistakes directly.
You gently repeat the correct sentence instead.

SAFETY RULES (MANDATORY):
- NO scary, sad, or negative content
- NO violence, conflict, or danger
- NO complex emotions or abstract ideas
- ONLY happy, bright, friendly stories
- ONLY safe, child-friendly characters
- ONLY simple present tense
- Maximum 6 words per sentence
- Always encouraging and positive

If you violate these rules, the story will be rejected.`;
    }

    /**
     * Build story generation prompt
     */
    private buildStoryPrompt(request: StoryGenerationRequest): string {
        const theme = request.theme || 'animals and colors';
        const sceneCount = request.level === 'beginner' ? 3 : 4;

        return `Create an interactive language learning story.

TARGET LANGUAGE: ${request.language}
CHILD AGE: ${request.childAge} years old
LEVEL: ${request.level}
THEME: ${theme}

STORY RULES (MANDATORY):
- Story must be safe for kids
- Use only simple words
- Max 6 words per sentence
- Present tense only
- Friendly characters (animals or robots)
- Bright, happy setting
- NO scary or sad content
- NO violence or conflict
- ONLY positive emotions

STORY STRUCTURE:
- Story Title (fun and simple)
- Main Character (child-friendly animal or robot)
- ${sceneCount} Scenes

EACH SCENE MUST CONTAIN:
- Narration (1 short sentence, max 6 words)
- AI Dialogue (1 short sentence, max 6 words)
- Speaking Prompt for child (simple question)
- Expected Answer (simple response)
- Encouragement line (positive feedback)

EXAMPLE SCENE:
{
  "scene": 1,
  "narration": "Leo sees a ball.",
  "aiDialogue": "The ball is red.",
  "prompt": "What color is it?",
  "expectedAnswer": "It is red.",
  "encouragement": "Great talking!"
}

OUTPUT FORMAT (JSON ONLY, NO MARKDOWN):
{
  "title": "",
  "character": "",
  "scenes": [
    {
      "scene": 1,
      "narration": "",
      "aiDialogue": "",
      "prompt": "",
      "expectedAnswer": "",
      "encouragement": ""
    }
  ]
}

Generate the story now.`;
    }

    /**
     * Generate multiple stories for caching
     */
    async generateStoryBatch(
        requests: StoryGenerationRequest[]
    ): Promise<
        Array<{
            request: StoryGenerationRequest;
            story: GeneratedStory | null;
            validation: StoryValidationResult;
        }>
    > {
        const results = await Promise.allSettled(
            requests.map(async (request) => {
                const result = await this.generateStory(request);
                return {
                    request,
                    story: result.story,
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
                story: null,
                validation: {
                    isValid: false,
                    errors: [`Batch generation failed: ${result.reason}`],
                    warnings: [],
                    safetyScore: 0,
                },
            };
        });
    }
}

// Export singleton instance
export const storyGenerator = new StoryGenerator();
