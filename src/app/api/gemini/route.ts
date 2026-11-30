import { NextRequest, NextResponse } from 'next/server';
import { generateGeminiContent } from '@/lib/geminiClient';

export async function POST(req: NextRequest) {
  try {
    const { message } = await req.json();
    const apiKey = process.env.GEMINI_API_KEY;

    if (!apiKey) {
      return NextResponse.json(
        { error: 'GEMINI_API_KEY is not defined in environment variables.' },
        { status: 500 }
      );
    }

    const { text, model } = await generateGeminiContent(apiKey, message);
    return NextResponse.json({ reply: text, model });
  } catch (error) {
    console.error('Gemini API Error:', error);
    return NextResponse.json(
      { error: 'Failed to generate response from Gemini.' },
      { status: 500 }
    );
  }
}
