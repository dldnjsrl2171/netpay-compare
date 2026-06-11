import { calculateJapan, calculateKorea } from "./calculators.js";
import { RULES, SOURCES, STARTING_SALARY } from "./data.js";
import { fetchCurrentExchangeRate } from "./exchange.js";

const translations = {
  ko: {
    skip: "계산기로 바로가기",
    brand: "한일 실수령 비교",
    navCalculator: "계산기",
    navStarting: "초봉 비교",
    navRates: "세율 근거",
    navAbout: "사이트 소개",
    heroTitle: "한국과 일본,<br><em>실제로 받는 월급</em>은 얼마일까요?",
    heroDescription:
      "세금과 사회보험을 제외한 예상 실수령액과 양국의 추가 제도 차이를 한 화면에서 확인하세요.",
    heroCta: "내 실수령액 확인하기",
    yearLabel: "계산 기준",
    modeLabel: "포함 항목",
    modeValue: "세금 · 보험 · 추가제도",
    calculatorTitle: "예상 실수령액을 비교하세요",
    tabKr: "한국",
    tabJp: "일본",
    tabCompare: "한·일 비교",
    estimateWarningTitle: "이 결과는 예상값입니다",
    estimateWarningBody:
      "실제 실수령액은 원천징수표, 보험 등급, 지역, 가족공제와 회사 처리 방식에 따라 달라질 수 있습니다.",
    exchangeKicker: "현재 환율",
    exchangeDirectionLabel: "환율 입력 방향",
    refreshRate: "현재 환율 다시 불러오기",
    matchSalary: "일본 급여를 같은 가치로 맞추기",
    autoRate: "자동 환율",
    manualRate: "사용자 지정 환율",
    fallbackRate: "기본 환율",
    rateLoading: "현재 환율을 불러오는 중입니다.",
    rateLoaded:
      "ECB 일일 기준환율을 Frankfurter로 조회했습니다. 은행의 실시간 매매환율과 차이가 날 수 있습니다.",
    rateFailed: "자동 조회에 실패해 저장된 기본 환율을 사용합니다. 직접 수정할 수 있습니다.",
    salaryMatched: "현재 환율로 일본 급여를 같은 가치에 맞췄습니다.",
    exchangeAsOf: "기준일 {date}",
    exchangeManualAsOf: "사용자가 직접 입력한 환율",
    exchangeFallbackAsOf: "저장된 기본 환율 · 기준일 {date}",
    krwToJpyAmount: "원화 금액",
    krwToJpyResult: "엔화 환산",
    mobileSwipeHint: "좌우로 스크롤해서 비교 확인",
    korea: "대한민국",
    japan: "일본",
    salary: "세전 급여",
    salaryType: "급여 기준",
    monthly: "월급",
    annual: "연봉",
    dependents: "부양가족",
    details: "상세 조건과 퇴직금",
    jpDetails: "상세 조건과 후루사토 납세",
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
    jpHealthRate: "건강보험 총요율(지역별)",
    jpHealthRateHint: "도쿄 2026년 9.85%. 다른 지역은 협회けんぽ 표의 총요율을 입력하세요.",
    serviceYears: "예상 근속연수",
    years: "년",
    furusatoDonation: "후루사토 기부액",
    furusatoLimit: "공제 가능 한도",
    giftValue: "답례품 추정 가치",
    companyRetirement: "회사 퇴직금·기업연금 연간액",
    krw: "원",
    jpy: "엔",
    versus: "실수령액 비교",
    monthlyNet: "월 예상 실수령액",
    annualNet: "연 예상 실수령액",
    deductionRate: "실효 공제율",
    employeeRate: "본인",
    totalRate: "전체",
    progressive: "누진세 예상",
    pensionKr: "국민연금",
    healthKr: "건강보험",
    careKr: "장기요양보험",
    employmentKr: "고용보험",
    incomeTax: "소득세",
    localTax: "지방소득세",
    healthJp: "건강보험(도쿄)",
    careJp: "개호보험",
    pensionJp: "후생연금",
    employmentJp: "고용보험",
    residentTaxLabel: "주민세",
    source: "근거",
    retirementTitle: "한국 법정 퇴직급여",
    retirementEstimate: "{years}년 근속 시 세전 예상액",
    retirementNotEligible: "계속근로 1년 미만은 법정 퇴직금 대상이 아닙니다.",
    retirementAnnual: "1년당 약 1개월 평균임금 · 연환산 약 8.33%",
    furusatoTitle: "후루사토 납세 예상 효과",
    taxCredit: "예상 세액공제",
    outOfPocket: "실질 자기부담",
    giftEffect: "답례품 참고 경제효과",
    noFurusato: "기부액을 입력하면 한도 내 공제와 답례품 효과를 확인할 수 있습니다.",
    furusatoWarning: "세액공제는 현금 수익이 아니며 신청 절차가 필요합니다.",
    comparisonTitle: "연간 실수령액과 보상 차이",
    withoutBenefits: "추가제도 제외",
    withBenefits: "추가제도 포함",
    annualNetOnly: "연 예상 실수령액",
    koreaAnnualCash: "한국 연 실수령 + 퇴직급여 적립분",
    japanAnnualCash: "일본 연 실수령 + 회사 퇴직제도",
    beforeBenefitGap: "월 실수령액 격차",
    afterBenefitGap: "연간 보상 참고 격차",
    koreaHigher: "한국이 약 {amount} 높음",
    japanHigher: "일본이 약 {amount} 높음",
    almostSame: "거의 동일",
    comparisonNote:
      "한국 퇴직급여는 퇴직 시 지급되는 세전 예상액입니다. 후루사토 답례품은 현금 보상에 합산하지 않습니다.",
    shareWarning: "공유 링크에는 현재 급여 조건이 포함됩니다.",
    copySummary: "결과 요약 복사",
    copyLink: "공유 링크 복사",
    copied: "클립보드에 복사했습니다.",
    copyFailed: "복사하지 못했습니다. 브라우저 권한을 확인해 주세요.",
    invalidSalary: "0보다 큰 급여를 입력해 주세요.",
    invalidTaxFree: "비과세액은 월 세전 급여를 넘을 수 없습니다.",
    resultCaveat: "참고용 예상치 · 실제 급여명세와 다를 수 있음",
    startingTitle: "한국·일본 초봉 시나리오 비교",
    startingDescription:
      "한국은 연 3,600만원 가정값, 일본은 후생노동성 공개 통계 참고치를 현재 환율로 비교합니다. 동일 조사 간 비교가 아닙니다.",
    koreaStartingInput: "한국 연 초봉 가정값",
    koreaStartingHint: "공식 통계가 아닌 비교용 기본값이며 직접 변경할 수 있습니다.",
    koreaStarting: "한국 가정 초봉",
    japanStarting: "일본 대졸 초임",
    monthlyEquivalent: "월 환산",
    convertedAnnual: "현재 환율 연 환산",
    surveyBasis: "조사 기준",
    ratesTitle: "어떤 세율을 적용했나요?",
    ratesDescription:
      "전체 보험료율과 근로자 부담률을 구분했습니다. 소득세는 누진세율을 사용한 예상값입니다.",
    koreaRates: "한국",
    japanRates: "일본(도쿄 기준)",
    rateDisclaimer:
      "실제 공제는 상한·하한, 표준보수등급, 가족공제와 원천징수표에 따라 달라질 수 있습니다.",
    healthPremiumBasis: "건강보험료의 13.14%",
    incomeTaxBasis: "소득세의 10%",
    methodTitle: "비교할 때 꼭 알아두세요",
    methodOneTitle: "예상 계산값",
    methodOneBody: "실제 원천징수표, 보험 등급, 회사 처리 방식에 따라 결과가 달라질 수 있습니다.",
    methodTwoTitle: "퇴직금은 별도 보상",
    methodTwoBody: "한국 퇴직금은 월 실수령액이 아니라 퇴직 시 지급되는 법정 급여입니다.",
    methodThreeTitle: "후루사토는 현금 수익이 아님",
    methodThreeBody:
      "세금을 기부 형태로 먼저 내는 구조이며, 답례품 가치만 별도 참고 효과로 표시합니다.",
    trustTitle: "투명하게 운영합니다",
    trustDescription:
      "계산 기준과 출처, 개인정보 처리 방식, 운영자 연락처를 공개하고 오류 제보를 반영합니다.",
    aboutLink: "사이트 소개",
    aboutLinkDescription: "서비스 목적과 계산·출처 관리 원칙",
    privacyLink: "개인정보처리방침",
    privacyLinkDescription: "입력값, 쿠키와 광고 데이터 처리 안내",
    termsLink: "이용약관",
    termsLinkDescription: "예상 계산 결과의 이용 범위와 책임",
    contactLink: "문의 및 오류 제보",
    contactLinkDescription: "계산 오류, 출처 정정, 권리 침해 신고",
    disclaimer:
      "본 결과는 2026년 공개 요율을 이용한 예상값이며 세무·법률 자문이 아닙니다.",
    metaTitle: "한일 실수령 비교 | 한국·일본 월급 계산기",
    metaDescription:
      "한국과 일본의 예상 실수령액, 법정 퇴직금과 후루사토 납세 효과를 비교하세요.",
  },
  ja: {
    skip: "計算機へ移動",
    brand: "韓日手取り比較",
    navCalculator: "計算機",
    navStarting: "初任給比較",
    navRates: "料率根拠",
    navAbout: "サイト紹介",
    heroTitle: "韓国と日本、<br><em>実際の手取り</em>はいくら？",
    heroDescription:
      "税金と社会保険料を差し引いた予想手取り額と、両国の追加制度の違いを一画面で確認できます。",
    heroCta: "手取り額を確認する",
    yearLabel: "計算基準",
    modeLabel: "比較項目",
    modeValue: "税金・保険・追加制度",
    calculatorTitle: "予想手取り額を比較",
    tabKr: "韓国",
    tabJp: "日本",
    tabCompare: "韓日比較",
    estimateWarningTitle: "この結果は予想値です",
    estimateWarningBody:
      "実際の手取り額は源泉徴収表、保険等級、地域、扶養控除、会社の処理方法により異なります。",
    exchangeKicker: "現在の為替",
    exchangeDirectionLabel: "為替入力の方向",
    refreshRate: "現在の為替を再取得",
    matchSalary: "日本の給与を同価値に合わせる",
    autoRate: "自動為替",
    manualRate: "ユーザー指定為替",
    fallbackRate: "基本為替",
    rateLoading: "現在の為替を取得しています。",
    rateLoaded:
      "ECBの日次参考為替をFrankfurter経由で取得しました。銀行のリアルタイム売買レートとは異なる場合があります。",
    rateFailed: "自動取得に失敗したため保存済みの基本為替を使用します。手動で変更できます。",
    salaryMatched: "現在の為替で日本の給与を同じ価値に合わせました。",
    exchangeAsOf: "基準日 {date}",
    exchangeManualAsOf: "ユーザーが直接入力した為替",
    exchangeFallbackAsOf: "保存済み基本為替・基準日 {date}",
    krwToJpyAmount: "ウォン金額",
    krwToJpyResult: "円換算",
    mobileSwipeHint: "左右にスクロールして比較",
    korea: "韓国",
    japan: "日本",
    salary: "額面給与",
    salaryType: "給与区分",
    monthly: "月給",
    annual: "年収",
    dependents: "扶養人数",
    details: "詳細条件と退職給付",
    jpDetails: "詳細条件とふるさと納税",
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
    jpHealthRate: "健康保険の総料率（地域別）",
    jpHealthRateHint: "東京は2026年9.85%。他地域は協会けんぽ表の総料率を入力してください。",
    serviceYears: "予想勤続年数",
    years: "年",
    furusatoDonation: "ふるさと納税額",
    furusatoLimit: "控除上限額",
    giftValue: "返礼品の推定価値",
    companyRetirement: "会社退職金・企業年金の年間額",
    krw: "ウォン",
    jpy: "円",
    versus: "手取り額比較",
    monthlyNet: "月の予想手取り額",
    annualNet: "年間予想手取り額",
    deductionRate: "実効控除率",
    employeeRate: "本人",
    totalRate: "全体",
    progressive: "累進税の予想",
    pensionKr: "国民年金",
    healthKr: "健康保険",
    careKr: "長期療養保険",
    employmentKr: "雇用保険",
    incomeTax: "所得税",
    localTax: "地方所得税",
    healthJp: "健康保険（東京）",
    careJp: "介護保険",
    pensionJp: "厚生年金",
    employmentJp: "雇用保険",
    residentTaxLabel: "住民税",
    source: "根拠",
    retirementTitle: "韓国の法定退職給付",
    retirementEstimate: "勤続{years}年の税引前予想額",
    retirementNotEligible: "勤続1年未満は法定退職金の対象外です。",
    retirementAnnual: "1年につき平均賃金約1か月分・年換算約8.33%",
    furusatoTitle: "ふるさと納税の予想効果",
    taxCredit: "予想税額控除",
    outOfPocket: "実質自己負担",
    giftEffect: "返礼品の参考経済効果",
    noFurusato: "寄附額を入力すると上限内控除と返礼品効果を確認できます。",
    furusatoWarning: "税額控除は現金収益ではなく、申請手続きが必要です。",
    comparisonTitle: "年間手取り額と報酬の差",
    withoutBenefits: "追加制度を除く",
    withBenefits: "追加制度を含む",
    annualNetOnly: "年間予想手取り額",
    koreaAnnualCash: "韓国の年手取り＋退職給付積立分",
    japanAnnualCash: "日本の年手取り＋会社退職制度",
    beforeBenefitGap: "月手取り額の差",
    afterBenefitGap: "年間報酬参考差",
    koreaHigher: "韓国が約{amount}高い",
    japanHigher: "日本が約{amount}高い",
    almostSame: "ほぼ同じ",
    comparisonNote:
      "韓国の退職給付は退職時に支給される税引前予想額です。ふるさと納税の返礼品は現金報酬に合算しません。",
    shareWarning: "共有リンクには現在の給与条件が含まれます。",
    copySummary: "結果をコピー",
    copyLink: "共有リンクをコピー",
    copied: "クリップボードにコピーしました。",
    copyFailed: "コピーできませんでした。ブラウザの権限をご確認ください。",
    invalidSalary: "0より大きい給与額を入力してください。",
    invalidTaxFree: "非課税額は月の額面給与を超えることができません。",
    resultCaveat: "参考用の予想値・実際の給与明細とは異なる場合があります",
    startingTitle: "韓国・日本の初任給シナリオ比較",
    startingDescription:
      "韓国は年3,600万ウォンの仮定値、日本は厚生労働省の公開統計参考値を現在の為替で比較します。同一調査の比較ではありません。",
    koreaStartingInput: "韓国の年間初任給仮定値",
    koreaStartingHint: "公式統計ではない比較用の初期値で、直接変更できます。",
    koreaStarting: "韓国の仮定初任給",
    japanStarting: "日本の大卒初任給",
    monthlyEquivalent: "月額換算",
    convertedAnnual: "現在為替の年換算",
    surveyBasis: "調査基準",
    ratesTitle: "どの料率を適用していますか？",
    ratesDescription:
      "保険料全体と本人負担率を分けて表示します。所得税は累進税率による予想値です。",
    koreaRates: "韓国",
    japanRates: "日本（東京基準）",
    rateDisclaimer:
      "実際の控除額は上限・下限、標準報酬等級、家族控除、源泉徴収表により異なります。",
    healthPremiumBasis: "健康保険料の13.14%",
    incomeTaxBasis: "所得税の10%",
    methodTitle: "比較前にご確認ください",
    methodOneTitle: "予想計算値",
    methodOneBody: "実際の源泉徴収表、保険等級、会社の処理方法により結果は異なります。",
    methodTwoTitle: "退職金は別の報酬",
    methodTwoBody: "韓国の退職金は月の手取りではなく、退職時に支給される法定給付です。",
    methodThreeTitle: "ふるさと納税は現金収益ではない",
    methodThreeBody:
      "税金を寄附として先に納める制度で、返礼品価値のみを別の参考効果として表示します。",
    trustTitle: "透明性を大切に運営します",
    trustDescription:
      "計算基準と出典、個人情報の取扱い、運営者の連絡先を公開し、誤りの報告を反映します。",
    aboutLink: "サイト紹介",
    aboutLinkDescription: "サービスの目的、計算方法、出典管理の方針",
    privacyLink: "プライバシーポリシー",
    privacyLinkDescription: "入力値、Cookie、広告データの取扱い",
    termsLink: "利用規約",
    termsLinkDescription: "予想計算結果の利用範囲と責任",
    contactLink: "お問い合わせ・誤りの報告",
    contactLinkDescription: "計算の誤り、出典訂正、権利侵害の申告",
    disclaimer:
      "本結果は2026年の公開料率を用いた予想値であり、税務・法律上の助言ではありません。",
    metaTitle: "韓日手取り比較 | 韓国・日本給与計算機",
    metaDescription:
      "韓国と日本の予想手取り額、韓国の法定退職金とふるさと納税効果を比較できます。",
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

const $ = (selector) => document.querySelector(selector);
const elements = {
  salary: { kr: $("#kr-salary"), jp: $("#jp-salary") },
  period: { kr: $("#kr-period"), jp: $("#jp-period") },
  dependents: { kr: $("#kr-dependents"), jp: $("#jp-dependents") },
  error: { kr: $("#kr-salary-error"), jp: $("#jp-salary-error") },
  result: { kr: $("#kr-result"), jp: $("#jp-result") },
  benefit: { kr: $("#kr-benefit"), jp: $("#jp-benefit") },
  panels: {
    kr: $('[data-country-panel="kr"]'),
    jp: $('[data-country-panel="jp"]'),
  },
  krTaxFree: $("#kr-tax-free"),
  krTaxFreeError: $("#kr-tax-free-error"),
  krAge: $("#kr-age"),
  krServiceYears: $("#kr-service-years"),
  jpResidentTax: $("#jp-resident-tax"),
  jpAge: $("#jp-age"),
  jpHealthRate: $("#jp-health-rate"),
  jpFurusatoDonation: $("#jp-furusato-donation"),
  jpFurusatoLimit: $("#jp-furusato-limit"),
  jpGiftValue: $("#jp-gift-value"),
  jpCompanyRetirement: $("#jp-company-retirement"),
  exchangeRate: $("#exchange-rate"),
  exchangeInputBase: $("#exchange-input-base"),
  exchangeInputQuote: $("#exchange-input-quote"),
  exchangeDirectionButtons: document.querySelectorAll("[data-exchange-direction]"),
  exchangeDirection: $("#exchange-direction"),
  exchangeStatus: $("#exchange-status"),
  oneJpyRate: $("#one-jpy-rate"),
  oneKrwRate: $("#one-krw-rate"),
  thousandKrwRate: $("#thousand-krw-rate"),
  exchangeTimestamp: $("#exchange-timestamp"),
  exchangeSourceLink: $("#exchange-source-link"),
  krwConvertAmount: $("#krw-convert-amount"),
  krwConvertResult: $("#krw-convert-result"),
  comparisonSummary: $("#comparison-summary"),
  comparisonContent: $("#comparison-content"),
  calculatorGrid: $("#calculator-grid"),
  mobileSwipeToast: $("#mobile-swipe-toast"),
  startingSalaryChart: $("#starting-salary-chart"),
  krStartingSalary: $("#kr-starting-salary"),
  ratesContent: $("#rates-content"),
  copyStatus: $("#copy-status"),
  benefitModeButtons: document.querySelectorAll("[data-benefit-mode]"),
};

const state = {
  language: detectLanguage(),
  tab: "compare",
  results: { kr: null, jp: null },
  exchange: {
    mode: "fallback",
    date: RULES.exchange.referenceDate,
    source: "static",
  },
  exchangeDirection: "jpyToKrw",
  jpSalaryIsMatched: true,
  swipeHintDismissed: false,
  includeBenefits: false,
};

function detectLanguage() {
  try {
    const stored = localStorage.getItem("salary-compare-language");
    if (stored === "ko" || stored === "ja") return stored;
  } catch {
    // Continue with browser settings.
  }
  const language = navigator.languages?.[0] || navigator.language || "";
  if (language.toLowerCase().startsWith("ja")) return "ja";
  if (language.toLowerCase().startsWith("ko")) return "ko";
  return Intl.DateTimeFormat().resolvedOptions().timeZone === "Asia/Tokyo" ? "ja" : "ko";
}

function t(key, replacements = {}) {
  let value = translations[state.language][key] ?? key;
  Object.entries(replacements).forEach(([name, replacement]) => {
    value = value.replace(`{${name}}`, replacement);
  });
  return value;
}

function locale() {
  return state.language === "ja" ? "ja-JP" : "ko-KR";
}

function parseAmount(value) {
  return Number(String(value).replace(/[^\d.]/g, "")) || 0;
}

function formatMoney(value, currency) {
  return new Intl.NumberFormat(locale(), {
    style: "currency",
    currency,
    maximumFractionDigits: 0,
  }).format(Math.round(value));
}

function formatNumber(value, digits = 0) {
  return new Intl.NumberFormat(locale(), { maximumFractionDigits: digits }).format(value);
}

function formatPercent(value) {
  return `${(value * 100).toFixed(value * 100 < 1 ? 2 : 3).replace(/0+$/, "").replace(/\.$/, "")}%`;
}

function formatInput(input) {
  const value = parseAmount(input.value);
  input.value = value ? formatNumber(value) : "";
}

function monthlyAmount(salary, period) {
  return period === "annual" ? salary / 12 : salary;
}

function readInputs() {
  return {
    kr: {
      salary: parseAmount(elements.salary.kr.value),
      period: elements.period.kr.value,
      dependents: Number(elements.dependents.kr.value),
      taxFree: Number(elements.krTaxFree.value) || 0,
      age: elements.krAge.value,
      serviceYears: Number(elements.krServiceYears.value) || 0,
    },
    jp: {
      salary: parseAmount(elements.salary.jp.value),
      period: elements.period.jp.value,
      dependents: Number(elements.dependents.jp.value),
      residentTax: elements.jpResidentTax.value,
      age: elements.jpAge.value,
      healthTotalRate: (Number(elements.jpHealthRate.value) || 9.85) / 100,
      furusatoDonation: Number(elements.jpFurusatoDonation.value) || 0,
      furusatoLimit: Number(elements.jpFurusatoLimit.value) || 0,
      furusatoGiftValue: Number(elements.jpGiftValue.value) || 0,
      companyRetirement: Number(elements.jpCompanyRetirement.value) || 0,
    },
    exchangeRate: getKrwPer100Jpy(),
  };
}

function getKrwPer100Jpy() {
  const displayedRate = Math.max(0.000001, Number(elements.exchangeRate.value) || 0);
  if (!displayedRate) return RULES.exchange.krwPer100Jpy;
  return state.exchangeDirection === "krwToJpy"
    ? 100000 / displayedRate
    : displayedRate;
}

function setDisplayedExchangeRate(krwPer100Jpy) {
  const displayedRate =
    state.exchangeDirection === "krwToJpy"
      ? 100000 / krwPer100Jpy
      : krwPer100Jpy;
  elements.exchangeRate.value = displayedRate.toFixed(2);
}

function setExchangeDirection(direction) {
  const canonicalRate = getKrwPer100Jpy();
  state.exchangeDirection = direction;
  elements.exchangeDirectionButtons.forEach((button) => {
    button.setAttribute(
      "aria-pressed",
      String(button.dataset.exchangeDirection === direction),
    );
  });
  const reverse = direction === "krwToJpy";
  elements.exchangeInputBase.textContent = reverse ? "1,000 KRW =" : "100 JPY =";
  elements.exchangeInputQuote.textContent = reverse ? "JPY" : "KRW";
  setDisplayedExchangeRate(canonicalRate);
  renderExchangeDetails();
  calculateAndRender();
}

function validate(country, salary) {
  const valid = salary > 0;
  elements.error[country].textContent = valid ? "" : t("invalidSalary");
  elements.salary[country].setAttribute("aria-invalid", String(!valid));
  return valid;
}

function rateText(item) {
  if (item.employeeRate === null) return t("progressive");
  const parts = [`${t("employeeRate")} ${formatPercent(item.employeeRate)}`];
  if (item.totalRate !== null) parts.push(`${t("totalRate")} ${formatPercent(item.totalRate)}`);
  return parts.join(" · ");
}

function renderResult(country, result) {
  const deductions = Object.entries(result.deductions)
    .map(
      ([key, item]) => `
        <div class="deduction-row">
          <dt>
            <span>${t(deductionLabels[country][key])}</span>
            <small>${rateText(item)}</small>
          </dt>
          <dd>
            <strong>− ${formatMoney(item.amount, result.currency)}</strong>
            <a href="${item.source}" target="_blank" rel="noreferrer">${t("source")}</a>
          </dd>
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
    <p class="result-caveat">${t("resultCaveat")}</p>
    <dl class="deduction-list">${deductions}</dl>
  `;
}

function renderBenefits() {
  const { kr, jp } = state.results;
  elements.benefit.kr.innerHTML = "";
  elements.benefit.jp.innerHTML = "";
  if (kr) {
    const eligible = kr.retirement.serviceYears >= 1;
    elements.benefit.kr.innerHTML = `
      <div class="benefit-heading">
        <span>+ KR</span>
        <h4>${t("retirementTitle")}</h4>
      </div>
      ${
        eligible
          ? `<strong>${formatMoney(kr.retirement.amount, "KRW")}</strong>
             <p>${t("retirementEstimate", { years: formatNumber(kr.retirement.serviceYears, 1) })}</p>
             <small>${t("retirementAnnual")}</small>`
          : `<p>${t("retirementNotEligible")}</p>`
      }
      <a href="${kr.retirement.source}" target="_blank" rel="noreferrer">${t("source")}</a>
    `;
  }

  if (jp) {
    const f = jp.furusato;
    elements.benefit.jp.innerHTML = `
      <div class="benefit-heading">
        <span>+ JP</span>
        <h4>${t("furusatoTitle")}</h4>
      </div>
      ${
        f.enabled
          ? `<dl class="benefit-values">
               <div><dt>${t("taxCredit")}</dt><dd>${formatMoney(f.credit, "JPY")}</dd></div>
               <div><dt>${t("outOfPocket")}</dt><dd>${formatMoney(f.outOfPocket, "JPY")}</dd></div>
               <div><dt>${t("giftEffect")}</dt><dd>${formatMoney(f.economicEffect, "JPY")}</dd></div>
             </dl>
             <small>${t("furusatoWarning")}</small>`
          : `<p>${t("noFurusato")}</p>`
      }
      <a href="${f.source}" target="_blank" rel="noreferrer">${t("source")}</a>
    `;
  }
}

function gapText(difference) {
  if (Math.abs(difference) < 1000) return t("almostSame");
  const amount = formatMoney(Math.abs(difference), "KRW");
  return difference > 0
    ? t("koreaHigher", { amount })
    : t("japanHigher", { amount });
}

function renderComparison(inputs) {
  const { kr, jp } = state.results;
  if (!kr || !jp) {
    elements.comparisonContent.innerHTML = "";
    return;
  }

  const jpMonthlyKrw = (jp.net * inputs.exchangeRate) / 100;
  const jpAnnualKrw = (jp.annualNet * inputs.exchangeRate) / 100;
  const jpRetirementKrw = (jp.companyRetirement * inputs.exchangeRate) / 100;
  const krAnnualCompensation =
    kr.annualNet + (state.includeBenefits ? kr.retirement.annualAccrual : 0);
  const jpAnnualCompensation =
    jpAnnualKrw + (state.includeBenefits ? jpRetirementKrw : 0);
  const krAnnualLabel = state.includeBenefits ? t("koreaAnnualCash") : t("annualNetOnly");
  const jpAnnualLabel = state.includeBenefits ? t("japanAnnualCash") : t("annualNetOnly");
  const max = Math.max(krAnnualCompensation, jpAnnualCompensation, 1);

  elements.comparisonContent.innerHTML = `
    <div class="gap-cards">
      <article>
        <span>${t("beforeBenefitGap")}</span>
        <strong>${gapText(kr.net - jpMonthlyKrw)}</strong>
      </article>
      <article>
        <span>${t("afterBenefitGap")}</span>
        <strong>${gapText(krAnnualCompensation - jpAnnualCompensation)}</strong>
      </article>
    </div>
    <div class="compensation-chart">
      <div class="compensation-row">
        <div><strong>KR</strong><span>${krAnnualLabel}</span></div>
        <div class="compensation-track">
          <span class="compensation-fill" style="--bar-width:${(krAnnualCompensation / max) * 100}%"></span>
        </div>
        <b>${formatMoney(krAnnualCompensation, "KRW")}</b>
      </div>
      <div class="compensation-row">
        <div><strong>JP</strong><span>${jpAnnualLabel}</span></div>
        <div class="compensation-track">
          <span class="compensation-fill compensation-fill--jp" style="--bar-width:${(jpAnnualCompensation / max) * 100}%"></span>
        </div>
        <b>${formatMoney(jpAnnualCompensation, "KRW")}</b>
      </div>
    </div>
    ${state.includeBenefits ? `<p class="comparison-note">${t("comparisonNote")}</p>` : ""}
  `;
}

function renderStartingSalary(inputs) {
  const krAnnual =
    Math.max(0, Number(elements.krStartingSalary.value)) || STARTING_SALARY.korea.annual;
  const jpAnnual = STARTING_SALARY.japan.monthly * 12;
  const jpAnnualKrw = (jpAnnual * inputs.exchangeRate) / 100;
  const max = Math.max(krAnnual, jpAnnualKrw);
  const labelKey = state.language === "ja" ? "labelJa" : "labelKo";

  elements.startingSalaryChart.innerHTML = `
    <div class="starting-bars">
      <article class="starting-card">
        <div class="starting-card-head"><span>KR</span><h3>${t("koreaStarting")}</h3></div>
        <strong>${formatMoney(krAnnual, "KRW")}</strong>
        <small>${t("monthlyEquivalent")}: ${formatMoney(krAnnual / 12, "KRW")}</small>
        <div class="starting-track"><i style="--bar-width:${(krAnnual / max) * 100}%"></i></div>
        <p>${STARTING_SALARY.korea[labelKey]}</p>
        <small class="scenario-source">${STARTING_SALARY.korea.sourceName}</small>
      </article>
      <article class="starting-card starting-card--jp">
        <div class="starting-card-head"><span>JP</span><h3>${t("japanStarting")}</h3></div>
        <strong>${formatMoney(jpAnnualKrw, "KRW")}</strong>
        <small>${t("convertedAnnual")}: ${formatMoney(jpAnnual, "JPY")}</small>
        <div class="starting-track"><i style="--bar-width:${(jpAnnualKrw / max) * 100}%"></i></div>
        <p>${STARTING_SALARY.japan[labelKey]} · ${STARTING_SALARY.japan.year}</p>
        <a href="${STARTING_SALARY.japan.sourceUrl}" target="_blank" rel="noreferrer">${STARTING_SALARY.japan.sourceName}</a>
      </article>
    </div>
    <p class="data-caution">${t("startingDescription")}</p>
  `;
}

function rateItem(label, employee, total, source) {
  return `
    <li>
      <div><strong>${label}</strong><span>${t("employeeRate")} ${employee}</span></div>
      <span>${total ? `${t("totalRate")} ${total}` : t("progressive")}</span>
      <a href="${source}" target="_blank" rel="noreferrer">${t("source")}</a>
    </li>
  `;
}

function renderRates() {
  elements.ratesContent.innerHTML = `
    <article class="rate-card">
      <div class="rate-card-title"><span>KR</span><h3>${t("koreaRates")}</h3></div>
      <ul>
        ${rateItem(t("pensionKr"), "4.75%", "9.5%", SOURCES.koreaPension)}
        ${rateItem(t("healthKr"), "3.595%", "7.19%", SOURCES.koreaHealth)}
        ${rateItem(t("careKr"), t("healthPremiumBasis"), null, SOURCES.koreaHealth)}
        ${rateItem(t("employmentKr"), "0.9%", null, SOURCES.koreaEmployment)}
        ${rateItem(t("incomeTax"), "6%–45%", null, SOURCES.koreaTax)}
        ${rateItem(t("localTax"), t("incomeTaxBasis"), null, SOURCES.koreaTax)}
      </ul>
    </article>
    <article class="rate-card rate-card--jp">
      <div class="rate-card-title"><span>JP</span><h3>${t("japanRates")}</h3></div>
      <ul>
        ${rateItem(t("healthJp"), "4.925%", "9.85%", SOURCES.japanTokyoHealth)}
        ${rateItem(t("careJp"), "0.81%", "1.62%", SOURCES.japanCare)}
        ${rateItem(t("pensionJp"), "9.15%", "18.3%", SOURCES.japanPension)}
        ${rateItem(t("employmentJp"), "0.5%", "1.35%", SOURCES.japanEmployment)}
        ${rateItem(t("incomeTax"), "5%–45% + 2.1%", null, SOURCES.japanTax)}
        ${rateItem(t("residentTaxLabel"), "약 10%", null, SOURCES.japanTax)}
      </ul>
    </article>
    <p class="data-caution">${t("rateDisclaimer")} · ${RULES.checkedAt}</p>
  `;
}

function calculateAndRender() {
  const inputs = readInputs();
  const krValid = validate("kr", inputs.kr.salary);
  const jpValid = validate("jp", inputs.jp.salary);
  const krMonthlyGross = monthlyAmount(inputs.kr.salary, inputs.kr.period);
  const krTaxFreeValid = inputs.kr.taxFree <= krMonthlyGross;
  elements.krTaxFreeError.textContent = krTaxFreeValid ? "" : t("invalidTaxFree");
  elements.krTaxFree.setAttribute("aria-invalid", String(!krTaxFreeValid));

  state.results.kr = krValid && krTaxFreeValid ? calculateKorea(inputs.kr) : null;
  state.results.jp = jpValid ? calculateJapan(inputs.jp) : null;

  if (state.results.kr) renderResult("kr", state.results.kr);
  else elements.result.kr.innerHTML = "";
  if (state.results.jp) renderResult("jp", state.results.jp);
  else elements.result.jp.innerHTML = "";
  renderBenefits();
  renderComparison(inputs);
  renderStartingSalary(inputs);
}

function renderExchangeStatus(message) {
  elements.exchangeStatus.textContent = message;
  elements.exchangeStatus.dataset.mode = state.exchange.mode;
}

function renderExchangeDetails() {
  const rate = getKrwPer100Jpy();
  elements.oneJpyRate.textContent = `${formatNumber(rate / 100, 4)} KRW`;
  elements.oneKrwRate.textContent = `${formatNumber(100 / rate, 6)} JPY`;
  elements.thousandKrwRate.textContent = `${formatNumber(100000 / rate, 2)} JPY`;
  const krwAmount = Math.max(0, Number(elements.krwConvertAmount.value) || 0);
  elements.krwConvertResult.textContent = formatMoney((krwAmount * 100) / rate, "JPY");
  elements.exchangeSourceLink.hidden = state.exchange.mode === "manual";

  if (state.exchange.mode === "auto") {
    elements.exchangeTimestamp.textContent = t("exchangeAsOf", { date: state.exchange.date });
  } else if (state.exchange.mode === "manual") {
    elements.exchangeTimestamp.textContent = t("exchangeManualAsOf");
  } else {
    elements.exchangeTimestamp.textContent = t("exchangeFallbackAsOf", {
      date: state.exchange.date,
    });
  }
}

function matchJapanSalary(showStatus = true) {
  const inputs = readInputs();
  const krMonthly = monthlyAmount(inputs.kr.salary, inputs.kr.period);
  const jpMonthly = (krMonthly * 100) / inputs.exchangeRate;
  const jpValue = elements.period.jp.value === "annual" ? jpMonthly * 12 : jpMonthly;
  elements.salary.jp.value = formatNumber(Math.round(jpValue));
  state.jpSalaryIsMatched = true;
  calculateAndRender();
  if (showStatus) renderExchangeStatus(t("salaryMatched"));
}

async function refreshExchangeRate({ matchInitial = false } = {}) {
  state.exchange.mode = "loading";
  renderExchangeStatus(t("rateLoading"));
  try {
    const rate = await fetchCurrentExchangeRate();
    setDisplayedExchangeRate(rate.krwPer100Jpy);
    state.exchange = { mode: "auto", date: rate.date, source: rate.source };
    renderExchangeStatus(t("rateLoaded"));
    renderExchangeDetails();
    if (matchInitial && state.jpSalaryIsMatched) matchJapanSalary(false);
    calculateAndRender();
  } catch {
    state.exchange = {
      mode: "fallback",
      date: RULES.exchange.referenceDate,
      source: "static",
    };
    setDisplayedExchangeRate(RULES.exchange.krwPer100Jpy);
    renderExchangeStatus(t("rateFailed"));
    renderExchangeDetails();
    calculateAndRender();
  }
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
  $("#meta-description").content = t("metaDescription");
  elements.exchangeDirection.setAttribute("aria-label", t("exchangeDirectionLabel"));
  formatInput(elements.salary.kr);
  formatInput(elements.salary.jp);
  if (state.exchange.mode === "auto") {
    renderExchangeStatus(t("rateLoaded"));
  } else if (state.exchange.mode === "fallback") {
    renderExchangeStatus(t("rateFailed"));
  } else if (state.exchange.mode === "manual") {
    renderExchangeStatus(t("manualRate"));
  } else if (state.exchange.mode === "loading") {
    renderExchangeStatus(t("rateLoading"));
  }
  renderExchangeDetails();
  renderRates();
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
  if (tab !== "compare") hideSwipeToast();
  queueSwipeToastUpdate();
}

function setBenefitMode(mode) {
  state.includeBenefits = mode === "with";
  elements.benefitModeButtons.forEach((button) => {
    button.setAttribute(
      "aria-pressed",
      String(button.dataset.benefitMode === mode),
    );
  });
  renderComparison(readInputs());
}

function showSwipeToast() {
  if (
    state.swipeHintDismissed ||
    state.tab !== "compare" ||
    !window.matchMedia("(max-width: 767px)").matches
  ) {
    return;
  }
  elements.mobileSwipeToast.hidden = false;
  window.requestAnimationFrame(() => elements.mobileSwipeToast.classList.add("is-visible"));
}

function hideSwipeToast({ dismiss = false } = {}) {
  if (dismiss) state.swipeHintDismissed = true;
  elements.mobileSwipeToast.classList.remove("is-visible");
  window.setTimeout(() => {
    if (!elements.mobileSwipeToast.classList.contains("is-visible")) {
      elements.mobileSwipeToast.hidden = true;
    }
  }, 180);
}

function shareParams() {
  const input = readInputs();
  return new URLSearchParams({
    mode: state.tab,
    kr: String(input.kr.salary),
    krPeriod: input.kr.period,
    krDeps: String(input.kr.dependents),
    krTaxFree: String(input.kr.taxFree),
    krAge: input.kr.age,
    krYears: String(input.kr.serviceYears),
    jp: String(input.jp.salary),
    jpPeriod: input.jp.period,
    jpDeps: String(input.jp.dependents),
    jpTax: input.jp.residentTax,
    jpAge: input.jp.age,
    jpHealthRate: String(input.jp.healthTotalRate * 100),
    donation: String(input.jp.furusatoDonation),
    donationLimit: String(input.jp.furusatoLimit),
    gift: String(input.jp.furusatoGiftValue),
    jpRetirement: String(input.jp.companyRetirement),
    krStarting: String(Number(elements.krStartingSalary.value) || STARTING_SALARY.korea.annual),
    benefitMode: state.includeBenefits ? "with" : "without",
    convertKrw: String(Number(elements.krwConvertAmount.value) || 0),
    exchangeDirection: state.exchangeDirection,
    rate: String(input.exchangeRate),
  });
}

function loadSharedValues() {
  const params = new URLSearchParams(location.search);
  if (!params.size) return false;
  const set = (element, key, allowed) => {
    const value = params.get(key);
    if (value !== null && value !== "" && (!allowed || allowed.includes(value))) {
      element.value = value;
    }
  };
  set(elements.salary.kr, "kr");
  set(elements.period.kr, "krPeriod", ["monthly", "annual"]);
  set(elements.dependents.kr, "krDeps", ["0", "1", "2", "3", "4"]);
  set(elements.krTaxFree, "krTaxFree");
  set(elements.krAge, "krAge", ["under60", "over60"]);
  set(elements.krServiceYears, "krYears");
  set(elements.salary.jp, "jp");
  set(elements.period.jp, "jpPeriod", ["monthly", "annual"]);
  set(elements.dependents.jp, "jpDeps", ["0", "1", "2", "3", "4"]);
  set(elements.jpResidentTax, "jpTax", ["yes", "no"]);
  set(elements.jpAge, "jpAge", ["under40", "40to64", "over65"]);
  set(elements.jpHealthRate, "jpHealthRate");
  set(elements.jpFurusatoDonation, "donation");
  set(elements.jpFurusatoLimit, "donationLimit");
  set(elements.jpGiftValue, "gift");
  set(elements.jpCompanyRetirement, "jpRetirement");
  set(elements.krStartingSalary, "krStarting");
  set(elements.krwConvertAmount, "convertKrw");
  const sharedRate = Number(params.get("rate"));
  const exchangeDirection = params.get("exchangeDirection");
  if (exchangeDirection === "jpyToKrw" || exchangeDirection === "krwToJpy") {
    state.exchangeDirection = exchangeDirection;
  }
  if (sharedRate > 0) setDisplayedExchangeRate(sharedRate);
  const benefitMode = params.get("benefitMode");
  if (benefitMode === "with" || benefitMode === "without") {
    state.includeBenefits = benefitMode === "with";
    elements.benefitModeButtons.forEach((button) => {
      button.setAttribute(
        "aria-pressed",
        String(button.dataset.benefitMode === benefitMode),
      );
    });
  }
  const mode = params.get("mode");
  if (["kr", "jp", "compare"].includes(mode)) state.tab = mode;
  state.jpSalaryIsMatched = false;
  state.exchange.mode = "manual";
  return true;
}

function resultSummary() {
  const { kr, jp } = state.results;
  if (!kr || !jp) return "";
  const input = readInputs();
  const jpKrw = (jp.net * input.exchangeRate) / 100;
  return [
    t("brand"),
    `${t("koreaAnnualCash")}: ${formatMoney(kr.annualNet + kr.retirement.annualAccrual, "KRW")}`,
    `${t("japanAnnualCash")}: ${formatMoney((jp.annualNet + jp.companyRetirement) * input.exchangeRate / 100, "KRW")}`,
    `${t("monthlyNet")} KR ${formatMoney(kr.net, "KRW")} / JP ${formatMoney(jpKrw, "KRW")}`,
    `100 JPY = ${formatNumber(input.exchangeRate, 2)} KRW`,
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
      localStorage.setItem("salary-compare-language", button.dataset.language);
    } catch {
      // Keep the choice for this session.
    }
    applyLanguage(button.dataset.language);
  });
});

