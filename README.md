# 팔자고 (PAL-JA-GO) — Next.js 14 코드 스캐폴드

> **이부망천 미시녀의 팔자고치는 이성운세 · MISI-LOVE v3**
> 사장님 정의서 v1.0의 Phase 0~9를 그대로 구현한 옵션 ③ 산출물.

---

## 📌 한 줄 컨셉

> "미시녀 언니의 옆자리, 그 한 줄 위로."

- **메인 브랜드**: 팔자고 (PAL-JA-GO · 八字考)
- **도메인**: `paljago.co.kr` (메인) · `pal-ja-go.com` (영문/해외)
- **타깃**: 30대 후반~50대 초반 미시녀 (돌싱·이혼·재혼·권태)
- **상품**: Light 4,900원 · Standard 12,900원 · Premium 24,900원

---

## ⚙️ 기술 스택 (사장님 정의서 §2 그대로)

| 레이어 | 선택 | 비고 |
|---|---|---|
| 프레임워크 | Next.js 14 (App Router) | TypeScript · Tailwind |
| 호스팅 | Vercel | 리전 `icn1` (서울) |
| 결제 | 토스페이먼츠 위젯 SDK v2 | confirm은 **서버 단독 호출** |
| 사주 엔진 | `lunar-javascript` + Claude API | 만세력 계산 + AI 해석 하이브리드 |
| AI | Anthropic Claude (`claude-sonnet-4-5`) | 사주 8자만 전송 (개인식별 미전송) |
| 저장 | Vercel KV (Redis 호환) | TTL 60일 · 결과지·주문·캐시 |
| 알림 | 카카오 알림톡 (W3 도입) | 결과지 발급 즉시 발송 |

---

## 🚀 Phase 0 — 프로젝트 초기화 (사장님 손으로 가능)

```bash
# 1) 압축 해제 후 의존성 설치
cd paljago-app
npm install

# 2) 환경변수 설정
cp .env.example .env.local
# .env.local 열어서 TOSS / ANTHROPIC / KV 키 채우기

# 3) 개발 서버
npm run dev
# → http://localhost:3000

# 4) Vercel 배포 (한 번만)
npx vercel link
npx vercel env pull .env.local  # Vercel에서 ENV 가져오기 (역방향)
npx vercel --prod
```

**선행 체크**:
- [ ] **토스페이먼츠 가입 승인 완료** (3-7 영업일) → `TOSS_CLIENT_KEY`, `TOSS_SECRET_KEY` 발급
- [ ] **Anthropic 결제 등록 완료** → `ANTHROPIC_API_KEY` 발급
- [ ] **Vercel KV 인스턴스 생성** → Storage → KV → Create
- [ ] **변호사 검수 완료** (옵션 ② §10) → 약관 v1.1 본문 `/terms`, `/privacy` 페이지에 게시

---

## 📂 Phase 1 — 폴더 구조

```
paljago-app/
├── package.json
├── tsconfig.json
├── next.config.mjs
├── tailwind.config.ts
├── postcss.config.js
├── vercel.json
├── .env.example       # ← .env.local 로 복사 후 채우기
├── .gitignore
├── public/
│   ├── characters/    # 언니·할매·새벽 Canva Magic Media 이미지 (W2 추가)
│   └── og-image.png   # 1200×630 SNS 공유 카드
└── src/
    ├── app/
    │   ├── layout.tsx           # 전역 레이아웃 + 푸터(법무 표시)
    │   ├── page.tsx             # 랜딩 (6섹션)
    │   ├── globals.css
    │   ├── input/page.tsx       # 사주 입력 폼
    │   ├── payment/page.tsx     # 토스 위젯 호출
    │   ├── payment/success/     # 결제 성공 콜백 → /confirm 호출
    │   ├── payment/fail/        # 결제 실패
    │   ├── result/[id]/         # 결과지 (5축)
    │   ├── terms/               # 이용약관
    │   ├── privacy/             # 개인정보처리방침
    │   ├── refund/              # 환불·청약철회
    │   └── api/
    │       ├── saju/route.ts            # 입력 → 사주 8자 계산 + 주문 생성
    │       ├── payment/confirm/route.ts # ★ 토스 confirm + Claude 해석 + 결과지 발급
    │       ├── payment/webhook/route.ts # 토스 가상계좌·취소 알림
    │       └── result/[id]/route.ts     # 결과지 JSON 조회
    ├── components/
    │   └── result/
    │       └── SatisfactionForm.tsx     # 만족도 별점 → 자동 환불 트리거
    └── lib/
        ├── saju.ts              # lunar-javascript 래퍼 (만세력)
        ├── claude.ts            # Anthropic API 클라이언트
        ├── prompt-templates.ts  # 사주 해석 프롬프트 + 톤 가이드
        ├── persona.ts           # 캐릭터 IP 3인 + 매칭 로직
        ├── toss.ts              # 토스페이먼츠 confirm/cancel
        └── db.ts                # Vercel KV — 주문·결과지·캐시
```

