import { NextResponse } from 'next/server';
import { assessRisk } from '@/lib/riskEngine';

export async function POST(request) {
  try {
    const body = await request.json();
    const { extractedData, bureauData } = body;

    if (!extractedData) {
      return NextResponse.json({ error: 'Extracted data is required' }, { status: 400 });
    }

    const riskAssessment = assessRisk(extractedData, bureauData);

    return NextResponse.json({
      success: true,
      riskAssessment,
      timestamp: new Date().toISOString(),
    });
  } catch (error) {
    console.error('Risk assessment error:', error);
    return NextResponse.json({ error: 'Risk assessment failed', details: error.message }, { status: 500 });
  }
}
