# Vercel 배포 가이드

현재 호스트 이름에 한글이 포함되어 있어 Vercel CLI 직접 로그인에 문제가 있습니다.
다음 두 가지 방법 중 하나를 선택하여 배포할 수 있습니다.

## 방법 1: Vercel 토큰 사용 (CLI)

### 1단계: Vercel 토큰 생성

1. https://vercel.com/account/tokens 접속
2. "Create Token" 클릭
3. 토큰 이름 입력 (예: "vibecoidng-5-deploy")
4. Scope 선택 (Full Account 권장)
5. "Create" 클릭하여 토큰 생성
6. **생성된 토큰을 안전한 곳에 복사** (다시 볼 수 없습니다!)

### 2단계: 토큰으로 배포

PowerShell에서 다음 명령어 실행:

```powershell
# 토큰을 환경 변수로 설정
$env:VERCEL_TOKEN = "여기에_생성한_토큰_붙여넣기"

# 배포 실행
vercel --token=$env:VERCEL_TOKEN --yes
```

또는 제공된 스크립트 사용:

```powershell
.\deploy-with-token.ps1 "여기에_생성한_토큰_붙여넣기"
```

### 3단계: 프로덕션 배포

개발 배포가 성공하면, 프로덕션으로 배포:

```powershell
vercel --prod --token=$env:VERCEL_TOKEN --yes
```

---

## 방법 2: GitHub 연동 배포 (권장 ⭐)

가장 쉽고 안정적인 방법입니다. 한 번만 설정하면 이후 자동으로 배포됩니다.

### 1단계: GitHub에 코드 푸시

```powershell
# Git 초기화 (아직 안 했다면)
git init

# .gitignore 확인 (.env.local이 포함되어 있는지)
git add .
git commit -m "Initial commit: Financial Data Visualization Service"

# GitHub 저장소 생성 후 연결
git remote add origin https://github.com/your-username/vibecoidng-5.git
git branch -M main
git push -u origin main
```

### 2단계: Vercel에서 프로젝트 Import

1. https://vercel.com 접속 및 로그인
2. "Add New..." → "Project" 클릭
3. "Import Git Repository" 선택
4. GitHub 계정 연결 (처음이라면)
5. `vibecoidng-5` 저장소 선택
6. "Import" 클릭

### 3단계: 환경 변수 설정

프로젝트 설정 페이지에서:

1. "Environment Variables" 섹션으로 이동
2. 다음 환경 변수 추가:

   ```
   NEXT_PUBLIC_OPENDART_API_KEY = f0220a4569a265bfa28d5b68e0abcee31a08f8c8
   GEMINI_API_KEY = AIzaSyB6ilCLTyxqIsUGpi-nrEZSWVclmEiK7hU
   ```

3. "Deploy" 클릭

### 4단계: 자동 배포 확인

- 이제 `main` 브랜치에 푸시할 때마다 자동으로 배포됩니다!
- PR을 생성하면 Preview 배포가 자동으로 생성됩니다.

---

## 배포 후 확인 사항

### ✅ 체크리스트

- [ ] 배포 URL 접속 확인
- [ ] 회사 검색 기능 작동 확인
- [ ] 재무 데이터 조회 확인
- [ ] 차트 렌더링 확인
- [ ] AI 분석 기능 확인
- [ ] 두 회사 비교 기능 확인
- [ ] AI 투자 추천 확인
- [ ] 모바일 반응형 확인

### 🔧 문제 해결

#### 1. API 키 오류

```
Error: API key is not set
```

**해결**: Vercel 대시보드에서 환경 변수가 올바르게 설정되었는지 확인

#### 2. 빌드 오류

```
Error: Build failed
```

**해결**: 
- Vercel 대시보드의 "Deployments" → 실패한 배포 → "View Build Logs" 확인
- 로컬에서 `npm run build` 실행하여 빌드 오류 확인

#### 3. 런타임 오류

**해결**:
- Vercel 대시보드의 "Functions" 탭에서 로그 확인
- `vercel logs [deployment-url]` 명령어로 로그 확인

---

## 추가 최적화

### 1. 도메인 연결

Vercel 대시보드에서:
1. "Settings" → "Domains"
2. 커스텀 도메인 추가
3. DNS 설정 (Vercel이 자동으로 안내)

### 2. 성능 모니터링

- Vercel Analytics 활성화
- Speed Insights 확인
- Web Vitals 모니터링

### 3. 캐싱 최적화

`vercel.json`에서 캐싱 설정 조정 (이미 설정됨):

```json
{
  "functions": {
    "app/api/**/*.ts": {
      "maxDuration": 30
    }
  }
}
```

---

## 유용한 명령어

```powershell
# 배포 목록 확인
vercel ls --token=$env:VERCEL_TOKEN

# 특정 배포 정보 확인
vercel inspect [deployment-url] --token=$env:VERCEL_TOKEN

# 로그 확인
vercel logs [deployment-url] --token=$env:VERCEL_TOKEN

# 프로젝트 설정 확인
vercel project ls --token=$env:VERCEL_TOKEN
```

---

## 보안 주의사항

⚠️ **중요**: 
- Vercel 토큰은 절대 Git에 커밋하지 마세요
- `.env.local` 파일이 `.gitignore`에 포함되어 있는지 확인
- API 키는 반드시 Vercel 환경 변수로 관리
- 토큰은 정기적으로 재생성 권장

---

## 참고 자료

- [Vercel 공식 문서](https://vercel.com/docs)
- [Next.js 배포 가이드](https://nextjs.org/docs/deployment)
- [Vercel CLI 문서](https://vercel.com/docs/cli)

