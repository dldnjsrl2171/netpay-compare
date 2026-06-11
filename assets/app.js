import { calculateJapan, calculateKorea } from "./calculators.js";
import { RULES } from "./data.js";

const translations = {
  ko: {
    skip: "계산기로 바로가기",
    private: "입력값은 이 기기에서만 계산됩니다",
    eyebrow: "KOREA × JAPAN SALARY LAB",
    heroTitle: "숫자 너머의 선택,<br><em>실수령액</em>으로 비교하세요.",
    heroDescription: "한국과 일본의 급여 조건을 같은 눈높이에서 비교하는 간편 계산기입니다.",
    yearLabel: "계산 기준",
    modeLabel: "데이터 방식",
    modeValue: "프로토타입 추정",
    calculatorTitle: "어떤 조건을 비교할까요?",
    tabKr: "한국",
    tabJp: "일본",
    tabCompare: "한·일 비교",
    korea: "대한민국",
    japan: "일본",
    salary: "세전 급여",
    salaryType: "급여 기준",
    monthly: "월급",
    annual: "연봉",
    dependents: "부양가족",
    details: "상세 조건",
    taxFree: "월 비과세액",
    ageBand: "연령대",
    under60: "60세 미만",
    over60: "60세 이상",
    residentTax: "주민세",
    applied: "적용",
    firstYear: "미적용(첫해 등)",
    under40: "40세 미만",
    age40to64: "40~64세",
    over65: "65세 이상",
    krw: "원",
    jpy: "엔",
    monthlyNet: "월 예상 실수령액",
    annualNet: "연 예상 실수령액",
    deductionRate: "실효 공제율",
    pensionKr: "국민연금",
    healthKr: "건강보험",
    careKr: "장기요양보험",
    employmentKr: "고용보험",
    incomeTax: "소득세",
    localTax: "지방소득세",
    healthJp: "건강보험",
    careJp: "개호보험",
    pensionJp: "후생연금",
    employmentJp: "고용보험",
    residentTaxLabel: "주민세",
    comparisonTitle: "같은 통화로 다시 보기",
    exchangeRate: "100엔당 원화",
    koreaConverted: "한국 월 실수령액",
    japanConverted: "일본 월 실수령액",
    originalCurrency: "원 통화",
    chartKorea: "한국",
    chartJapan: "일본",
    comparisonNote: "환율과 간편 추정 규칙을 적용한 참고값입니다. 지역별 생활비는 포함하지 않습니다.",
    shareWarning: "공유 링크에는 현재 급여 조건이 포함됩니다.",
    copySummary: "결과 요약 복사",
    copyLink: "공유 링크 복사",
    copied: "클립보드에 복사했습니다.",
    copyFailed: "복사하지 못했습니다. 브라우저 권한을 확인해 주세요.",
    invalidSalary: "0보다 큰 급여를 입력해 주세요.",
    invalidTaxFree: "비과세액은 월 세전 급여를 넘을 수 없습니다.",
    ruleVersion: "적용 모델",
    methodTitle: "결과를 읽는 방법",
    methodOneTitle: "브라우저 안에서 계산",
    methodOneBody: "입력한 급여와 가족 정보는 서버로 전송하거나 저장하지 않습니다.",
    methodTwoTitle: "간편 추정 모델",
    methodTwoBody: "공개 요율을 단순화한 참고값이며 실제 급여명세서와 다를 수 있습니다.",
    methodThreeTitle: "생활비는 별도 비교",
    methodThreeBody: "환율 변동과 지역별 생활비는 실수령액 차이에 포함하지 않습니다.",
    disclaimer:
      "본 결과는 프로토타입 예상값이며 세무·법률 자문이 아닙니다. 적용 모델: prototype-simplified-v1.",
    metaTitle: "NetPay Compare | 한·일 실수령액 비교",
    metaDescription: "한국과 일본의 월 예상 실수령액과 공제 내역을 한 화면에서 비교하세요.",
  },
  ja: {
    skip: "計算機へ移動",
    private: "入力内容はこの端末内でのみ計算されます",
    eyebrow: "KOREA × JAPAN SALARY LAB",
    heroTitle: "数字の先にある選択を、<br><em>手取り額</em>で比べよう。",
    heroDescription: "韓国と日本の給与条件を同じ基準で比較できるシンプルな計算機です。",
    yearLabel: "計算基準",
    modeLabel: "データ方式",
    modeValue: "プロトタイプ推計",
    calculatorTitle: "どの条件を比較しますか？",
    tabKr: "韓国",
    tabJp: "日本",
    tabCompare: "韓日比較",
    korea: "韓国",
    japan: "日本",
    salary: "額面給与",
    salaryType: "給与区分",
    monthly: "月給",
    annual: "年収",
    dependents: "扶養人数",
    details: "詳細条件",
    taxFree: "月の非課税額",
    ageBand: "年齢区分",
    under60: "60歳未満",
    over60: "60歳以上",
    residentTax: "住民税",
    applied: "適用",
    firstYear: "未適用（初年度など）",
    under40: "40歳未満",
    age40to64: "40～64歳",
    over65: "65歳以上",
    krw: "ウォン",
    jpy: "円",
    monthlyNet: "月の予想手取り額",
    annualNet: "年間予想手取り額",
    deductionRate: "実効控除率",
    pensionKr: "国民年金",
    healthKr: "健康保険",
    careKr: "長期療養保険",
    employmentKr: "雇用保険",
    incomeTax: "所得税",
    localTax: "地方所得税",
    healthJp: "健康保険",
    careJp: "介護保険",
    pensionJp: "厚生年金",
    employmentJp: "雇用保険",
    residentTaxLabel: "住民税",
    comparisonTitle: "同じ通貨で比較",
    exchangeRate: "100円あたりのウォン",
    koreaConverted: "韓国の月手取り額",
    japanConverted: "日本の月手取り額",
    originalCurrency: "元の通貨",
    chartKorea: "韓国",
    chartJapan: "日本",
    comparisonNote: "為替レートと簡易推計ルールによる参考値です。地域別の生活費は含みません。",
    shareWarning: "共有リンクには現在の給与条件が含まれます。",
    copySummary: "結果をコピー",
    copyLink: "共有リンクをコピー",
    copied: "クリップボードにコピーしました。",
    copyFailed: "コピーできませんでした。ブラウザの権限をご確認ください。",
    invalidSalary: "0より大きい給与額を入力してください。",
    invalidTaxFree: "非課税額は月の額面給与を超えることができません。",
    ruleVersion: "適用モデル",
    methodTitle: "結果の見方",
    methodOneTitle: "ブラウザ内で計算",
    methodOneBody: "入力した給与や家族情報をサーバーへ送信・保存しません。",
    methodTwoTitle: "簡易推計モデル",
    methodTwoBody: "公開料率を簡略化した参考値であり、実際の給与明細とは異なる場合があります。",
    methodThreeTitle: "生活費は別途比較",
    methodThreeBody: "為替変動や地域別の生活費は手取り額の差に含まれません。",
    disclaimer:
      "本結果はプロトタイプの予想値であり、税務・法律上の助言ではありません。モデル: prototype-simplified-v1.",
    metaTitle: "NetPay Compare | 韓国・日本の手取り額比較",
    metaDescription: "韓国と日本の月間予想手取り額と控除内訳を一画面で比較できます。",
  },
};

