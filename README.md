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

## 로컬 확인

ES module을 사용하므로 파일을 직접 여는 대신 정적 파일 서버로 실행합니다.

```bash
python3 -m http.server 8000
```

브라우저에서 `http://localhost:8000`을 엽니다.

## Cloudflare Pages

GitHub 저장소를 Cloudflare Pages에 연결하고 아래처럼 설정합니다.

- Production branch: `main`
- Framework preset: `None`
- Build command: 비워 둠
- Build output directory: `/`

`main`에 push하면 Cloudflare Pages가 자동으로 새 버전을 배포합니다.

## 계산 기준

현재 계산기는 `2026-reference-v2` 참고 규칙을 사용합니다. 보험료율은 공개
자료를 반영했지만 실제 급여 공제는 상한·하한, 표준보수등급, 원천징수표,
가족공제 및 회사 처리 방식에 따라 달라질 수 있습니다.

후루사토 납세 세액공제는 현금 이익으로 합산하지 않으며, 한국 퇴직급여도 월
실수령액과 분리해 표시합니다.
