import { POLICY_RULES } from './mockData';

export function generateOffers(riskAssessment, extractedData) {
  if (!riskAssessment.eligible) {
    return {
      eligible: false,
      reason: 'Customer does not meet eligibility criteria based on policy evaluation.',
      failedChecks: riskAssessment.eligibilityChecks.filter(c => c.status === 'FAIL'),
      offers: [],
    };
  }

  const income = extractedData.monthlyIncome || 25000;
  const requestedAmount = extractedData.loanAmountRequested;
  const multiplier = riskAssessment.maxLoanMultiplier;
  const maxEligibleAmount = Math.floor(income * 20 * multiplier);
  const rateDiscount = POLICY_RULES.riskBands[riskAssessment.riskBand]?.rateDiscount || 0;

  const offers = [];

  for (const product of POLICY_RULES.loanProducts) {
    const effectiveMax = Math.min(product.maxAmount, maxEligibleAmount);
    if (effectiveMax < product.minAmount) continue;

    const effectiveRate = Math.max(8.5, product.baseRate - rateDiscount);

    // Calculate optimal amount
    let offerAmount;
    if (requestedAmount && requestedAmount >= product.minAmount && requestedAmount <= effectiveMax) {
      offerAmount = requestedAmount;
    } else {
      offerAmount = Math.min(effectiveMax, Math.floor(income * 12 * multiplier));
      offerAmount = Math.max(product.minAmount, offerAmount);
    }

    // Calculate tenure options
    const tenureOptions = [];
    const tenures = [12, 24, 36, 48, 60];
    for (const tenure of tenures) {
      if (tenure >= product.minTenure && tenure <= product.maxTenure) {
        const emi = calculateEMI(offerAmount, effectiveRate, tenure);
        const totalPayable = emi * tenure;
        const totalInterest = totalPayable - offerAmount;
        
        // Check if EMI is within 50% of income
        if (emi <= income * 0.5) {
          tenureOptions.push({
            months: tenure,
            emi: Math.round(emi),
            totalPayable: Math.round(totalPayable),
            totalInterest: Math.round(totalInterest),
          });
        }
      }
    }

    if (tenureOptions.length === 0) continue;

    const bestTenure = tenureOptions[Math.floor(tenureOptions.length / 2)];

    offers.push({
      id: `OFFER_${product.id}_${Date.now()}`,
      productName: product.name,
      productId: product.id,
      amount: offerAmount,
      interestRate: effectiveRate,
      processingFee: product.processingFee,
      processingFeeAmount: Math.round(offerAmount * product.processingFee / 100),
      recommendedTenure: bestTenure.months,
      recommendedEMI: bestTenure.emi,
      tenureOptions,
      tier: product.id.includes('ELITE') ? 'premium' : product.id.includes('PRIME') ? 'standard' : 'basic',
    });
  }

  // Sort by tier preference
  const tierOrder = { premium: 0, standard: 1, basic: 2 };
  offers.sort((a, b) => tierOrder[a.tier] - tierOrder[b.tier]);

  return {
    eligible: true,
    offers,
    riskBand: riskAssessment.riskBand,
    creditScore: riskAssessment.creditScore,
    maxEligibleAmount,
    generatedAt: new Date().toISOString(),
  };
}

function calculateEMI(principal, annualRate, tenureMonths) {
  const monthlyRate = annualRate / 12 / 100;
  if (monthlyRate === 0) return principal / tenureMonths;
  const emi = principal * monthlyRate * Math.pow(1 + monthlyRate, tenureMonths) / (Math.pow(1 + monthlyRate, tenureMonths) - 1);
  return emi;
}