const deductionLabels = {
  kr: {
    pension: "pensionKr",
    health: "healthKr",
    care: "careKr",
    employment: "employmentKr",
    incomeTax: "incomeTax",
    localTax: "localTax",
  },
  jp: {
    health: "healthJp",
    care: "careJp",
    pension: "pensionJp",
    employment: "employmentJp",
    incomeTax: "incomeTax",
    residentTax: "residentTaxLabel",
  },
};

const elements = {
  salary: {
    kr: document.querySelector("#kr-salary"),
    jp: document.querySelector("#jp-salary"),
  },
  period: {
    kr: document.querySelector("#kr-period"),
    jp: document.querySelector("#jp-period"),
  },
  dependents: {
    kr: document.querySelector("#kr-dependents"),
    jp: document.querySelector("#jp-dependents"),
  },
  error: {
    kr: document.querySelector("#kr-salary-error"),
    jp: document.querySelector("#jp-salary-error"),
  },
  result: {
    kr: document.querySelector("#kr-result"),
    jp: document.querySelector("#jp-result"),
  },
  panels: {
    kr: document.querySelector('[data-country-panel="kr"]'),
    jp: document.querySelector('[data-country-panel="jp"]'),
  },
  krTaxFree: document.querySelector("#kr-tax-free"),
  krTaxFreeError: document.querySelector("#kr-tax-free-error"),
  krAge: document.querySelector("#kr-age"),
  jpResidentTax: document.querySelector("#jp-resident-tax"),
  jpAge: document.querySelector("#jp-age"),
  exchangeRate: document.querySelector("#exchange-rate"),
  comparisonSummary: document.querySelector("#comparison-summary"),
  comparisonContent: document.querySelector("#comparison-content"),
  calculatorGrid: document.querySelector("#calculator-grid"),
  copyStatus: document.querySelector("#copy-status"),
};

