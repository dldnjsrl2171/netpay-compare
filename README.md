# NetPay Compare

한국과 일본의 예상 급여 실수령액을 비교하는 서버 없는 정적 웹입니다.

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

현재 계산기는 UI와 비교 흐름을 검증하기 위한 `prototype-simplified-v1` 추정
규칙을 사용합니다. 실제 서비스 전에는 연도별 공식 세율표와 표준보수 등급
데이터로 교체해야 합니다.
