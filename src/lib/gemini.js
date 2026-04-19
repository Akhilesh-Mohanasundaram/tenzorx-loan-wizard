import { GoogleGenerativeAI } from '@google/generative-ai';

const genAI = new GoogleGenerativeAI(process.env.GEMINI_API_KEY);

export async function extractEntities(transcript) {
  try {
    const model = genAI.getGenerativeModel({ model: 'gemini-2.0-flash' });

    const prompt = `You are an intelligent loan onboarding assistant for Poonawalla Fincorp. Analyze the following customer conversation transcript and extract structured information.

TRANSCRIPT:
"""
${transcript}
"""

Extract the following fields from the conversation. If a field is not mentioned, set it to null. Return ONLY valid JSON, no markdown formatting:

{
  "customerName": "string or null",
  "age": "number or null",
  "gender": "string or null",
  "employmentType": "salaried/self-employed/business/professional/unemployed or null",
  "employer": "string or null",
  "monthlyIncome": "number or null",
  "annualIncome": "number or null",
  "loanPurpose": "string or null",
  "loanAmountRequested": "number or null",
  "existingLoans": "number or null",
  "existingEMI": "number or null",
  "residenceType": "owned/rented/parental or null",
  "city": "string or null",
  "state": "string or null",
  "maritalStatus": "string or null",
  "dependents": "number or null",
  "consentGiven": "boolean",
  "consentPhraseDetected": "string or null",
  "overallSentiment": "positive/neutral/negative",
  "confidenceScore": "number 0-100",
  "riskIndicators": ["array of risk flags"],
  "customerPersona": "conservative/moderate/aggressive",
  "summary": "brief summary of customer profile"
}`;

    const result = await model.generateContent(prompt);
    const response = await result.response;
    let text = response.text();
    
    text = text.replace(/```json\n?/g, '').replace(/```\n?/g, '').trim();
    
    return JSON.parse(text);
  } catch (error) {
    console.error('Gemini extraction error:', error);
    return getFallbackExtraction(transcript);
  }
}

export async function classifyCustomer(extractedData, bureauData) {
  try {
    const model = genAI.getGenerativeModel({ model: 'gemini-2.0-flash' });

    const prompt = `You are a risk classification AI for Poonawalla Fincorp loan origination. Based on the customer data and bureau information below, provide a risk classification.

CUSTOMER DATA:
${JSON.stringify(extractedData, null, 2)}

BUREAU DATA:
${JSON.stringify(bureauData, null, 2)}

Provide classification as ONLY valid JSON, no markdown:

{
  "riskBand": "LOW/MEDIUM/HIGH/VERY_HIGH",
  "riskScore": "number 0-100 (higher = riskier)",
  "propensityScore": "number 0-100 (higher = more likely to repay)",
  "maxRecommendedAmount": "number",
  "recommendedTenure": "number in months",
  "flags": ["array of concern flags"],
  "positiveSignals": ["array of positive indicators"],
  "decisionRationale": "string explaining the classification",
  "confidence": "number 0-100"
}`;

    const result = await model.generateContent(prompt);
    const response = await result.response;
    let text = response.text();
    text = text.replace(/```json\n?/g, '').replace(/```\n?/g, '').trim();
    
    return JSON.parse(text);
  } catch (error) {
    console.error('Gemini classification error:', error);
    return getFallbackClassification(extractedData);
  }
}

export async function generateConversationalResponse(context, stage) {
  try {
    const model = genAI.getGenerativeModel({ model: 'gemini-2.0-flash' });

    const stagePrompts = {
      greeting: `You are a friendly and professional loan onboarding agent for Poonawalla Fincorp. Generate a warm greeting to start the video call. Ask for the customer's name and verify their identity. Keep it brief and professional. Return ONLY the message text, no JSON.`,
      consent: `You are a loan onboarding agent. The customer's name is ${context.customerName || 'the customer'}. Generate a consent request asking them to verbally confirm they agree to proceed with the loan application and allow data processing. Be clear about what data will be collected. Return ONLY the message text.`,
      employment: `You are a loan onboarding agent speaking with ${context.customerName || 'the customer'}. Ask about their employment details - type of employment, employer name, and monthly/annual income. Be conversational and professional. Return ONLY the message text.`,
      loanDetails: `You are a loan onboarding agent speaking with ${context.customerName || 'the customer'}. Ask about the loan they need - purpose, desired amount, and preferred tenure. Be helpful in guiding them. Return ONLY the message text.`,
      verification: `You are a loan onboarding agent. Summarize the information collected so far: ${JSON.stringify(context)}. Ask the customer to confirm if the details are correct. Return ONLY the message text.`,
      processing: `You are a loan onboarding agent. Inform ${context.customerName || 'the customer'} that their application is being processed and you'll have the results shortly. Be reassuring. Return ONLY the message text.`,
    };

    const prompt = stagePrompts[stage] || stagePrompts.greeting;

    const result = await model.generateContent(prompt);
    const response = await result.response;
    return response.text().trim();
  } catch (error) {
    console.error('Gemini conversation error:', error);
    return getFallbackResponse(stage, context);
  }
}