---

## 🎨 Phase 2 — 디자인 시스템

`tailwind.config.ts`에 정의된 토큰:

```ts
colors: {
  wine: "#7A1E2C",      // 메인 (언니 캐릭터)
  gold: "#D4A574",      // 강조
  hanji: "#F5ECD5",     // 배경 (한지 베이지)
  ink: "#1A1318",       // 본문
  dawn: "#1F2C44",      // 새벽 캐릭터
  magnolia: "#A78BBF",  // 할매 캐릭터
  pine: "#88A48A"       // 할매 보조
}
```

폰트: Pretendard (본문) + Noto Serif KR (`.serif` 클래스)

---

## 🛣️ Phase 3 — 페이지·라우트 사양

| 라우트 | 목적 | 캐싱 |
|---|---|---|
| `/` | 랜딩 (6섹션) | SSG |
| `/input` | 사주 8자 입력 (클라이언트) | — |
| `/payment` | 토스 위젯 (클라이언트) | — |
| `/payment/success` | 결제 콜백 → confirm API 호출 | — |
| `/payment/fail` | 결제 실패 안내 | — |
| `/result/[id]` | 결과지 (서버) — 5축 + 캐릭터 + 캘린더 | dynamic |
| `/terms`, `/privacy`, `/refund` | 법무 페이지 | SSG |

---

## 🔌 Phase 4 — API 라우트

### `POST /api/saju`
입력 → 만세력 → 사주 8자 → 주문 `PENDING` 생성. **Claude 호출 없음 (결제 전).**

### `POST /api/payment/confirm` ★ 핵심
1. 주문 존재 + 금액 일치 검증 (위변조 방지)
2. 토스 `confirm` API 호출 (Basic Auth, 서버 단독)
3. Claude API에 사주 해석 요청 (캐시 우선)
4. 주문 `ISSUED` 마킹 → `/result/[id]` 리다이렉트
5. **이 시점부터 청약철회 제한** (전자상거래법 §17 ② 5호)

### `POST /api/payment/webhook`
토스 가상계좌 입금·취소 알림 수신. 서명 검증 후 주문 상태 갱신.

### `GET /api/result/[id]`
결과지 JSON. `ISSUED` 또는 `PAID` 상태만 응답.

---

## 💳 Phase 5 — 토스페이먼츠 결제 플로우

```
[브라우저]                       [토스 서버]                 [팔자고 서버]
  │ /payment 진입                  │                          │
  ├─ widget.requestPayment() ───>  │                          │
  │                                ├─ 결제 화면               │
  │                                │                          │
  │ /payment/success?              │                          │
  │   paymentKey, orderId, amount  │                          │
  ├─────────────────────────────────────────────────────────> │ /api/payment/confirm
  │                                │                          ├─ 주문 검증
  │                                │                          ├─ confirmPayment() ─┐
  │                                │ <───── Basic Auth ───────┤                    │
  │                                ├─ DONE 응답 ────────────> │                    │
  │                                │                          ├─ interpretSaju()   │
  │                                │                          │   (Claude API)     │
  │                                │                          ├─ DB ISSUED 마킹    │
  │                                │                          │                    │
  │ <─ 302 /result/[id] ─────────────────────────────────────┤                    │
```

**보안 룰**:
- `TOSS_SECRET_KEY`는 절대 클라이언트에 노출 금지
- `confirm` API는 서버에서만 (Basic Auth)
- `orderId`·`amount`는 서버에서 재검증 (사용자 조작 가능)

---

## 🧠 Phase 6 — Claude API 사주 해석 엔진

`src/lib/prompt-templates.ts`의 `buildSajuPrompt()`이 핵심.

**프롬프트 변수**:
- 사주 8자 (한자 + 한글 + 오행)
- 페르소나 스냅샷 (연령대 톤)
- 티어 (Light 1축 / Standard 3축 / Premium 5축)
- 캐릭터 (언니/할매/새벽 중 1)
- 사용자 자유 키워드

**출력**: JSON (axes, calendar12, selfHarmSignal)

**금기어 자동 회피** (프롬프트 내장):
- "바람·외도·이혼하라" → "마음의 변화·관심의 이동·다음 절기에 다시"
- "100% 적중·완벽" → "이쪽 결이 가까워요·가능성 70%"
- "치료·진단·처방" → "자기성찰·정서지지"
- 우울·자해 시그널 감지 시 `selfHarmSignal: true` + 1393 안내 우선 배치

