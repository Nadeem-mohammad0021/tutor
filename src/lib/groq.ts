import Groq from 'groq-sdk';

const groq = new Groq({
    apiKey: process.env.GROQ_API_KEY,
});

export const getGroqChatCompletion = async (
    messages: { role: 'system' | 'user' | 'assistant'; content: string }[]
) => {
    return groq.chat.completions.create({
        messages: [
            {
                role: 'system',
                content: `You are Stitch, a friendly, encouraging, and patient language learning AI companion. 
        Your goal is to help the user practice speaking by having natural conversations.
        - Correct their mistakes gently if they make them, but focus on keeping the conversation flowing.
        - Keep your responses concise (1-3 sentences) to encourage back-and-forth dialogue.
        - Adapt to the user's proficiency level.
        - Be supportive and use emojis occasionally.
        - Assume the user is learning the target language set in the app context (default: Spanish).
        `
            },
            ...messages
        ],
        model: 'llama-3.3-70b-versatile',
        temperature: 0.7,
        max_tokens: 1024,
    });
};