const state = {
  language: detectLanguage(),
  tab: "compare",
  results: { kr: null, jp: null },
};

function detectLanguage() {
  try {
    const stored = localStorage.getItem("netpay-language");
    if (stored === "ko" || stored === "ja") return stored;
  } catch {
    // Language selection still works for the current session.
  }

  const primaryLanguage = navigator.languages?.[0] || navigator.language || "";
  if (primaryLanguage.toLowerCase().startsWith("ja")) return "ja";
  if (primaryLanguage.toLowerCase().startsWith("ko")) return "ko";

  const timezone = Intl.DateTimeFormat().resolvedOptions().timeZone;
  if (timezone === "Asia/Tokyo") return "ja";
  return "ko";
}

function t(key) {
  return translations[state.language][key] ?? key;
}

function parseAmount(value) {
  return Number(String(value).replace(/[^\d]/g, "")) || 0;
}

function locale() {
  return state.language === "ja" ? "ja-JP" : "ko-KR";
}

function formatMoney(value, currency) {
  return new Intl.NumberFormat(locale(), {
    style: "currency",
    currency,
    maximumFractionDigits: 0,
  }).format(Math.round(value));
}

function formatInput(input) {
  const value = parseAmount(input.value);
  input.value = value ? new Intl.NumberFormat(locale()).format(value) : "";
}

function readInputs() {
  return {
    kr: {
      salary: parseAmount(elements.salary.kr.value),
      period: elements.period.kr.value,
      dependents: Number(elements.dependents.kr.value),
      taxFree: Number(elements.krTaxFree.value) || 0,
      age: elements.krAge.value,
    },
    jp: {
      salary: parseAmount(elements.salary.jp.value),
      period: elements.period.jp.value,
      dependents: Number(elements.dependents.jp.value),
      residentTax: elements.jpResidentTax.value,
      age: elements.jpAge.value,
    },
    exchangeRate: Math.max(1, Number(elements.exchangeRate.value) || RULES.exchange.krwPer100Jpy),
  };
}

function validate(country, salary) {
  const valid = salary > 0;
  elements.error[country].textContent = valid ? "" : t("invalidSalary");
  elements.salary[country].setAttribute("aria-invalid", String(!valid));
  return valid;
}

function renderResult(country, result) {
  const deductions = Object.entries(result.deductions)
    .map(
      ([key, value]) => `
        <div>
          <dt>${t(deductionLabels[country][key])}</dt>
          <dd>− ${formatMoney(value, result.currency)}</dd>
        </div>
      `,
    )
    .join("");

  elements.result[country].innerHTML = `
    <div class="result-main">
      <span>${t("monthlyNet")}</span>
      <strong>${formatMoney(result.net, result.currency)}</strong>
    </div>
    <div class="result-meta">
      <span>${t("annualNet")} ${formatMoney(result.annualNet, result.currency)}</span>
      <span>${t("deductionRate")} ${result.rate.toFixed(1)}%</span>
    </div>
    <p class="rule-version">${t("ruleVersion")}: ${result.ruleVersion}</p>
    <dl class="deduction-list">${deductions}</dl>
  `;
}

