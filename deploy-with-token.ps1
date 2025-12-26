# Vercel 토큰을 사용한 배포 스크립트
# 사용법: .\deploy-with-token.ps1 YOUR_VERCEL_TOKEN

param(
    [Parameter(Mandatory=$true)]
    [string]$Token
)

Write-Host "Vercel에 배포 중..." -ForegroundColor Green

# 환경 변수 설정
$env:VERCEL_ORG_ID = ""
$env:VERCEL_PROJECT_ID = ""

# 배포 실행
vercel --token=$Token --yes

Write-Host "배포 완료!" -ForegroundColor Green

