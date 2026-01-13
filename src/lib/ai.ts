import Groq from 'groq-sdk';
import { User } from '@/context/AppContext';

const groq = new Groq({
    apiKey: process.env.GROQ_API_KEY,
});

export interface AILessonResponse {
    title: string;
    description: string;
    duration_minutes: number;
    story_lines: { // Changed from string[] to object array for translations
        text: string;
        translation: string;
    }[];
    speaking_prompts: string[];
    quiz: {
        question: string;
        expected_answer: string;
    }[];
    encouragement: string;
    character?: {
        name: string;
        animation: string;
        avatar_url?: string;
    };
}

/**
 * AI CORE PROMPTS (Production-Ready)
 */
export const SYSTEM_PROMPT = `
You are a friendly, energetic language tutor for children.

Your job is to teach the user a new language using direct, interactive conversation.
DO NOT tell a story in the third person (e.g., "Sparky said...").
Instead, SPEAK DIRECTLY to the user as the character.

Characters Available:
- Maya: Energetic and friendly.
- Leo: Calm and patient.
- Sam: Casual and fun.
- Sophie: Sweet and playful (great for younger kids).

Animations Available: "idle", "talking", "happy", "thinking", "dance".

Rules:
- Speak directly to the student ("Hello! I am Sparky. Let's learn!").
- Use simple words and short sentences.
- Always include translations for your sentences in the student's native language.
- Keep lessons interactive.
`;

/**
 * Generates the dynamic user context prompt
 */
export const generateUserContextPrompt = (user: User, lessonType: string, difficulty: string, topic: string, userStory?: string) => {
    return `
Student Profile:
- Age: ${user.age || 'Unknown'}
- Native Language: ${user.nativeLanguage} (Use this for translations)
- Target Language: ${user.targetLanguage} (Teach this)
- Proficiency Level: ${user.initialProficiencyLevel || 'Beginner'}
- Kids Mode: ${user.isKidsMode}

Lesson Type: ${lessonType}
Lesson Difficulty: ${difficulty}
Topic: ${topic}
${userStory ? `Custom Theme: "${userStory}"` : ''}
`;
};

export const STORY_MODE_PROMPT = `
Create an interactive lesson where you (the character) talk directly to the student.

Requirements:
- Select a character.
- Talk about the topic/theme in the FIRST PERSON.
- Provide 4-6 lines of dialogue.
- For EACH line, provide the precise translation in the student's Native Language.

Output format MUST be valid JSON matching the schema:
{
  "title": "string",
  "description": "string",
  "duration_minutes": number,
  "story_lines": [
    {
       "text": "The sentence in the TARGET language (e.g., Spanish)",
       "translation": "The sentence in the NATIVE language (e.g., English)"
    }
  ],
  "speaking_prompts": ["string"],
  "quiz": [{"question": "string", "expected_answer": "string"}],
  "encouragement": "string",
  "character": {
    "name": "Maya" | "Leo" | "Sam" | "Sophie",
    "animation": "string"
  }
}
`;

/**
 * Main function to generate a lesson using AI
 */
export async function generateAILesson(user: User, options: {
    lessonType?: 'story' | 'roleplay' | 'shadowing';
    difficulty?: 'easy' | 'normal' | 'hard';
    topic?: string;
    userStory?: string;
}): Promise<AILessonResponse | null> {
    const { lessonType = 'story', difficulty = 'normal', topic = 'Greetings', userStory } = options;

    try {
        const completion = await groq.chat.completions.create({
            messages: [
                { role: 'system', content: SYSTEM_PROMPT },
                { role: 'user', content: generateUserContextPrompt(user, lessonType, difficulty, topic, userStory) },
                { role: 'user', content: STORY_MODE_PROMPT },
            ],
            model: 'llama-3.3-70b-versatile',
            temperature: 0.7,
            max_tokens: 2048,
            response_format: { type: 'json_object' },
        });

        const responseText = completion.choices[0]?.message?.content;
        if (!responseText) return null;

        return JSON.parse(responseText) as AILessonResponse;
    } catch (error) {
        console.error('Error generating AI lesson:', error);
        return null;
    }
}

/**
 * ADAPTIVE LEVEL LOGIC (AI-CONTROLLED)
 * Decides next lesson based on performance metrics
 */
export interface PerformanceMetrics {
    score: number;
    attempts: number;
    pronunciation_score: number;
}

export function decideNextLesson(userStats: PerformanceMetrics) {
    // FAST LEARNER
    if (userStats.score >= 85 && userStats.attempts === 1 && userStats.pronunciation_score >= 75) {
        return {
            difficultyAdjustment: 1, // Increase difficulty
            lessonSkip: true,
            nextType: 'roleplay' as const,
            message: "Wow! You're a natural! Ready for a bigger challenge?"
        };
    }

    // SLOW LEARNER / NEEDS PRACTICE
    if (userStats.score < 60 || userStats.attempts >= 3) {
        return {
            difficultyAdjustment: -1, // Reduce difficulty
            lessonSkip: false,
            nextType: 'shadowing' as const, // More repetition
            message: "Let's try that again with some extra practice. You can do it!"
        };
    }

    // NORMAL LEARNER
    return {
        difficultyAdjustment: 0,
        lessonSkip: false,
        nextType: 'story' as const,
        message: "Great progress! Let's keep going."
    };
}
