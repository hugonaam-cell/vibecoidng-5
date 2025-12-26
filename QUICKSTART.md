# 빠른 시작 가이드

이 가이드를 따라 5분 안에 프로젝트를 실행할 수 있습니다.

## 1단계: 의존성 설치 (1분)

```bash
npm install
```

## 2단계: 환경 변수 설정 (2분)

`.env.local` 파일을 생성하고 다음 내용을 추가하세요:

```env
NEXT_PUBLIC_OPENDART_API_KEY=f0220a4569a265bfa28d5b68e0abcee31a08f8c8
GEMINI_API_KEY=AIzaSyB6ilCLTyxqIsUGpi-nrEZSWVclmEiK7hU
```

> ⚠️ **주의**: 프로덕션 환경에서는 반드시 본인의 API 키로 교체하세요!

## 3단계: 회사 데이터 파싱 (1분)

corp.xml 파일이 이미 있다면:

```bash
npx ts-node scripts/parse-corp-xml.ts "c:\Users\hugon\OneDrive\Documents\카카오톡 받은 파일\corp.xml"
```

또는 다른 경로:

```bash
npx ts-node scripts/parse-corp-xml.ts "path/to/your/corp.xml"
```

> ✅ `public/corp-data.json` 파일이 생성되었는지 확인하세요.

## 4단계: 개발 서버 실행 (1분)

```bash
npm run dev
```

브라우저에서 http://localhost:3000 을 열어보세요!

## 🎉 완료!

이제 다음을 시도해보세요:

### 단일 회사 분석
1. **회사 검색**: "삼성전자" 또는 "005930" 입력
2. **데이터 조회**: 2023년 사업보고서 선택
3. **차트 확인**: 재무상태표와 손익계산서 확인
4. **AI 분석**: "AI 분석 시작" 버튼 클릭

### 두 회사 비교 (NEW!)
1. **모드 전환**: 상단의 "🆚 두 회사 비교" 버튼 클릭
2. **회사 A 선택**: "삼성전자" 입력 및 2023년 사업보고서 조회
3. **회사 B 선택**: "SK하이닉스" 입력 및 2023년 사업보고서 조회
4. **비교 차트**: 레이더 차트와 수익성/성장성 비교 확인
5. **AI 투자 추천**: "투자 추천 받기" 버튼 클릭
6. **추가 추천**: "다른 회사도 추천받기" 버튼으로 제3의 회사 추천 받기

## 문제 해결

### corp-data.json이 없어요
```bash
# corp.xml 파일 경로를 확인하고 다시 실행
npx ts-node scripts/parse-corp-xml.ts "정확한/경로/corp.xml"
```

### API 키 오류가 나요
- `.env.local` 파일이 프로젝트 루트에 있는지 확인
- 파일 이름이 정확한지 확인 (`.env.local`, `.env`가 아님)
- 서버를 재시작하세요

### 포트 3000이 이미 사용 중이에요
```bash
# 다른 포트로 실행
PORT=3001 npm run dev
```

## 다음 단계

- [README.md](README.md) - 전체 문서 읽기
- [DEPLOYMENT.md](DEPLOYMENT.md) - Vercel 배포하기
- [PROJECT_SUMMARY.md](PROJECT_SUMMARY.md) - 프로젝트 상세 정보

## 도움이 필요하신가요?

GitHub Issues에 질문을 남겨주세요!

