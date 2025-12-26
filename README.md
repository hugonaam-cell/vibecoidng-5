# 재무 데이터 시각화 분석 서비스

누구나 쉽게 이해할 수 있는 기업 재무제표 분석 및 시각화 서비스입니다.

## 주요 기능

### 단일 회사 분석
- 🔍 **회사 검색**: 한글 회사명 또는 종목코드로 빠른 검색
- 📊 **재무 데이터 시각화**: 재무상태표, 손익계산서를 보기 좋은 차트로 표현
- 🤖 **AI 분석**: Gemini AI를 활용한 쉬운 재무 분석
- 📱 **반응형 디자인**: 모바일, 태블릿, 데스크톱 모두 지원

### 두 회사 비교 (NEW!)
- 🆚 **비교 분석**: 두 회사를 선택하여 나란히 비교
- 📈 **투자자 지표**: ROE, ROA, 영업이익률, 성장률 등 핵심 지표 비교
- 🎯 **레이더 차트**: 수익성, 성장성, 안정성, 효율성을 한눈에 비교
- 🤖 **AI 투자 추천**: Gemini AI가 두 회사를 분석하고 명확한 투자 추천 제공
- ➕ **추가 추천**: 포트폴리오 다각화를 위한 제3의 회사 추천

## 기술 스택

- **프레임워크**: Next.js 14 (App Router)
- **언어**: TypeScript
- **스타일링**: Tailwind CSS
- **차트**: Recharts
- **AI**: Google Gemini API
- **데이터**: OpenDart API (금융감독원)
- **배포**: Vercel

## 시작하기

### 필수 요구사항

- Node.js 18.0 이상
- npm 또는 yarn

### 설치

1. 저장소 클론

```bash
git clone <repository-url>
cd vibecoidng-5
```

2. 의존성 설치

```bash
npm install
```

3. 환경 변수 설정

`.env.local` 파일을 생성하고 다음 내용을 추가하세요:

```env
NEXT_PUBLIC_OPENDART_API_KEY=your_opendart_api_key
GEMINI_API_KEY=your_gemini_api_key
```

**API 키 발급 방법:**

- **OpenDart API**: [https://opendart.fss.or.kr/](https://opendart.fss.or.kr/)에서 회원가입 후 API 키 발급
- **Gemini API**: [https://ai.google.dev/](https://ai.google.dev/)에서 API 키 발급

4. 회사 데이터 파싱

`corp.xml` 파일을 프로젝트 루트 또는 지정된 경로에 배치한 후:

```bash
npm run parse-corp
```

또는 파일 경로를 직접 지정:

```bash
npx ts-node scripts/parse-corp-xml.ts "path/to/corp.xml"
```

5. 개발 서버 실행

```bash
npm run dev
```

브라우저에서 [http://localhost:3000](http://localhost:3000)을 열어 확인하세요.

## 프로젝트 구조

```
vibecoidng-5/
├── app/                      # Next.js App Router
│   ├── api/                 # API Routes
│   │   ├── financial-data/  # OpenDart API 프록시
│   │   └── ai-analysis/     # Gemini AI 분석
│   ├── layout.tsx           # 루트 레이아웃
│   └── page.tsx             # 메인 페이지
├── components/              # React 컴포넌트
│   ├── charts/             # 차트 컴포넌트
│   ├── ui/                 # UI 컴포넌트
│   ├── CompanySearch.tsx   # 회사 검색
│   ├── FinancialDataForm.tsx
│   └── AIAnalysis.tsx
├── lib/                     # 유틸리티 함수
│   ├── corpData.ts         # 회사 데이터 로더
│   ├── opendart.ts         # OpenDart API 클라이언트
│   ├── gemini.ts           # Gemini AI 클라이언트
│   ├── chartDataProcessor.ts
│   ├── errorHandling.ts
│   └── prompts.ts
├── types/                   # TypeScript 타입 정의
│   └── financial.ts
├── scripts/                 # 유틸리티 스크립트
│   └── parse-corp-xml.ts   # XML 파서
└── public/                  # 정적 파일
    └── corp-data.json      # 생성된 회사 데이터
```

## 사용 방법

### 단일 회사 분석 모드
1. **회사 검색**: 검색창에 회사명 또는 종목코드 입력
2. **재무 데이터 조회**: 사업연도와 보고서 유형 선택 후 조회
3. **차트 확인**: 재무상태표, 손익계산서 차트 확인
4. **AI 분석**: "AI 분석 시작" 버튼 클릭하여 쉬운 설명 받기

### 두 회사 비교 모드
1. **모드 전환**: 상단의 "🆚 두 회사 비교" 버튼 클릭
2. **회사 선택**: 회사 A와 회사 B를 각각 선택
3. **데이터 조회**: 각 회사의 사업연도와 보고서 유형 선택
4. **비교 차트**: 레이더 차트, 수익성 비교, 성장성 비교, 핵심 지표 카드 확인
5. **AI 투자 추천**: "투자 추천 받기" 버튼 클릭하여 AI의 비교 분석 및 투자 추천 받기
6. **추가 추천**: "다른 회사도 추천받기" 버튼 클릭하여 포트폴리오 다각화를 위한 제3의 회사 추천 받기

## Vercel 배포

### 배포 전 준비

1. Vercel 계정 생성 및 프로젝트 연결
2. 환경 변수 설정:
   - `NEXT_PUBLIC_OPENDART_API_KEY`
   - `GEMINI_API_KEY`

### 배포 명령어

```bash
npm run build
vercel deploy
```

또는 GitHub 연동을 통한 자동 배포

### 주의사항

- `corp-data.json` 파일이 `public/` 디렉토리에 있는지 확인
- API 키가 Vercel 환경 변수에 올바르게 설정되었는지 확인
- Serverless Function 타임아웃 설정 확인 (AI 분석: 30초)

## 개발 가이드

### 새로운 차트 추가

1. `components/charts/` 디렉토리에 새 컴포넌트 생성
2. `lib/chartDataProcessor.ts`에 데이터 처리 로직 추가
3. `app/page.tsx`에서 컴포넌트 import 및 사용

### API 엔드포인트 추가

1. `app/api/` 디렉토리에 새 route 생성
2. `route.ts` 파일에 GET/POST 핸들러 구현
3. 필요시 `vercel.json`에 함수 설정 추가

## 라이선스

MIT License

## 데이터 출처

- 재무 데이터: 금융감독원 전자공시시스템 (DART)
- AI 분석: Google Gemini

## 문의

이슈나 질문이 있으시면 GitHub Issues를 통해 문의해주세요.