document.querySelectorAll("[data-tab]").forEach((button) => {
  button.addEventListener("click", () => setTab(button.dataset.tab));
});

elements.benefitModeButtons.forEach((button) => {
  button.addEventListener("click", () => {
    setBenefitMode(button.dataset.benefitMode);
  });
});

elements.calculatorGrid.addEventListener(
  "scroll",
  () => {
    if (Math.abs(elements.calculatorGrid.scrollLeft) > 8) {
      hideSwipeToast({ dismiss: true });
    }
  },
  { passive: true },
);

let swipeHintFrame = 0;

function updateSwipeToastForViewport() {
  swipeHintFrame = 0;
  if (
    state.swipeHintDismissed ||
    state.tab !== "compare" ||
    !window.matchMedia("(max-width: 767px)").matches
  ) {
    hideSwipeToast();
    return;
  }

  const rect = elements.calculatorGrid.getBoundingClientRect();
  const entersFromBelow = rect.top <= window.innerHeight * 0.72;
  const remainsAboveHeader = rect.bottom >= 140;

  if (entersFromBelow && remainsAboveHeader) showSwipeToast();
  else hideSwipeToast();
}

function queueSwipeToastUpdate() {
  if (swipeHintFrame) return;
  swipeHintFrame = window.requestAnimationFrame(updateSwipeToastForViewport);
}

