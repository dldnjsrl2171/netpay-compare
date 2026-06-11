import { RULES, SOURCES } from "./data.js";

export async function fetchCurrentExchangeRate(signal) {
  const response = await fetch(RULES.exchange.endpoint, {
    headers: { Accept: "application/json" },
    signal,
  });
  if (!response.ok) throw new Error(`Exchange API returned ${response.status}`);

  const data = await response.json();
  const rate = Number(data.rate);
  if (!Number.isFinite(rate) || rate <= 0) throw new Error("Invalid exchange rate");

  return {
    krwPer100Jpy: rate * 100,
    date: data.date || new Date().toISOString().slice(0, 10),
    source: "European Central Bank via Frankfurter",
    sourceUrl: SOURCES.exchange,
  };
}