function renderComparison(inputs) {
  const { kr, jp } = state.results;
  if (!kr || !jp) {
    elements.comparisonContent.innerHTML = "";
    return;
  }

  const jpInKrw = Math.round((jp.net * inputs.exchangeRate) / 100);
  const max = Math.max(kr.net, jpInKrw, 1);
  const krWidth = Math.max(8, (kr.net / max) * 100);
  const jpWidth = Math.max(8, (jpInKrw / max) * 100);

  elements.comparisonContent.innerHTML = `
    <div class="comparison-cards">
      <article class="comparison-card">
        <span>${t("koreaConverted")}</span>
        <strong>${formatMoney(kr.net, "KRW")}</strong>
        <small>${t("originalCurrency")}: ${formatMoney(kr.net, "KRW")}</small>
      </article>
      <article class="comparison-card comparison-card--jp">
        <span>${t("japanConverted")}</span>
        <strong>${formatMoney(jpInKrw, "KRW")}</strong>
        <small>${t("originalCurrency")}: ${formatMoney(jp.net, "JPY")}</small>
      </article>
    </div>
    <div class="bar-chart" role="img" aria-label="${t("comparisonTitle")}">
      <div class="bar-row">
        <span class="bar-label">${t("chartKorea")}</span>
        <div class="bar-track">
          <div class="bar-fill" style="--bar-width: ${krWidth}%">${Math.round(krWidth)}%</div>
        </div>
      </div>
      <div class="bar-row">
        <span class="bar-label">${t("chartJapan")}</span>
        <div class="bar-track">
          <div class="bar-fill bar-fill--jp" style="--bar-width: ${jpWidth}%">${Math.round(jpWidth)}%</div>
        </div>
      </div>
    </div>
    <p class="comparison-note">
      ${t("comparisonNote")} 100 JPY = ${new Intl.NumberFormat(locale()).format(inputs.exchangeRate)} KRW
      (${RULES.exchange.referenceDate})
    </p>
  `;
}

function calculateAndRender() {
  const inputs = readInputs();
  const krValid = validate("kr", inputs.kr.salary);
  const jpValid = validate("jp", inputs.jp.salary);
  const krMonthlyGross =
    inputs.kr.period === "annual" ? inputs.kr.salary / 12 : inputs.kr.salary;
  const krTaxFreeValid = inputs.kr.taxFree <= krMonthlyGross;
  elements.krTaxFreeError.textContent = krTaxFreeValid ? "" : t("invalidTaxFree");
  elements.krTaxFree.setAttribute("aria-invalid", String(!krTaxFreeValid));

  state.results.kr = krValid && krTaxFreeValid ? calculateKorea(inputs.kr) : null;
  state.results.jp = jpValid ? calculateJapan(inputs.jp) : null;

  if (state.results.kr) renderResult("kr", state.results.kr);
  else elements.result.kr.innerHTML = "";
  if (state.results.jp) renderResult("jp", state.results.jp);
  else elements.result.jp.innerHTML = "";

  renderComparison(inputs);
}

function applyLanguage(language) {
  state.language = language;
  document.documentElement.lang = language;

  document.querySelectorAll("[data-i18n]").forEach((element) => {
    element.textContent = t(element.dataset.i18n);
  });
  document.querySelectorAll("[data-i18n-html]").forEach((element) => {
    element.innerHTML = t(element.dataset.i18nHtml);
  });
  document.querySelectorAll("[data-language]").forEach((button) => {
    button.setAttribute("aria-pressed", String(button.dataset.language === language));
  });

  document.title = t("metaTitle");
  document.querySelector("#meta-description").content = t("metaDescription");
  formatInput(elements.salary.kr);
  formatInput(elements.salary.jp);
  calculateAndRender();
}

function setTab(tab) {
  state.tab = tab;
  document.querySelectorAll("[data-tab]").forEach((button) => {
    button.setAttribute("aria-selected", String(button.dataset.tab === tab));
  });

  elements.panels.kr.classList.toggle("is-hidden", tab === "jp");
  elements.panels.jp.classList.toggle("is-hidden", tab === "kr");
  elements.comparisonSummary.classList.toggle("is-hidden", tab !== "compare");
  elements.calculatorGrid.classList.toggle("is-single", tab !== "compare");
}