window.addEventListener("scroll", queueSwipeToastUpdate, { passive: true });
window.addEventListener("resize", queueSwipeToastUpdate);
queueSwipeToastUpdate();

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

elements.salary.jp.addEventListener("input", () => {
  state.jpSalaryIsMatched = false;
});

elements.exchangeRate.addEventListener("input", () => {
  state.exchange.mode = "manual";
  renderExchangeStatus(t("manualRate"));
  renderExchangeDetails();
});
elements.exchangeDirectionButtons.forEach((button) => {
  button.addEventListener("click", () => {
    setExchangeDirection(button.dataset.exchangeDirection);
  });
});
elements.krwConvertAmount.addEventListener("input", renderExchangeDetails);

$("#refresh-rate").addEventListener("click", () => refreshExchangeRate());
$("#match-jp-salary").addEventListener("click", () => matchJapanSalary());
$("#copy-link").addEventListener("click", () => {
  const url = new URL(location.href);
  url.search = shareParams().toString();
  copyText(url.toString());
});
$("#copy-summary").addEventListener("click", () => copyText(resultSummary()));

const hasSharedValues = loadSharedValues();
setTab(state.tab);
applyLanguage(state.language);
setExchangeDirection(state.exchangeDirection);
if (hasSharedValues) {
  renderExchangeStatus(t("manualRate"));
  renderExchangeDetails();
} else {
  refreshExchangeRate({ matchInitial: true });
}
