import { NextResponse } from 'next/server';
import { generateConversationalResponse } from '@/lib/gemini';

export async function POST(request) {
  try {
    const body = await request.json();
    const { context, stage } = body;

    const response = await generateConversationalResponse(context || {}, stage || 'greeting');

    return NextResponse.json({
      success: true,
      message: response,
      stage,
      timestamp: new Date().toISOString(),
    });
  } catch (error) {
    console.error('Conversation error:', error);
    return NextResponse.json({ error: 'Failed to generate response', details: error.message }, { status: 500 });
  }
}
