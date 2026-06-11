export const RULES = Object.freeze({
  version: "prototype-simplified-v1",
  year: 2026,
  korea: {
    pension: 0.045,
    pensionMonthlyCap: 286650,
    health: 0.03545,
    longTermCareOnHealth: 0.1295,
    employment: 0.009,
    incomeTaxBrackets: [
      [2500000, 0.018],
      [4000000, 0.032],
      [6500000, 0.052],
      [9000000, 0.071],
      [Infinity, 0.09],
    ],
    dependentRelief: 8500,
    localTaxOnIncomeTax: 0.1,
  },
  japan: {
    health: 0.0499,
    care: 0.008,
    pension: 0.0915,
    employment: 0.0055,
    incomeTaxBrackets: [
      [250000, 0.018],
      [400000, 0.032],
      [650000, 0.05],
      [900000, 0.07],
      [Infinity, 0.09],
    ],
    dependentRelief: 4500,
    residentTax: 0.067,
  },
  exchange: {
    krwPer100Jpy: 920,
    referenceDate: "2026-06-11",
  },
});
