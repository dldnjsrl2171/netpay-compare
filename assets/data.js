export const SOURCES = Object.freeze({
  koreaRetirement:
    "https://www.easylaw.go.kr/CSP/CnpClsMain.laf?ccfNo=6&cciNo=2&cnpClsNo=2&csmSeq=514&popMenu=ov",
  koreaPension: "https://www.nps.or.kr/",
  koreaHealth: "https://www.nhis.or.kr/",
  koreaEmployment: "https://www.moel.go.kr/",
  koreaTax: "https://www.nts.go.kr/",
  japanPension:
    "https://www.nenkin.go.jp/service/kounen/hokenryo/ryogaku/ryogakuhyo/index.html",
  japanTokyoHealth: "https://www.kyoukaikenpo.or.jp/assets/R8_13tokyo.pdf",
  japanCare: "https://www.kyoukaikenpo.or.jp/about/business/insurance_rate/002/",
  japanEmployment: "https://www.mhlw.go.jp/content/001692566.pdf",
  japanTax: "https://www.nta.go.jp/taxes/shiraberu/taxanswer/shotoku/2260.htm",
  furusato: "https://www.nta.go.jp/taxes/shiraberu/taxanswer/shotoku/1155.htm",
  exchange: "https://frankfurter.dev/",
});

export const RULES = Object.freeze({
  version: "2026-reference-v2",
  year: 2026,
  checkedAt: "2026-06-11",
  korea: {
    pension: 0.0475,
    pensionTotal: 0.095,
    pensionMonthlyCap: 302575,
    health: 0.03595,
    healthTotal: 0.0719,
    longTermCareOnHealth: 0.1314,
    employment: 0.009,
    annualTaxBrackets: [
      [14000000, 0.06, 0],
      [50000000, 0.15, 1260000],
      [88000000, 0.24, 5760000],
      [150000000, 0.35, 15440000],
      [300000000, 0.38, 19940000],
      [500000000, 0.4, 25940000],
      [1000000000, 0.42, 35940000],
      [Infinity, 0.45, 65940000],
    ],
    localTaxOnIncomeTax: 0.1,
  },
  japan: {
    tokyoHealth: 0.04925,
    tokyoHealthTotal: 0.0985,
    care: 0.0081,
    careTotal: 0.0162,
    pension: 0.0915,
    pensionTotal: 0.183,
    employment: 0.005,
    annualTaxBrackets: [
      [1949000, 0.05, 0],
      [3299000, 0.1, 97500],
      [6949000, 0.2, 427500],
      [8999000, 0.23, 636000],
      [17999000, 0.33, 1536000],
      [39999000, 0.4, 2796000],
      [Infinity, 0.45, 4796000],
    ],
    reconstructionTax: 0.021,
    residentTax: 0.1,
  },
  exchange: {
    krwPer100Jpy: 920,
    referenceDate: "2026-06-11",
    endpoint: "https://api.frankfurter.dev/v2/rate/JPY/KRW?providers=ECB",
  },
});

export const STARTING_SALARY = Object.freeze({
  korea: {
    annual: 36000000,
    year: null,
    labelKo: "연 3,600만원 가정 시나리오",
    labelJa: "年3,600万ウォンの仮定シナリオ",
    sourceName: "프로젝트 가정값 · 외부 통계 미사용",
    sourceUrl: null,
  },
  japan: {
    monthly: 248300,
    year: 2024,
    labelKo: "대졸 신규 학졸자 월 임금 참고치",
    labelJa: "大学卒新規学卒者の月額賃金参考値",
    sourceName: "일본 후생노동성 임금구조기본통계조사",
    sourceUrl: "https://www.mhlw.go.jp/toukei/list/chinginkouzou.html",
  },
});