function getFallbackExtraction(transcript) {
  const lower = transcript.toLowerCase();
  
  const nameMatch = transcript.match(/(?:my name is|i am|i'm|this is)\s+([A-Z][a-z]+(?:\s+[A-Z][a-z]+)?)/i);
  const incomeMatch = transcript.match(/(?:income|salary|earn|earning).*?(\d[\d,]+)/i);
  const amountMatch = transcript.match(/(?:loan|amount|need|want|require).*?(\d[\d,]+)/i);
  const ageMatch = transcript.match(/(?:age|aged|years old|year old)\s*(?:is\s*)?(\d{2})/i);
  
  return {
    customerName: nameMatch ? nameMatch[1] : null,
    age: ageMatch ? parseInt(ageMatch[1]) : null,
    gender: null,
    employmentType: lower.includes('salaried') ? 'salaried' : lower.includes('business') ? 'business' : lower.includes('self') ? 'self-employed' : null,
    employer: null,
    monthlyIncome: incomeMatch ? parseInt(incomeMatch[1].replace(/,/g, '')) : null,
    annualIncome: null,
    loanPurpose: lower.includes('home') ? 'Home Renovation' : lower.includes('education') ? 'Education' : lower.includes('medical') ? 'Medical' : lower.includes('wedding') ? 'Wedding' : 'Personal',
    loanAmountRequested: amountMatch ? parseInt(amountMatch[1].replace(/,/g, '')) : null,
    existingLoans: null,
    existingEMI: null,
    residenceType: null,
    city: null,
    state: null,
    maritalStatus: null,
    dependents: null,
    consentGiven: lower.includes('i agree') || lower.includes('yes') || lower.includes('consent') || lower.includes('i accept'),
    consentPhraseDetected: null,
    overallSentiment: 'neutral',
    confidenceScore: 45,
    riskIndicators: [],
    customerPersona: 'moderate',
    summary: 'Customer data extracted from transcript via fallback parser.'
  };
}

function getFallbackClassification(extractedData) {
  const income = extractedData.monthlyIncome || 30000;
  const maxAmount = income * 15;
  
  return {
    riskBand: income > 50000 ? 'LOW' : income > 25000 ? 'MEDIUM' : 'HIGH',
    riskScore: income > 50000 ? 25 : income > 25000 ? 50 : 75,
    propensityScore: 65,
    maxRecommendedAmount: maxAmount,
    recommendedTenure: 36,
    flags: [],
    positiveSignals: ['Customer completed video KYC'],
    decisionRationale: 'Classification based on declared income and available data.',
    confidence: 60
  };
}

function getFallbackResponse(stage, context) {
  const responses = {
    greeting: "Welcome to Poonawalla Fincorp! I'm your digital loan assistant. I'll be helping you through the loan application process today. Could you please start by telling me your full name?",
    consent: `Thank you, ${context.customerName || ''}. Before we proceed, I need your verbal consent to collect and process your personal information for this loan application. This includes your employment details, income information, and identity verification. Do you agree to proceed?`,
    employment: `Great! Now, could you please tell me about your employment? Are you salaried, self-employed, or running a business? Also, please share your approximate monthly income.`,
    loanDetails: `Thank you for those details. Now, what is the purpose of the loan you're looking for? And approximately how much do you need?`,
    verification: `Let me confirm the details I've collected. Please verify if everything is correct, and we'll process your application right away.`,
    processing: `Thank you for providing all the information. I'm now processing your application. This will just take a moment. We're running our risk assessment and checking your eligibility for the best possible offer.`,
  };
  return responses[stage] || responses.greeting;
}
