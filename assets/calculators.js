import { RULES, SOURCES } from "./data.js";

const won = (value) => Math.max(0, Math.round(value / 10) * 10);
const yen = (value) => Math.max(0, Math.floor(value));

function monthlyGross(amount, period) {
  const safeAmount = Math.max(0, Number(amount) || 0);
  return period === "annual" ? safeAmount / 12 : safeAmount;
}

function progressiveTax(taxableIncome, brackets) {
  const [, rate, deduction] =
    brackets.find(([limit]) => taxableIncome <= limit) ?? brackets.at(-1);
  return Math.max(0, taxableIncome * rate - deduction);
}

function deduction(amount, employeeRate, totalRate, source) {
  return { amount, employeeRate, totalRate, source };
}

export function calculateKorea(input) {
  const gross = won(monthlyGross(input.salary, input.period));
  const taxableMonthly = Math.max(0, gross - Math.max(0, input.taxFree || 0));
  const pensionAmount =
    input.age === "over60"
      ? 0
      : Math.min(RULES.korea.pensionMonthlyCap, won(taxableMonthly * RULES.korea.pension));
  const healthAmount = won(taxableMonthly * RULES.korea.health);
  const careEmployeeRate = RULES.korea.health * RULES.korea.longTermCareOnHealth;
  const careAmount = won(healthAmount * RULES.korea.longTermCareOnHealth);
  const employmentAmount = won(taxableMonthly * RULES.korea.employment);

  const annualGross = gross * 12;
  const earnedIncomeDeduction = Math.min(
    annualGross * 0.7,
    12000000 + Math.max(0, annualGross - 45000000) * 0.05,
  );
  const personalDeduction = 1500000 * Math.max(1, input.dependents + 1);
  const annualInsurance =
    (pensionAmount + healthAmount + careAmount + employmentAmount) * 12;
  const annualTaxableIncome = Math.max(
    0,
    annualGross - earnedIncomeDeduction - personalDeduction - annualInsurance,
  );
  const annualIncomeTax = progressiveTax(
    annualTaxableIncome,
    RULES.korea.annualTaxBrackets,
  );
  const incomeTaxAmount = won(annualIncomeTax / 12);
  const localTaxAmount = won(incomeTaxAmount * RULES.korea.localTaxOnIncomeTax);

  const deductions = {
    pension: deduction(
      pensionAmount,
      input.age === "over60" ? 0 : RULES.korea.pension,
      RULES.korea.pensionTotal,
      SOURCES.koreaPension,
    ),
    health: deduction(
      healthAmount,
      RULES.korea.health,
      RULES.korea.healthTotal,
      SOURCES.koreaHealth,
    ),
    care: deduction(
      careAmount,
      careEmployeeRate,
      careEmployeeRate * 2,
      SOURCES.koreaHealth,
    ),
    employment: deduction(
      employmentAmount,
      RULES.korea.employment,
      null,
      SOURCES.koreaEmployment,
    ),
    incomeTax: deduction(incomeTaxAmount, null, null, SOURCES.koreaTax),
    localTax: deduction(localTaxAmount, null, null, SOURCES.koreaTax),
  };
  const total = Object.values(deductions).reduce((sum, item) => sum + item.amount, 0);
  const retirement =
    input.serviceYears >= 1
      ? won(gross * Math.max(0, input.serviceYears))
      : 0;

  return {
    currency: "KRW",
    gross,
    net: Math.max(0, gross - total),
    annualNet: Math.max(0, (gross - total) * 12),
    total,
    rate: gross ? (total / gross) * 100 : 0,
    deductions,
    retirement: {
      amount: retirement,
      annualAccrual: input.serviceYears >= 1 ? gross : 0,
      serviceYears: input.serviceYears,
      source: SOURCES.koreaRetirement,
    },
    ruleVersion: RULES.version,
  };
}

export function calculateJapan(input) {
  const gross = yen(monthlyGross(input.salary, input.period));
  const healthTotalRate = Math.max(0, input.healthTotalRate || RULES.japan.tokyoHealthTotal);
  const healthEmployeeRate = healthTotalRate / 2;
  const healthAmount = yen(gross * healthEmployeeRate);
  const careAmount = input.age === "40to64" ? yen(gross * RULES.japan.care) : 0;
  const pensionAmount = input.age === "over65" ? 0 : yen(gross * RULES.japan.pension);
  const employmentAmount = yen(gross * RULES.japan.employment);
  const socialInsurance = healthAmount + careAmount + pensionAmount + employmentAmount;

  const annualGross = gross * 12;
  const salaryIncomeDeduction = Math.min(
    annualGross * 0.3 + 80000,
    Math.max(550000, annualGross * 0.2 + 440000),
  );
  const basicAndDependentDeduction = 480000 + input.dependents * 380000;
  const annualTaxableIncome = Math.max(
    0,
    annualGross - salaryIncomeDeduction - basicAndDependentDeduction - socialInsurance * 12,
  );
  const baseIncomeTax = progressiveTax(
    annualTaxableIncome,
    RULES.japan.annualTaxBrackets,
  );
  const incomeTaxAmount = yen(
    (baseIncomeTax * (1 + RULES.japan.reconstructionTax)) / 12,
  );
  const residentTaxAmount =
    input.residentTax === "yes"
      ? yen(Math.max(0, annualTaxableIncome - 430000) * RULES.japan.residentTax / 12)
      : 0;

  const deductions = {
    health: deduction(
      healthAmount,
      healthEmployeeRate,
      healthTotalRate,
      SOURCES.japanTokyoHealth,
    ),
    care: deduction(
      careAmount,
      input.age === "40to64" ? RULES.japan.care : 0,
      RULES.japan.careTotal,
      SOURCES.japanCare,
    ),
    pension: deduction(
      pensionAmount,
      input.age === "over65" ? 0 : RULES.japan.pension,
      RULES.japan.pensionTotal,
      SOURCES.japanPension,
    ),
    employment: deduction(
      employmentAmount,
      RULES.japan.employment,
      0.0135,
      SOURCES.japanEmployment,
    ),
    incomeTax: deduction(incomeTaxAmount, null, null, SOURCES.japanTax),
    residentTax: deduction(
      residentTaxAmount,
      input.residentTax === "yes" ? RULES.japan.residentTax : 0,
      null,
      SOURCES.japanTax,
    ),
  };
  const total = Object.values(deductions).reduce((sum, item) => sum + item.amount, 0);

  const eligibleDonation = Math.min(
    Math.max(0, input.furusatoDonation),
    Math.max(0, input.furusatoLimit),
  );
  const furusatoCredit = Math.max(0, eligibleDonation - 2000);
  const outOfPocket = Math.max(0, input.furusatoDonation - furusatoCredit);
  const giftValue = Math.max(0, input.furusatoGiftValue);

  return {
    currency: "JPY",
    gross,
    net: Math.max(0, gross - total),
    annualNet: Math.max(0, (gross - total) * 12),
    total,
    rate: gross ? (total / gross) * 100 : 0,
    deductions,
    companyRetirement: Math.max(0, input.companyRetirement),
    furusato: {
      enabled: input.furusatoDonation > 0,
      donation: Math.max(0, input.furusatoDonation),
      limit: Math.max(0, input.furusatoLimit),
      credit: furusatoCredit,
      outOfPocket,
      giftValue,
      economicEffect: giftValue - outOfPocket,
      source: SOURCES.furusato,
    },
    ruleVersion: RULES.version,
  };
}