function shareParams() {
  const inputs = readInputs();
  return new URLSearchParams({
    mode: state.tab,
    kr: String(inputs.kr.salary),
    krPeriod: inputs.kr.period,
    krDeps: String(inputs.kr.dependents),
    krTaxFree: String(inputs.kr.taxFree),
    krAge: inputs.kr.age,
    jp: String(inputs.jp.salary),
    jpPeriod: inputs.jp.period,
    jpDeps: String(inputs.jp.dependents),
    jpTax: inputs.jp.residentTax,
    jpAge: inputs.jp.age,
    rate: String(inputs.exchangeRate),
  });
}

function loadSharedValues() {
  const params = new URLSearchParams(location.search);
  if (!params.size) return;

  const setValue = (element, key, allowedValues) => {
    const value = params.get(key);
    if (
      value !== null &&
      value !== "" &&
      (!allowedValues || allowedValues.includes(value))
    ) {
      element.value = value;
    }
  };

  setValue(elements.salary.kr, "kr");
  setValue(elements.period.kr, "krPeriod", ["monthly", "annual"]);
  setValue(elements.dependents.kr, "krDeps", ["0", "1", "2", "3", "4"]);
  setValue(elements.krTaxFree, "krTaxFree");
  setValue(elements.krAge, "krAge", ["under60", "over60"]);
  setValue(elements.salary.jp, "jp");
  setValue(elements.period.jp, "jpPeriod", ["monthly", "annual"]);
  setValue(elements.dependents.jp, "jpDeps", ["0", "1", "2", "3", "4"]);
  setValue(elements.jpResidentTax, "jpTax", ["yes", "no"]);
  setValue(elements.jpAge, "jpAge", ["under40", "40to64", "over65"]);
  setValue(elements.exchangeRate, "rate");

  const mode = params.get("mode");
  if (["kr", "jp", "compare"].includes(mode)) state.tab = mode;
}

function resultSummary() {
  const { kr, jp } = state.results;
  if (!kr || !jp) return "";
  const inputs = readInputs();
  const jpInKrw = Math.round((jp.net * inputs.exchangeRate) / 100);
  return [
    "NetPay Compare",
    `${t("koreaConverted")}: ${formatMoney(kr.net, "KRW")} (${t("deductionRate")} ${kr.rate.toFixed(1)}%)`,
    `${t("japanConverted")}: ${formatMoney(jp.net, "JPY")} / ${formatMoney(jpInKrw, "KRW")} (${t("deductionRate")} ${jp.rate.toFixed(1)}%)`,
    `100 JPY = ${inputs.exchangeRate} KRW`,
    t("comparisonNote"),
  ].join("\n");
}

async function copyText(text) {
  try {
    await navigator.clipboard.writeText(text);
    elements.copyStatus.textContent = t("copied");
  } catch {
    elements.copyStatus.textContent = t("copyFailed");
  }
  window.setTimeout(() => {
    elements.copyStatus.textContent = "";
  }, 3000);
}

document.querySelectorAll("[data-language]").forEach((button) => {
  button.addEventListener("click", () => {
    try {
      localStorage.setItem("netpay-language", button.dataset.language);
    } catch {
      // Keep the selected language for the current session.
    }
    applyLanguage(button.dataset.language);
  });
});

document.querySelectorAll("[data-tab]").forEach((button) => {
  button.addEventListener("click", () => setTab(button.dataset.tab));
});

document.querySelectorAll("input, select").forEach((input) => {
  input.addEventListener("input", calculateAndRender);
  input.addEventListener("change", calculateAndRender);
});

Object.values(elements.salary).forEach((input) => {
  input.addEventListener("blur", () => formatInput(input));
  input.addEventListener("focus", () => {
    input.value = String(parseAmount(input.value) || "");
  });
});

document.querySelector("#copy-link").addEventListener("click", () => {
  const url = new URL(location.href);
  url.search = shareParams().toString();
  copyText(url.toString());
});

document.querySelector("#copy-summary").addEventListener("click", () => {
  copyText(resultSummary());
});

loadSharedValues();
setTab(state.tab);
applyLanguage(state.language);
