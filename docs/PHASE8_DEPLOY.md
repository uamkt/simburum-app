# Phase 8 — Vercel 배포 매트릭스

> **배포는 사장님(박무진 대표) 명시 사인 후에만 실행.**
> Phase 4-B (KV·Toss·Claude 라이브 e2e) + Phase 5 + Phase 6 통과 후.

## 0. 사전 조건 (사장님 의사결정 5건)

| # | 항목 | 발급처 | 소요 | 비용 |
|---|---|---|---|---|
| 1 | **paljago.co.kr / pal-ja-go.com** 도메인 | 가비아 / 후이즈 | 즉시 | 연 2만원 |
| 2 | **Anthropic API 결제 등록** | console.anthropic.com | 즉시 | 종량제 (초기 $20 충전) |
| 3 | **Vercel KV (Redis)** | vercel.com Storage | 5분 | Hobby 무료 ($10/mo 후 Pro) |
| 4 | **토스페이먼츠 가입** | tosspayments.com | 3-7 영업일 | 무료 (PG 수수료만) |
| 5 | **변호사 약관 v1.1 검수** | 견적 3곳 비교 | 5-10 영업일 | 30-50만원 |

## 1. ENV 매트릭스 — 환경별 필수 키

| 키 | 로컬 | Preview | Production | 비고 |
|---|---|---|---|---|
| `NEXT_PUBLIC_SITE_URL` | localhost:3000 | preview URL | paljago.co.kr | NEXT_PUBLIC_ → 클라이언트 노출 |
| `NEXT_PUBLIC_SITE_NAME` | 팔자고 | 팔자고 | 팔자고 | |
| `NEXT_PUBLIC_TOSS_CLIENT_KEY` | test_ck_… | test_ck_… | **live_ck_…** | 운영은 live 키 |
| `TOSS_SECRET_KEY` | test_sk_… | test_sk_… | **live_sk_…** | 절대 클라이언트 노출 금지 |
| `TOSS_WEBHOOK_SECRET` | — | — | (토스 대시보드 발급) | 가상계좌·취소 webhook 서명 검증 |
| `ANTHROPIC_API_KEY` | sk-ant-… | sk-ant-… | sk-ant-… | 동일 키 (조직 단위) |
| `ANTHROPIC_MODEL` | claude-sonnet-4-5 | claude-sonnet-4-5 | claude-sonnet-4-5 | 비용 비교 후 opus 전환 가능 |
| `KV_URL` | (Redis URL) | 동일 | 동일 | KV 통합 시 자동 |
| `KV_REST_API_URL` | (REST URL) | 동일 | 동일 | |
| `KV_REST_API_TOKEN` | (RW token) | 동일 | 동일 | |
| `KV_REST_API_READ_ONLY_TOKEN` | (RO token) | 동일 | 동일 | |
| `NEXT_PUBLIC_GA_ID` | (선택) | G-XXXX | G-XXXX | Phase 9에서 등록 |
| `NEXT_PUBLIC_CLARITY_ID` | (선택) | (id) | (id) | Phase 9에서 등록 |
| `KAKAO_API_KEY` | — | — | (W3) | 알림톡 W3 도입 시 |
| `KAKAO_SENDER_KEY` | — | — | (W3) | |
| `KAKAO_TEMPLATE_RESULT` | — | — | (W3) | |

## 2. 배포 절차 (Phase 8 [프롬프트 8] 직계)

```bash
# 0) 사전 검증
cd ~/Desktop/paljago-app
npm run typecheck && npm run build
node scripts/preflight.mjs    # ENV 완비도 검증

# 1) Vercel 프로젝트 연결 (최초 1회)
npx vercel link
# Scope 선택 → 새 프로젝트로 paljago

# 2) KV 인스턴스 생성 후 ENV 자동 가져오기
# (Vercel 대시보드에서 Storage > Create > Redis 먼저 실행)
npx vercel env pull .env.production --environment=production
# 가져온 KV_* 4개 + Site 자동 등록 확인

# 3) 운영 ENV 등록 (수동 입력 필요)
npx vercel env add TOSS_SECRET_KEY production           # 운영 live_sk_…
npx vercel env add NEXT_PUBLIC_TOSS_CLIENT_KEY production # 운영 live_ck_…
npx vercel env add TOSS_WEBHOOK_SECRET production
npx vercel env add ANTHROPIC_API_KEY production
npx vercel env add ANTHROPIC_MODEL production           # claude-sonnet-4-5

# 4) 운영 배포
npx vercel --prod
# 빌드 통과 시 https://paljago-xxxx.vercel.app 발급됨

# 5) 도메인 연결 (Vercel 대시보드 → Settings → Domains)
# paljago.co.kr 추가 → DNS A 레코드 → 76.76.21.21
# www.paljago.co.kr CNAME → cname.vercel-dns.com
# SSL 자동 발급 확인 (5-10분)

# 6) 운영 환경 실 결제 1건 테스트 (4,900원 Light)
# 사장님 본인 카드로 결제 → 환불 처리 절차 검증

# 7) 태깅
git tag v1.0-launch
git push origin v1.0-launch
```

