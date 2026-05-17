#!/bin/bash
# =============================================
# 팔자고 Phase 8 운영 배포 자동화 스크립트
#
# 사용: bash scripts/deploy-prod.sh
# 사전: KV·토스·Anthropic 키 발급 + 변호사 약관 v1.1 게시 완료
# =============================================

set -e

cd "$(dirname "$0")/.."

echo "━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━"
echo "  팔자고 Phase 8 운영 배포"
echo "━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━"
echo ""
echo "이 스크립트는 다음 작업을 순차 실행합니다:"
echo "  1) preflight 사전 점검"
echo "  2) typecheck + build 무결성"
echo "  3) Vercel 운영 ENV 확인"
echo "  4) vercel --prod 배포"
echo "  5) 배포 후 smoke 테스트"
echo "  6) git tag v1.0-launch"
echo ""
echo "❗️ 사장님 명시 사인이 있을 때만 실행하세요."
read -p "계속하시겠습니까? (y/N): " confirm
if [[ ! "$confirm" =~ ^[Yy]$ ]]; then
  echo "취소됨."
  exit 0
fi

echo ""
echo "─── [1/6] Preflight ───"
if ! node scripts/preflight.mjs --env=production; then
  echo "🚫 Preflight 실패. 위 ❌ 항목 해결 후 재실행."
  exit 1
fi

echo ""
echo "─── [2/6] 빌드 무결성 ───"
npm run typecheck
npm run build

echo ""
echo "─── [3/6] Vercel ENV ───"
if ! command -v vercel &> /dev/null && ! npx --yes vercel --version &> /dev/null; then
  echo "🚫 Vercel CLI 없음. 'npm i -g vercel' 또는 'npx vercel' 사용."
  exit 1
fi

if [ ! -f .vercel/project.json ]; then
  echo "Vercel 프로젝트 미연결. 'npx vercel link' 먼저 실행."
  read -p "지금 link 실행? (y/N): " linkconfirm
  if [[ "$linkconfirm" =~ ^[Yy]$ ]]; then
    npx vercel link
  else
    exit 1
  fi
fi

echo "운영 ENV 목록 확인:"
npx vercel env ls production
echo ""
read -p "위 ENV 매트릭스가 완전합니까? (y/N): " envconfirm
if [[ ! "$envconfirm" =~ ^[Yy]$ ]]; then
  echo "ENV 보강 후 재실행. (참고: docs/PHASE8_DEPLOY.md §1)"
  exit 1
fi

echo ""
echo "─── [4/6] 운영 배포 ───"
echo "⏳ vercel --prod 실행 중…"
DEPLOY_URL=$(npx vercel --prod --yes 2>&1 | grep -oE 'https://[a-zA-Z0-9.-]+\.vercel\.app' | tail -1)
if [ -z "$DEPLOY_URL" ]; then
  echo "🚫 배포 URL 추출 실패. 위 출력 확인."
  exit 1
fi
echo "✅ 배포 완료: $DEPLOY_URL"

echo ""
echo "─── [5/6] Smoke 테스트 ───"
for path in "/" "/input" "/terms" "/privacy" "/refund" "/og"; do
  code=$(curl -s -o /dev/null -w "%{http_code}" "$DEPLOY_URL$path")
  if [[ "$code" == "200" ]]; then
    echo "  ✅ $path  HTTP $code"
  else
    echo "  ❌ $path  HTTP $code"
  fi
done

echo ""
echo "  14세 미만 차단 검증:"
under14=$(curl -s -X POST "$DEPLOY_URL/api/saju" \
  -H "Content-Type: application/json" \
  -d '{"year":2020,"month":1,"day":1,"hour":12,"gender":"F","email":"a@b.kr","tier":"Light"}')
if echo "$under14" | grep -q "under_14"; then
  echo "  ✅ 14세 차단 작동"
else
  echo "  ❌ 14세 차단 미작동 — 응답: $under14"
fi

echo ""
echo "─── [6/6] Git 태그 ───"
read -p "git tag v1.0-launch 진행할까요? (y/N): " tagconfirm
if [[ "$tagconfirm" =~ ^[Yy]$ ]]; then
  if git rev-parse v1.0-launch &>/dev/null; then
    echo "  ⚠️  v1.0-launch 태그 이미 존재 — 건너뜀"
  else
    git tag -a v1.0-launch -m "Phase 8: 운영 배포 ($DEPLOY_URL)"
    echo "  ✅ git tag v1.0-launch"
    echo "  → git push origin v1.0-launch 권장"
  fi
fi

echo ""
echo "━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━"
echo "  ✅ Phase 8 운영 배포 완료"
echo "━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━"
echo "  배포 URL: $DEPLOY_URL"
echo ""
echo "  다음 단계:"
echo "  1) paljago.co.kr DNS A 레코드 → 76.76.21.21 설정 (가비아/후이즈)"
echo "  2) Vercel 대시보드 → Settings → Domains → paljago.co.kr 추가"
echo "  3) SSL 자동 발급 확인 (5-10분 후 https://paljago.co.kr 접속)"
echo "  4) 사장님 본인 카드로 4,900원 Light 실 결제 1건 테스트 → 환불"
echo "  5) Phase 9 QA 12건 통과 후 git tag v1.0-public-launch"
echo ""
