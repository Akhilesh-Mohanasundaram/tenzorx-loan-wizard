import { NextResponse } from 'next/server';
import { generateOffers } from '@/lib/offerEngine';

export async function POST(request) {
  try {
    const body = await request.json();
    const { riskAssessment, extractedData } = body;

    if (!riskAssessment || !extractedData) {
      return NextResponse.json({ error: 'Risk assessment and extracted data are required' }, { status: 400 });
    }

    const offerResult = generateOffers(riskAssessment, extractedData);

    return NextResponse.json({
      success: true,
      ...offerResult,
      timestamp: new Date().toISOString(),
    });
  } catch (error) {
    console.error('Offer generation error:', error);
    return NextResponse.json({ error: 'Offer generation failed', details: error.message }, { status: 500 });
  }
}
