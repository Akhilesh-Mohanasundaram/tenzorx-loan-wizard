// Mock bureau and policy data for the loan origination system

export const BUREAU_DATA = {
  'CUST001': {
    customerId: 'CUST001',
    name: 'Rahul Sharma',
    creditScore: 742,
    existingLoans: 1,
    existingEMI: 8500,
    loanHistory: [
      { type: 'Personal Loan', amount: 200000, status: 'Closed', repayment: 'On-time' }
    ],
    defaultHistory: 0,
    monthsOfCreditHistory: 48,
  },
  'CUST002': {
    customerId: 'CUST002',
    name: 'Priya Patel',
    creditScore: 680,
    existingLoans: 2,
    existingEMI: 15000,
    loanHistory: [
      { type: 'Home Loan', amount: 2500000, status: 'Active', repayment: 'On-time' },
      { type: 'Credit Card', amount: 100000, status: 'Active', repayment: 'Delayed-1' }
    ],
    defaultHistory: 0,
    monthsOfCreditHistory: 72,
  },
  'DEFAULT': {
    customerId: 'NEW',
    name: 'New Customer',
    creditScore: 650,
    existingLoans: 0,
    existingEMI: 0,
    loanHistory: [],
    defaultHistory: 0,
    monthsOfCreditHistory: 0,
  }
};

export const POLICY_RULES = {
  minAge: 21,
  maxAge: 60,
  minIncome: 15000,
  minCreditScore: 600,
  maxExistingLoans: 4,
  maxDebtToIncomeRatio: 0.5,
  eligibleEmploymentTypes: ['salaried', 'self-employed', 'business', 'professional'],
  excludedStates: [],
  loanProducts: [
    {
      id: 'PL_BASIC',
      name: 'Personal Loan - Basic',
      minAmount: 50000,
      maxAmount: 500000,
      minTenure: 6,
      maxTenure: 36,
      baseRate: 14.5,
      processingFee: 2.0,
    },
    {
      id: 'PL_PRIME',
      name: 'Personal Loan - Prime',
      minAmount: 100000,
      maxAmount: 1500000,
      minTenure: 12,
      maxTenure: 60,
      baseRate: 11.5,
      processingFee: 1.5,
    },
    {
      id: 'PL_ELITE',
      name: 'Personal Loan - Elite',
      minAmount: 200000,
      maxAmount: 3000000,
      minTenure: 12,
      maxTenure: 72,
      baseRate: 10.0,
      processingFee: 1.0,
    }
  ],
  riskBands: {
    LOW: { minScore: 750, rateDiscount: 2.0, maxMultiplier: 1.2 },
    MEDIUM: { minScore: 680, rateDiscount: 0.5, maxMultiplier: 1.0 },
    HIGH: { minScore: 600, rateDiscount: 0, maxMultiplier: 0.7 },
    VERY_HIGH: { minScore: 0, rateDiscount: 0, maxMultiplier: 0 },
  }
};

export const PROPENSITY_FACTORS = {
  existingCustomer: 0.15,
  goodRepaymentHistory: 0.20,
  highCreditScore: 0.10,
  stableEmployment: 0.15,
  lowDebtRatio: 0.10,
  locationMatch: 0.05,
  ageOptimal: 0.05,
  consentConfidence: 0.10,
  verbalClarity: 0.10,
};

export function generateBureauData(customerName) {
  const score = Math.floor(Math.random() * 200) + 600;
  return {
    customerId: 'CUST_' + Date.now(),
    name: customerName || 'New Customer',
    creditScore: score,
    existingLoans: Math.floor(Math.random() * 3),
    existingEMI: Math.floor(Math.random() * 20000),
    loanHistory: score > 700 ? [
      { type: 'Personal Loan', amount: 150000, status: 'Closed', repayment: 'On-time' }
    ] : [],
    defaultHistory: score < 650 ? 1 : 0,
    monthsOfCreditHistory: Math.floor(Math.random() * 60) + 12,
  };
}