## 3. 도메인 DNS 설정

### paljago.co.kr (가비아·후이즈 어느 곳이든 동일)

| 타입 | 호스트 | 값 | TTL |
|---|---|---|---|
| A | @ | 76.76.21.21 | 600 |
| CNAME | www | cname.vercel-dns.com | 600 |
| TXT | @ | (Vercel 발급 검증 토큰) | 600 |

DNS 전파: 5분-1시간. `dig paljago.co.kr` 로 확인.

### pal-ja-go.com (영문 — 동일 프로젝트에 도메인 추가)

| 타입 | 호스트 | 값 |
|---|---|---|
| A | @ | 76.76.21.21 |
| CNAME | www | cname.vercel-dns.com |

## 4. 배포 후 검증 명령

```bash
# 1) HTTPS 응답 + HSTS
curl -sI https://paljago.co.kr/ | head -10

# 2) /og 동적 OG 생성
curl -s -o og.png https://paljago.co.kr/og && file og.png

# 3) /api/saju 14세 차단
curl -s -X POST https://paljago.co.kr/api/saju \
  -H "Content-Type: application/json" \
  -d '{"year":2020,"month":1,"day":1,"hour":12,"gender":"F","email":"a@b.kr","tier":"Light"}'
# 기대: {"error":"under_14"} HTTP 403

# 4) 법무 페이지 게시 확인
for p in terms privacy refund; do
  curl -s -o /dev/null -w "$p: %{http_code}\n" "https://paljago.co.kr/$p"
done

# 5) Lighthouse 검증 (Phase 9 QA)
npx --yes @lhci/cli@0.13.x autorun --collect.url=https://paljago.co.kr/
```

## 5. 롤백 절차

운영 결제 실패율 > 5% 또는 결과지 발급 실패 시:

```bash
# 1) 이전 배포로 즉시 롤백 (Vercel 대시보드 → Deployments → ⋯ → Promote)
# 또는 CLI:
npx vercel rollback

# 2) 결제 신규 차단 (긴급)
# Vercel ENV에 MAINTENANCE_MODE=true 추가 → /api/saju 라우트가 503 응답
# (현 코드 미구현 — Phase 4-B에서 추가 권장)

# 3) 사용자 통보
# 카카오톡 채널 @paljago 공지 + 푸터 배너
```

## 6. 비용 견적 (월 운영 — 정식 런칭 후)

| 항목 | 무료 한도 | 예상 비용 |
|---|---|---|
| Vercel Hobby | 100GB 대역폭 | $0 (~월 5,000 PV) |
| Vercel KV (Upstash) | 500K commands | $0 (~월 100 발급) |
| Anthropic Claude | 종량제 | $30-100 (월 100 발급 가정, $0.30-1.0/건) |
| 토스페이먼츠 | PG 수수료 | 카드 2.8% + VAT |
| 카카오 알림톡 | — | 건당 7-10원 |
| 도메인 갱신 | — | 연 2만원 |
| **합계 예상** | | **월 5-15만원** (월 100-300 발급 가정) |

## 7. Phase 9 QA 게이트 (배포 전 최종 점검)

배포 후 v1.0-public-launch 태그까지 가는 **필수 12건**:

- [ ] Lighthouse LCP < 2.5초, Accessibility 90+, SEO 90+
- [ ] 모바일 360/375/390px 렌더링 OK (Chrome DevTools)
- [ ] 토스 테스트 키 100건 결제 → 실패율 < 2%
- [ ] 결과지 5축 출력 — Light/Standard/Premium 각 1회
- [ ] 푸터 사업자등록번호·통신판매업 신고번호 게시
- [ ] 약관 v1.1 (변호사 검수본) 게시
- [ ] 카톡 채널 @paljago 알림톡 템플릿 승인
- [ ] GA4 + Microsoft Clarity 작동
- [ ] OG 이미지 카카오·페이스북 미리보기 캐시 검증
- [ ] selfHarmSignal — "죽고싶다" 키워드 입력 시 1393 우선 배치
- [ ] 청약철회 미동의 시 결제 진입 차단
- [ ] 만족도 ★★ 클릭 시 환불 안내 alert
