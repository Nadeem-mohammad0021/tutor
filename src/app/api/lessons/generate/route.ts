import { NextResponse } from 'next/server';
import { generateAILesson } from '@/lib/ai';
import { User } from '@/context/AppContext';

export async function POST(req: Request) {
    try {
        const body = await req.json();
        const { user, lessonType, difficulty, topic, userStory } = body;

        if (!user) {
            return NextResponse.json({ error: 'User data is required' }, { status: 400 });
        }

        const lesson = await generateAILesson(user as User, {
            lessonType,
            difficulty,
            topic,
            userStory,
        });

        if (!lesson) {
            return NextResponse.json({ error: 'Failed to generate lesson' }, { status: 500 });
        }

        return NextResponse.json(lesson);
    } catch (error: any) {
        console.error('Lesson Generation API Error:', error);
        return NextResponse.json({ error: 'Internal Server Error' }, { status: 500 });
    }
}
