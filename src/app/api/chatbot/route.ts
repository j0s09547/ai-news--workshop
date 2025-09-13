import { NextRequest, NextResponse } from 'next/server';
import { genAIClient } from '@/lib/genai';

export async function POST(request: NextRequest) {
  try {
    const { question, articleTitle, articleContent } = await request.json();

    if (!question || !articleTitle || !articleContent) {
      return NextResponse.json(
        { success: false, error: 'Missing required fields: question, articleTitle, articleContent' },
        { status: 400 }
      );
    }

    // Generate AI response using the existing GenAI client
    const response = await genAIClient.generateChatbotResponse(question, articleContent, articleTitle);

    return NextResponse.json({
      success: true,
      response: response
    });

  } catch (error) {
    console.error('Chatbot API error:', error);
    return NextResponse.json(
      { success: false, error: 'Failed to generate AI response' },
      { status: 500 }
    );
  }
}
