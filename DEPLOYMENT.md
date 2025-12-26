# Vercel 배포 가이드

이 문서는 재무 데이터 시각화 분석 서비스를 Vercel에 배포하는 방법을 설명합니다.

## 배포 전 체크리스트

### 1. corp-data.json 생성

배포 전에 반드시 회사 데이터를 파싱해야 합니다:

```bash
# corp.xml 파일을 프로젝트에 배치 후
npm run parse-corp

# 또는 경로 지정
npx ts-node scripts/parse-corp-xml.ts "path/to/corp.xml"
```

`public/corp-data.json` 파일이 생성되었는지 확인하세요.

### 2. 환경 변수 준비

다음 환경 변수가 필요합니다:

- `NEXT_PUBLIC_OPENDART_API_KEY`: OpenDart API 키
- `GEMINI_API_KEY`: Google Gemini API 키

## Vercel 배포 방법

### 방법 1: GitHub 연동 (권장)

1. **GitHub 저장소 생성**
   ```bash
   git init
   git add .
   git commit -m "Initial commit"
   git remote add origin <your-github-repo-url>
   git push -u origin main
   ```

2. **Vercel 프로젝트 생성**
   - [Vercel](https://vercel.com)에 로그인
   - "New Project" 클릭
   - GitHub 저장소 선택
   - "Import" 클릭

3. **환경 변수 설정**
   - Project Settings → Environment Variables
   - 다음 변수 추가:
     - `NEXT_PUBLIC_OPENDART_API_KEY`: OpenDart API 키
     - `GEMINI_API_KEY`: Gemini API 키
   - Production, Preview, Development 모두 체크

4. **배포**
   - "Deploy" 클릭
   - 자동으로 빌드 및 배포 진행

### 방법 2: Vercel CLI

1. **Vercel CLI 설치**
   ```bash
   npm install -g vercel
   ```

2. **로그인**
   ```bash
   vercel login
   ```

3. **환경 변수 설정**
   ```bash
   vercel env add NEXT_PUBLIC_OPENDART_API_KEY
   vercel env add GEMINI_API_KEY
   ```

4. **배포**
   ```bash
   # 프로덕션 배포
   vercel --prod

   # 또는 미리보기 배포
   vercel
   ```

## 배포 후 확인사항

### 1. 빌드 성공 확인

Vercel 대시보드에서 빌드 로그를 확인하세요:
- ✓ 컴파일 성공
- ✓ 정적 페이지 생성
- ✓ API 라우트 배포

### 2. 기능 테스트

배포된 URL에서 다음 기능을 테스트하세요:

1. **회사 검색**
   - 검색창에 "삼성전자" 입력
   - 자동완성이 작동하는지 확인

2. **재무 데이터 조회**
   - 회사 선택 후 연도/보고서 선택
   - "재무 데이터 조회" 버튼 클릭
   - 차트가 정상적으로 표시되는지 확인

3. **AI 분석**
   - "AI 분석 시작" 버튼 클릭
   - 분석 결과가 표시되는지 확인

### 3. 에러 모니터링

Vercel 대시보드에서 실시간 로그를 확인하세요:
- Functions → Logs
- 에러 발생 시 즉시 확인 가능

## 문제 해결

### corp-data.json을 찾을 수 없음

**증상**: 회사 검색이 작동하지 않음

**해결방법**:
1. `public/corp-data.json` 파일이 있는지 확인
2. `.gitignore`에서 제외되어 있는지 확인
3. Git에 커밋되었는지 확인
   ```bash
   git add public/corp-data.json
   git commit -m "Add company data"
   git push
   ```

### API 키 오류

**증상**: "API key is not configured" 에러

**해결방법**:
1. Vercel 대시보드에서 환경 변수 확인
2. 변수 이름이 정확한지 확인
3. 재배포 (환경 변수 변경 후 필수)
   ```bash
   vercel --prod --force
   ```

### Serverless Function 타임아웃

**증상**: AI 분석 시 타임아웃 에러

**해결방법**:
1. `vercel.json` 파일 확인
2. `maxDuration` 설정 확인 (기본 30초)
3. Vercel 플랜 확인 (Pro 플랜은 더 긴 타임아웃 지원)

### 빌드 실패

**증상**: TypeScript 컴파일 에러

**해결방법**:
1. 로컬에서 빌드 테스트
   ```bash
   npm run build
   ```
2. 에러 수정 후 재배포

## 성능 최적화

### 1. 캐싱 설정

`vercel.json`에서 정적 파일 캐싱 설정:

```json
{
  "headers": [
    {
      "source": "/corp-data.json",
      "headers": [
        {
          "key": "Cache-Control",
          "value": "public, max-age=86400, immutable"
        }
      ]
    }
  ]
}
```

### 2. 이미지 최적화

Next.js Image 컴포넌트 사용 (필요시):

```tsx
import Image from 'next/image';
```

### 3. 코드 스플리팅

Next.js가 자동으로 처리하지만, 필요시 동적 import 사용:

```tsx
import dynamic from 'next/dynamic';

const HeavyComponent = dynamic(() => import('./HeavyComponent'), {
  loading: () => <LoadingSkeleton />,
});
```

## 커스텀 도메인 설정

1. Vercel 대시보드 → Settings → Domains
2. 도메인 입력 및 DNS 설정
3. SSL 인증서 자동 발급

## 모니터링 및 분석

### Vercel Analytics

1. Project Settings → Analytics
2. "Enable Analytics" 클릭
3. 실시간 트래픽 및 성능 모니터링

### 로그 확인

```bash
# Vercel CLI로 실시간 로그 확인
vercel logs
```

## 자동 배포 설정

GitHub 연동 시 자동 배포 규칙:

- `main` 브랜치 → 프로덕션 배포
- 다른 브랜치 → 미리보기 배포
- Pull Request → 자동 미리보기 생성

## 비용 관리

### 무료 플랜 제한

- 대역폭: 100GB/월
- Serverless Function 실행: 100GB-시간/월
- 빌드 시간: 6,000분/월

### 비용 절감 팁

1. 정적 파일 캐싱 활용
2. API 호출 최소화
3. 이미지 최적화
4. 불필요한 재배포 방지

## 추가 리소스

- [Vercel 문서](https://vercel.com/docs)
- [Next.js 배포 가이드](https://nextjs.org/docs/deployment)
- [Vercel CLI 문서](https://vercel.com/docs/cli)

## 지원

문제가 발생하면:
1. [Vercel 지원](https://vercel.com/support)
2. [Next.js 디스코드](https://nextjs.org/discord)
3. GitHub Issues

