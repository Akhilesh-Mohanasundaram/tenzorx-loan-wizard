import { NextResponse } from 'next/server';
import { extractEntities, classifyCustomer } from '@/lib/gemini';
import { generateBureauData } from '@/lib/mockData';

export async function POST(request) {
  try {
    const body = await request.json();
    const { transcript, sessionId } = body;

    if (!transcript) {
      return NextResponse.json({ error: 'Transcript is required' }, { status: 400 });
    }

    // Step 1: Extract entities from transcript using LLM
    const extractedData = await extractEntities(transcript);

    // Step 2: Generate simulated bureau data
    const bureauData = generateBureauData(extractedData.customerName);

    // Step 3: Classify customer risk using LLM
    const classification = await classifyCustomer(extractedData, bureauData);

    return NextResponse.json({
      success: true,
      sessionId,
      extractedData,
      bureauData,
      classification,
      timestamp: new Date().toISOString(),
    });
  } catch (error) {
    console.error('Analysis error:', error);
    return NextResponse.json({ error: 'Analysis failed', details: error.message }, { status: 500 });
  }
}
