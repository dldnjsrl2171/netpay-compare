# 한일 실수령 비교

한국과 일본의 예상 급여 실수령액과 추가 제도 차이를 비교하는 서버 없는
정적 웹입니다.

- 한·일 세금 및 사회보험 공제 비교
- Frankfurter 공개 API를 이용한 일일 환율 자동 조회
- 한국 법정 퇴직급여 예상액
- 일본 후루사토 납세의 공제·자기부담·답례품 참고 효과
- 한국 가정값과 일본 공공통계를 구분한 초봉 시나리오 그래프
- 한국어/일본어와 모바일 반응형 UI

## License audit

외부 재사용 조건 검토 기록은 로컬 `licenses/` 폴더에 저장합니다. 이 폴더에는
감사 메모와 근거 링크가 포함되며 `.gitignore`로 Git 추적에서 제외됩니다.

환율은 Frankfurter의 ECB 공급자 데이터만 요청합니다. 한국 초봉은 외부
라이선스가 불명확한 민간 통계를 사용하지 않고 연 3,600만원 가정 시나리오로
표시합니다.

현재 저장소에는 외부 이미지, 아이콘 라이브러리, 웹폰트, 복사한 기사 본문이
포함되어 있지 않습니다. `favicon.svg`, HTML, CSS와 JavaScript는 프로젝트
자체 제작물입니다. 공공기관 자료는 원문을 복제하지 않고 계산 근거와 링크만
제공합니다.

## 로컬 확인

ES module을 사용하므로 파일을 직접 여는 대신 정적 파일 서버로 실행합니다.

```bash
python3 -m http.server 8000
```

브라우저에서 `http://localhost:8000`을 엽니다.

## Cloudflare Pages

현재 Git 저장소는 아래 GitHub 원격 저장소의 `main` 브랜치를 사용합니다.

```text
https://github.com/dldnjsrl2171/netpay-compare
```

Cloudflare 대시보드에서 다음 순서로 연결합니다.

1. `Workers & Pages`로 이동합니다.
2. `Create application` → `Pages` → `Connect to Git`을 선택합니다.
3. GitHub 계정을 연결하고 `netpay-compare` 저장소 접근을 허용합니다.
4. 저장소를 선택한 뒤 아래 빌드 설정을 입력합니다.

- Production branch: `main`
- Framework preset: `None`
- Build command: 비워 둠
- Build output directory: `.`
- Root directory: 비워 둠

5. `Save and Deploy`를 선택합니다.

Git 연동이 완료되면 `main`에 push할 때마다 Cloudflare Pages가 자동으로
빌드·배포하므로 별도의 GitHub Actions는 필요하지 않습니다. 다른 브랜치와
Pull Request는 미리보기 배포로 생성됩니다.

2026-06-11 기준 Cloudflare Pages Free 플랜은 월 500회 빌드 한도를
제공하므로 이 정적 사이트의 일반적인 운영에는 별도 비용이 들지 않습니다.
도메인 구입 비용은 Cloudflare Pages 요금과 별개입니다.

배포 후 `Deployments`에서 커밋과 상태를 확인하고 다음 URL을 직접 엽니다.

- `/`
- `/about.html`
- `/privacy.html`
- `/terms.html`
- `/contact.html`
- `/robots.txt`

커스텀 도메인을 연결했다면 AdSense 신청에는 가능하면 최종 커스텀 도메인을
사용하고, 심사 중 사이트 전체를 공개 상태로 유지합니다.

## AdSense 신청 전 체크리스트

- 소개, 개인정보처리방침, 이용약관, 문의 페이지가 모든 화면에서 연결되는지 확인
- 계산기와 출처 링크가 모바일과 데스크톱에서 정상 동작하는지 확인
- 공사 중 문구, 빈 페이지, 깨진 링크와 테스트 광고 영역 제거
- AdSense에 제출할 도메인의 HTML을 직접 수정할 수 있는지 확인
- 승인용 코드는 Google이 발급한 `ca-pub-...` 값으로만 추가
- 계정에서 안내한 정확한 한 줄을 루트 `/ads.txt`에 추가
- 광고 도입 시 `_headers`의 CSP에 Google 광고 도메인을 허용
- 유럽 경제 지역, 영국, 스위스 등에 광고를 제공할 경우 Google 요구사항에 맞는
  동의 관리 플랫폼(CMP) 설정
- 실제 광고 사업자나 데이터 처리 방식이 달라지면 개인정보처리방침 갱신

`ads.txt`는 게시자 ID가 발급되기 전에 임의 값으로 만들지 않습니다. 승인 후
AdSense 화면에 표시된 줄을 그대로 사용해야 하며, 잘못된 판매자 정보는 정책
위반 위험이 있습니다.

현재 `_headers`의 Content Security Policy는 외부 광고 스크립트를 차단합니다.
이는 광고를 넣기 전에는 안전한 기본값입니다. AdSense 코드를 발급받은 뒤
Google이 안내하는 현재 도메인 목록에 맞춰 CSP를 수정해야 합니다.

## 계산 기준

현재 계산기는 2026년 공개 요율을 참고합니다. 실제 급여 공제는 상한·하한,
표준보수등급, 원천징수표, 가족공제 및 회사 처리 방식에 따라 달라질 수
있습니다.

후루사토 납세 세액공제는 현금 이익으로 합산하지 않으며, 한국 퇴직급여도 월
실수령액과 분리해 표시합니다.
