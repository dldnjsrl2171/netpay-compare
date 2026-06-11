import { RULES } from "./data.js";

const won = (value) => Math.max(0, Math.round(value / 10) * 10);
const yen = (value) => Math.max(0, Math.floor(value));

function monthlyGross(amount, period) {
  const safeAmount = Math.max(0, Number(amount) || 0);
  return period === "annual" ? safeAmount / 12 : safeAmount;
}

function bracketRate(value, brackets) {
  return brackets.find(([limit]) => value <= limit)?.[1] ?? brackets.at(-1)[1];
}

export function calculateKorea(input) {
  const gross = won(monthlyGross(input.salary, input.period));
  const taxable = Math.max(0, gross - Math.max(0, input.taxFree || 0));
  const pension =
    input.age === "over60"
      ? 0
      : Math.min(RULES.korea.pensionMonthlyCap, won(taxable * RULES.korea.pension));
  const health = won(taxable * RULES.korea.health);
  const care = won(health * RULES.korea.longTermCareOnHealth);
  const employment = won(taxable * RULES.korea.employment);
  const taxBase = Math.max(
    0,
    taxable - pension - health - care - employment - input.dependents * 150000,
  );
  const estimatedIncomeTax = taxBase * bracketRate(gross, RULES.korea.incomeTaxBrackets);
  const incomeTax = won(
    Math.max(0, estimatedIncomeTax - input.dependents * RULES.korea.dependentRelief),
  );
  const localTax = won(incomeTax * RULES.korea.localTaxOnIncomeTax);
  const deductions = { pension, health, care, employment, incomeTax, localTax };
  const total = Object.values(deductions).reduce((sum, value) => sum + value, 0);

  return {
    currency: "KRW",
    gross,
    net: Math.max(0, gross - total),
    annualNet: Math.max(0, (gross - total) * 12),
    total,
    rate: gross ? (total / gross) * 100 : 0,
    deductions,
    ruleVersion: RULES.version,
  };
}

export function calculateJapan(input) {
  const gross = yen(monthlyGross(input.salary, input.period));
  const health = yen(gross * RULES.japan.health);
  const care = input.age === "40to64" ? yen(gross * RULES.japan.care) : 0;
  const pension = input.age === "over65" ? 0 : yen(gross * RULES.japan.pension);
  const employment = yen(gross * RULES.japan.employment);
  const socialInsurance = health + care + pension + employment;
  const taxBase = Math.max(0, gross - socialInsurance - input.dependents * 38000);
  const incomeTax = yen(
    Math.max(
      0,
      taxBase * bracketRate(gross, RULES.japan.incomeTaxBrackets) -
        input.dependents * RULES.japan.dependentRelief,
    ),
  );
  const residentTax =
    input.residentTax === "yes"
      ? yen(Math.max(0, taxBase - 30000) * RULES.japan.residentTax)
      : 0;
  const deductions = { health, care, pension, employment, incomeTax, residentTax };
  const total = Object.values(deductions).reduce((sum, value) => sum + value, 0);

  return {
    currency: "JPY",
    gross,
    net: Math.max(0, gross - total),
    annualNet: Math.max(0, (gross - total) * 12),
    total,
    rate: gross ? (total / gross) * 100 : 0,
    deductions,
    ruleVersion: RULES.version,
  };
}