**캐싱**: 동일 사주 + 동일 티어 + 동일 키워드는 7일 KV 캐시 → 비용 절감 30~50%.

---

## 📣 Phase 7 — 헤드 카피·이미지 자산

랜딩 `/`에 헤드 카피 5종 슬라이드 (`HOOK_HEADLINES` 배열). 변형 20종은 W3 광고 운영 시 `/api/copy` 라우트로 분기.

**이미지**:
- `/public/characters/unni.png` — Canva Magic Media (사장님 W1 결정사항)
- `/public/characters/halmae.png`
- `/public/characters/saebyeok.png`
- `/public/og-image.png` — 1200×630 SNS 공유 카드

---

## 🔐 Phase 8 — 환경변수·시크릿

`.env.example` 참조. **절대 커밋 금지**.

Vercel ENV에 동일 키로 등록:

```bash
vercel env add ANTHROPIC_API_KEY production
vercel env add TOSS_SECRET_KEY production
vercel env add KV_REST_API_TOKEN production
# ...
```

---

## ✅ Phase 9 — QA · 배포 체크리스트

### QA
- [ ] `/input` 폼 유효성 (1900~2100, 14세 미만 차단)
- [ ] `/payment` 위젯 정상 렌더 (PC + 모바일 360/375/390px)
- [ ] `/payment/success` → confirm → result 흐름 (테스트 키 기준 3건)
- [ ] `/result/[id]` 5축 출력 (Light/Standard/Premium 각 1회)
- [ ] 만족도 ★★ 클릭 시 환불 안내 alert
- [ ] 청약철회 미동의 시 입력 차단
- [ ] Lighthouse LCP < 2.5초 (랜딩)
- [ ] 결제 실패율 < 2% (테스트 키 100건 부하)

### 배포
- [ ] 도메인 연결: `paljago.co.kr` DNS → Vercel
- [ ] SSL 자동 발급 확인
- [ ] 푸터 의무 표시 정보 채움 (사업자번호·통신판매업 신고번호)
- [ ] `/terms`, `/privacy`, `/refund` 변호사 검수 v1.1 게시
- [ ] 카카오톡 채널 @paljago 개설 + 알림톡 템플릿 승인
- [ ] Google Analytics 4 + Microsoft Clarity 설치
- [ ] OG 이미지 + 메타 검증

---

## 📦 패키지 의존성 (`package.json`)

```jsonc
{
  "dependencies": {
    "@anthropic-ai/sdk": "^0.27.0",
    "@tosspayments/payment-widget-sdk": "^1.7.0",
    "@vercel/kv": "^2.0.0",
    "clsx": "^2.1.1",
    "lunar-javascript": "^1.6.12",
    "next": "14.2.5",
    "react": "^18.3.1",
    "react-dom": "^18.3.1",
    "zod": "^3.23.8"
  }
}
```

---

## 🔗 연계 문서

| 단계 | 문서 | 코드 |
|---|---|---|
| W1 컨셉 | `팔자고_v3_컨셉시트.docx` (26p) | PALJAGO-V3 |
| W1 1장 | `팔자고_v3_컨셉_1장.pdf` | PALJAGO-V3 |
| W2 법무 | `팔자고_v3_옵션②_결제법무.docx` (22p) | PALJAGO-V3-LEGAL |
| W3 코드 | **본 스캐폴드** `paljago-app/` | PALJAGO-V3-APP |

---

## 🎯 다음 단계 (W3 → W4 → 정식 런칭)

1. **W3**: 본 코드로 Vercel 배포 → 테스트 결제 100건 → KPI 측정
2. **W3**: 인스타·틱톡 @paljago.kr 더미 광고 7일 (예산 일 1만원)
3. **W4**: 상위 카피 3종 본 운영 진입 → 정식 런칭
4. **W4+**: Premium 굿즈(부적 키링) 200개 외주 발주 → 배송 시스템 통합

---

## 🛡️ 법무 준수 체크 (코드 내장)

- ✅ 14세 미만 차단 (`/api/saju` 라우트)
- ✅ 청약철회 제한 안내 동의 체크박스 (`/input`)
- ✅ 만족도 ★★ 이하 자동 환불 트리거 (`SatisfactionForm`)
- ✅ "1393 자살예방상담전화" 안내 박스 (`/result/[id]` 푸터 + 프롬프트)
- ✅ 금기어 자동 회피 (프롬프트 내장)
- ✅ 결제 카드정보 회사 서버 미저장 (토스 위탁)
- ✅ Anthropic 국외 이전 약관 (사주 8자만 전송)

---

**유에이엠코리아텍 · 박무진 대표이사 · 발행 2026-05-17 · v3 옵션 ③ 코드 스캐폴드**
