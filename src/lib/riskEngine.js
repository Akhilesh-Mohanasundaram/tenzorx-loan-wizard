import { POLICY_RULES, PROPENSITY_FACTORS, generateBureauData } from './mockData';

export function assessRisk(extractedData, bureauData = null) {
  if (!bureauData) {
    bureauData = generateBureauData(extractedData.customerName);
  }

  const age = extractedData.age || 30;
  const income = extractedData.monthlyIncome || 0;
  const employmentType = extractedData.employmentType || 'unknown';
  const existingEMI = extractedData.existingEMI || bureauData.existingEMI || 0;
  const creditScore = bureauData.creditScore || 650;

  // Eligibility checks
  const eligibilityChecks = [];
  let eligible = true;

  // Age check
  if (age < POLICY_RULES.minAge) {
    eligibilityChecks.push({ rule: 'Minimum Age', status: 'FAIL', detail: `Age ${age} below minimum ${POLICY_RULES.minAge}` });
    eligible = false;
  } else if (age > POLICY_RULES.maxAge) {
    eligibilityChecks.push({ rule: 'Maximum Age', status: 'FAIL', detail: `Age ${age} above maximum ${POLICY_RULES.maxAge}` });
    eligible = false;
  } else {
    eligibilityChecks.push({ rule: 'Age Eligibility', status: 'PASS', detail: `Age ${age} within allowed range` });
  }

  // Income check
  if (income < POLICY_RULES.minIncome) {
    eligibilityChecks.push({ rule: 'Minimum Income', status: 'FAIL', detail: `Monthly income ₹${income.toLocaleString()} below minimum ₹${POLICY_RULES.minIncome.toLocaleString()}` });
    eligible = false;
  } else {
    eligibilityChecks.push({ rule: 'Income Eligibility', status: 'PASS', detail: `Monthly income ₹${income.toLocaleString()} meets requirement` });
  }

  // Credit score check
  if (creditScore < POLICY_RULES.minCreditScore) {
    eligibilityChecks.push({ rule: 'Credit Score', status: 'FAIL', detail: `Score ${creditScore} below minimum ${POLICY_RULES.minCreditScore}` });
    eligible = false;
  } else {
    eligibilityChecks.push({ rule: 'Credit Score', status: 'PASS', detail: `Score ${creditScore} meets requirement` });
  }

  // Employment check
  if (!POLICY_RULES.eligibleEmploymentTypes.includes(employmentType)) {
    eligibilityChecks.push({ rule: 'Employment Type', status: 'WARN', detail: `Employment type '${employmentType}' needs manual review` });
  } else {
    eligibilityChecks.push({ rule: 'Employment Type', status: 'PASS', detail: `${employmentType} is eligible` });
  }

  // Existing loans check
  if (bureauData.existingLoans > POLICY_RULES.maxExistingLoans) {
    eligibilityChecks.push({ rule: 'Existing Obligations', status: 'FAIL', detail: `${bureauData.existingLoans} existing loans exceed maximum` });
    eligible = false;
  } else {
    eligibilityChecks.push({ rule: 'Existing Obligations', status: 'PASS', detail: `${bureauData.existingLoans} existing loans within limit` });
  }

  // Debt-to-income ratio
  const dti = income > 0 ? existingEMI / income : 0;
  if (dti > POLICY_RULES.maxDebtToIncomeRatio) {
    eligibilityChecks.push({ rule: 'Debt-to-Income Ratio', status: 'FAIL', detail: `DTI ${(dti * 100).toFixed(1)}% exceeds ${POLICY_RULES.maxDebtToIncomeRatio * 100}%` });
    eligible = false;
  } else {
    eligibilityChecks.push({ rule: 'Debt-to-Income Ratio', status: 'PASS', detail: `DTI ${(dti * 100).toFixed(1)}% within limit` });
  }

  // Determine risk band
  let riskBand = 'VERY_HIGH';
  for (const [band, config] of Object.entries(POLICY_RULES.riskBands)) {
    if (creditScore >= config.minScore) {
      riskBand = band;
      break;
    }
  }

  // Calculate risk score (0-100, higher = riskier)
  let riskScore = 50;
  riskScore -= (creditScore - 600) * 0.15;
  riskScore += dti * 30;
  riskScore += bureauData.defaultHistory * 20;
  riskScore -= (bureauData.monthsOfCreditHistory / 12) * 2;
  if (employmentType === 'salaried') riskScore -= 10;
  if (age >= 25 && age <= 45) riskScore -= 5;
  riskScore = Math.max(0, Math.min(100, riskScore));

  // Calculate propensity score
  let propensityScore = 50;
  if (bureauData.monthsOfCreditHistory > 24) propensityScore += PROPENSITY_FACTORS.existingCustomer * 100;
  if (bureauData.defaultHistory === 0) propensityScore += PROPENSITY_FACTORS.goodRepaymentHistory * 100;
  if (creditScore >= 750) propensityScore += PROPENSITY_FACTORS.highCreditScore * 100;
  if (['salaried', 'professional'].includes(employmentType)) propensityScore += PROPENSITY_FACTORS.stableEmployment * 100;
  if (dti < 0.3) propensityScore += PROPENSITY_FACTORS.lowDebtRatio * 100;
  if (age >= 25 && age <= 50) propensityScore += PROPENSITY_FACTORS.ageOptimal * 100;
  if (extractedData.consentGiven) propensityScore += PROPENSITY_FACTORS.consentConfidence * 100;
  propensityScore = Math.max(0, Math.min(100, propensityScore));

  // Fraud signals
  const fraudSignals = [];
  if (extractedData.ageMismatch) {
    fraudSignals.push({ type: 'AGE_MISMATCH', severity: 'HIGH', detail: 'Declared age does not match face analysis estimation' });
  }
  if (extractedData.locationMismatch) {
    fraudSignals.push({ type: 'LOCATION_MISMATCH', severity: 'MEDIUM', detail: 'Geo-location does not match declared city/state' });
  }

  return {
    eligible,
    riskBand,
    riskScore: Math.round(riskScore),
    propensityScore: Math.round(propensityScore),
    creditScore,
    eligibilityChecks,
    fraudSignals,
    bureauData,
    debtToIncomeRatio: (dti * 100).toFixed(1),
    maxLoanMultiplier: POLICY_RULES.riskBands[riskBand]?.maxMultiplier || 0,
  };
}
