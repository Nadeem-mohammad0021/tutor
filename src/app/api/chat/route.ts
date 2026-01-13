import { NextResponse } from 'next/server';
import { getGroqChatCompletion } from '@/lib/groq';

export async function POST(req: Request) {
    try {
        const body = await req.json();
        const { messages } = body;

        if (!messages || !Array.isArray(messages)) {
            return NextResponse.json({ error: 'Invalid messages format' }, { status: 400 });
        }

        const completion = await getGroqChatCompletion(messages);
        const responseMessage = completion.choices[0]?.message?.content || "I'm sorry, I didn't catch that.";

        return NextResponse.json({
            message: responseMessage,
            role: 'assistant'
        });
    } catch (error: any) {
        console.error('Groq API Error:', error);
        return NextResponse.json({ error: 'Failed to generate response' }, { status: 500 });
    }
}
