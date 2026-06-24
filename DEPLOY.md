# 수다English 배포 가이드 (Vercel)

## 사전 확인

```bash
pnpm install
pnpm check    # 타입 에러 0 확인
pnpm build    # dist/public 생성 확인
```

## Vercel 배포

`vercel.json`이 이미 설정되어 있습니다:

- `buildCommand`: `pnpm build`
- `outputDirectory`: `dist/public`
- `installCommand`: `pnpm install`
- SPA rewrites: 모든 경로 → `/index.html`

### 방법 1: GitHub 연동 (권장)

```bash
git init
git add .
git commit -m "수다English 초기 배포"
git branch -M main
git remote add origin <YOUR_REPO_URL>
git push -u origin main
```

Vercel 대시보드에서 New Project → 해당 저장소 import → 자동 빌드·배포.

### 방법 2: Vercel CLI

```bash
npm i -g vercel
vercel --prod
```

## 주의사항

- TypeScript는 5.6.3에 고정되어 있습니다 (전역 tsc 신버전의 deprecation 오류 방지).
- Wouter 3.7.1 패치(`patches/wouter@3.7.1.patch`)가 적용됩니다 — 유지하세요.
- `.gitignore`에 `node_modules`, `dist`가 포함되어 있는지 확인하세요.
