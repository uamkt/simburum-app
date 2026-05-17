# 팔자고 (PAL-JA-GO) — Claude Code 컨텍스트

> **Claude Code 진입 시 자동 로드되는 프로젝트 컨텍스트.**
> 본 파일을 절대 임의로 수정·삭제하지 마. 변경은 사장님(박무진 대표) 명시 지시 시에만.

---

## ⚡ 30초 컨텍스트

- **프로젝트**: 팔자고 (PAL-JA-GO · 八字考) — 이부망천 미시녀의 팔자고치는 이성운세
- **운영 주체**: 주식회사 유에이엠코리아텍 · 박무진 대표이사
- **도메인**: `paljago.co.kr` (메인) · `pal-ja-go.com` (영문)
- **내부 코드**: `MISI-LOVE` (사장님 정의서 v1.0 코드네임)
- **목표**: Phase 0~9 순서대로 vercel 배포 + 정식 런칭
- **W2 발주서**: `팔자고_v3_개발절차정의서_v2.docx` (작업 디렉터리 외부에 사장님이 보관)

---

## 🎯 한 줄 컨셉

> "미시녀 언니의 옆자리, 그 한 줄 위로."

운세가 아니라 **곁사람의 한 마디**를 파는 브랜드. 사주 8자를 입력받아 AI가 5축 결과지를 생성한다. 친구 언니 톤(위로 80% + 직설 20%)으로, 결정 직전의 어깨에 손을 얹고 한 줄을 건넨다.

---

## 👤 페르소나 (단일)

**김선영, 38세 돌싱 1년차** — 외식업 마케팅 매니저, 8살 딸 격주 양육, 새벽 2시 또는 일요일 저녁에 결제, 가격 지불 의향 4,900~24,900원. 이탈 트리거는 결과지 과다 길이·비하 단어·단정 진단.

---

## 🎭 캐릭터 IP 3인 — 결제 티어 1:1 매핑

| 캐릭터 | 아키타입 | 시그니처 | 등장 |
|---|---|---|---|
| **언니 (UNNI)** | Mentor + Lover · 35-40세 | "언니, 그 사람은 언니 결이 아니에요. 오늘은 답장 미뤄요." | Light · Standard · Premium |
| **할매 (HALMAE)** | Caregiver + Sage · 60대 후반 | "애기야, 그 사람은 다음 절기에 다시 봐. 이번 한 해는 본인부터." | Premium 전용 + 부적 키링 |
| **새벽 (SAEBYEOK)** | Innocent + Lover · 27세 | "이거 보려고 새벽까지 깨어 있으셨죠? 새 사람 와요." | 무료 진입 가이드 + Std/Prem |

색: 언니 `wine #7A1E2C + gold #D4A574` / 할매 `magnolia #A78BBF + pine #88A48A` / 새벽 `dawn #1F2C44 + gold #E9B87D`

---

## 💸 상품 — 3티어

| 티어 | 가격 | 제공 | 청약철회 |
|---|---|---|---|
| Light | **4,900원** | 오늘의 이성운 + 결과지 1축 (끌리는 이성 패턴) | 발급 전 7일 |
| Standard | **12,900원** | + 3개월 흐름 (축 ②③) + 카톡 알림 90일 | 발급 전 7일 |
| Premium | **24,900원** | + 1년 인연 캘린더 + 5축 완전공개 + 자존감 30일 액션 + 부적 키링 1개 (200개 한정) | 발급 전 7일 / 굿즈 배송 전 |

---

## 📜 5축 결과지 (사장님 미시녀 샘플 v1.0 직계)

1. **끌리는 이성 패턴** — 사주 일주 기반 끌림 코드 (모든 티어)
2. **현재 인연의 길흉** — 유리한·이어가는 시기 (Standard·Premium)
3. **새 인연 시기·방향** — 3개월 + 6월 ★ 신호 (Standard·Premium)
4. **자존감 회복 액션** — 7일 또는 30일 (Premium 30일)
5. **'이번엔 다를 수 있어요'** — 위로 + 1393 자살예방 안내 (Standard·Premium)
6. (Premium만) **1년 인연 캘린더** — 12개월 키워드, 6월·12월 ★

---

## 🚫 절대 금지 — 표시광고법 · 의료법 · 명예 회피

| ❌ 금지 | ✅ 대체 |
|---|---|
| 바람·외도·불륜 | 마음의 변화 / 관심의 이동 |
| 이혼하라·끊어라 | 다음 절기에 다시 / 3개월만 거리 |
| 100% 적중·완벽 | 이쪽 결이 가까워요 / 가능성 70% |
| 운명·숙명 | 이번 절기 흐름 / 올해 결 |
| 치료·진단·심리치료·정신과 대체 | 자기성찰·정서지지 |
| 외모·체형·나이 비하 | 일체 금지 |

**시그널 안전 장치**: 사용자 키워드에 우울·자해·죽음 표현 → `selfHarmSignal: true` → 결과지 axis5_closing 첫 줄에 "1393 자살예방상담전화(24시간 무료)" 박스 우선 배치.

---

## 🛠️ 기술 스택 (사장님 정의서 §2 그대로)

| 레이어 | 선택 |
|---|---|
| 프레임워크 | Next.js 14 (App Router) · TypeScript · Tailwind |
| 호스팅 | Vercel · 리전 `icn1` |
| 결제 | 토스페이먼츠 위젯 SDK v2 · `@tosspayments/payment-widget-sdk` |
| 사주 만세력 | `lunar-javascript` 1.6.12+ |
| AI 해석 | Anthropic Claude · `claude-sonnet-4-5` · `@anthropic-ai/sdk` |
| 저장 | Vercel KV (Redis 호환) · `@vercel/kv` |
| 검증 | Zod |
| 알림 | 카카오 알림톡 (W3 도입) |

---

## 🔐 보안 룰 (절대 위반 금지)

1. **`TOSS_SECRET_KEY`는 절대 클라이언트에 노출 금지.** 토스 `confirm` API는 반드시 서버에서만 호출 (Basic Auth).
2. **카드번호·CVC는 회사 서버에 절대 저장하지 않는다.** 토스페이먼츠가 위탁 처리.
3. **`orderId` · `amount`는 서버에서 재검증.** 사용자가 클라이언트에서 조작 가능하다고 가정.
4. **14세 미만은 자동 차단** — `/api/saju` 라우트에서 `(현재연도 - year) < 14` 시 403.
5. **Claude API에는 사주 8자 + 페르소나 변수만 전송.** 이메일·이름·전화번호는 절대 미전송.

---

## 📂 핵심 파일 빠른 참조

```
src/lib/saju.ts             # lunar-javascript 래퍼 (만세력)
src/lib/claude.ts           # Anthropic 클라이언트
src/lib/prompt-templates.ts # ★ 5축 톤·금기어 회피 — 가장 자주 수정
src/lib/persona.ts          # 캐릭터 3인 + 매칭 로직
src/lib/toss.ts             # 토스 confirm/cancel (서버 단독)
src/lib/db.ts               # Vercel KV

src/app/api/saju/route.ts            # 만세력 + 주문 생성 (PENDING)
src/app/api/payment/confirm/route.ts # ★ 핵심 — 결제 검증 + Claude 호출
src/app/api/payment/webhook/route.ts # 토스 webhook
src/app/api/result/[id]/route.ts     # 결과지 JSON

src/app/page.tsx           # 랜딩 6섹션
src/app/input/page.tsx     # 사주 입력 + 청약철회 동의
src/app/payment/page.tsx   # 토스 위젯
src/app/result/[id]/page.tsx # ★ 결과지 5축 표시
```

---

## 🚀 Phase 진행 순서 — 박 대표 사인 후 한 Phase씩

각 Phase 완료 시 `git commit -m 'Phase N: <설명>'` 권장.

| Phase | 작업 |
|---|---|
| 0 | 본 CLAUDE.md 로드 + 문서 확인 |
| 1 | `npm install` + `npm run typecheck` + `npm run build` |
| 2 | 디자인 토큰·컴포넌트 모바일 360px 검증 |
| 3 | `/terms` · `/privacy` · `/refund` 본문 채우기 (옵션 ② DOCX 직계) |
| 4 | API e2e 테스트 (Test 키) |
| 5 | 토스 결제 위젯 통합 |
| 6 | Claude 프롬프트 튜닝 (seed.ts로 10건 검증) |
| 7 | 캐릭터 이미지·OG 통합 |
| 8 | Vercel 배포 + paljago.co.kr DNS |
| 9 | QA 12건 + 정식 런칭 |

자세한 실행 프롬프트는 `팔자고_v3_개발절차정의서_v2.docx §12` 참조.

---

## 📚 연계 문서 (사장님 보관, Claude Code에 필요 시 첨부)

| 문서 | 코드 | 페이지 | 용도 |
|---|---|---|---|
| `팔자고_v3_컨셉시트.docx` | PALJAGO-V3 | 26p | 컨셉·페르소나·캐릭터·헤드카피 (W1) |
| `팔자고_v3_컨셉_1장.pdf` | PALJAGO-V3 | 1p | 외주·법무·투자 미팅용 요약 |
| `팔자고_v3_옵션②_결제법무.docx` | PALJAGO-V3-LEGAL | 22p | 약관·환불·법무 (W2) |
| `팔자고_v3_개발절차정의서_v2.docx` | PALJAGO-V3-SPEC | 35p+ | **본 발주서** (Claude Code 입력용) |
| `사알못자동화.zip` | — | 13 files | 사장님 보유 1차 자료 (참조) |

---

## 🎨 디자인 토큰 — Tailwind 색상

```ts
wine: "#7A1E2C"      // 메인 (언니 · CTA · 도장)
gold: "#D4A574"      // 강조 (★ 발급번호)
hanji: "#F5ECD5"     // 한지 베이지 배경
ink: "#1A1318"       // 본문
magnolia: "#A78BBF"  // 할매
pine: "#88A48A"      // 할매 보조
dawn: "#1F2C44"      // 새벽 + 다크 모드
```

폰트: `Pretendard` (본문) + `Noto Serif KR` (`.serif`)

---

## 💡 Claude Code 작업 시 원칙 (사장님 정의서 §14 직계)

1. **사장님 정의서·컨셉시트·옵션② DOCX와 충돌 시 반드시 보고 후 수정.** 임의 결정 금지.
2. **금기어·법무 안전선 위반 코드 작성 금지.** 위 §"절대 금지" 표 항상 적용.
3. **로컬 테스트 완료 전 vercel --prod 금지.** Phase 9 통과 후에만 정식 배포.
4. **시크릿 키 절대 git commit 금지.** `.env.local`은 `.gitignore`에 포함됨 — 절대 강제 추가 금지.
5. **사주 만세력 계산 결과는 캐싱.** 동일 입력 재호출 시 KV에서 가져옴 (비용 -50%).
6. **결과지 텍스트는 항상 친구 언니 톤 유지.** 모델이 다른 톤으로 응답하면 prompt-templates.ts 재튜닝.

---

## 🆘 자주 발생하는 이슈 (TROUBLESHOOTING)

**Q1. `lunar-javascript` 타입 에러** → `src/types/lunar-javascript.d.ts`에 `declare module "lunar-javascript";` 한 줄로 해결.

**Q2. Vercel KV 연결 실패** → ENV `KV_REST_API_URL`, `KV_REST_API_TOKEN` 둘 다 등록되었는지 확인. Storage → KV 인스턴스 생성 후 자동 등록.

**Q3. 토스 confirm 401/403** → Basic Auth 헤더 형식 확인: `btoa(SECRET + ":")` (콜론 누락 흔함).

**Q4. Claude JSON 파싱 실패** → 모델이 ` ```json` 펜스를 붙이는 경우 있음. `prompt-templates.ts`의 `extractJSON()` 함수가 처리.

**Q5. selfHarmSignal 트리거 안 됨** → 프롬프트 §6의 6번 규칙 명시. 모델 응답 JSON에 selfHarmSignal 필드 누락 시 기본 false.

---

## 📞 사장님 의사결정 핫라인

W2(현재) 단계에서 다음 5건은 사장님 사인 필수:

1. 변호사 검수 의뢰서(`옵션② §10`) 발주 → 견적 3곳 비교 → 발주 결정
2. 토스페이먼츠 가입 신청 → 사업자등록증 + 통신판매업 신고증 제출
3. Anthropic 결제 등록 → API 키 발급
4. Canva Magic Media로 캐릭터 3인 일러스트 생성 (영문 프롬프트는 `public/characters/README.md`)
5. paljago.co.kr · pal-ja-go.com 도메인 등록 (가비아 / 후이즈)

---

**박무진 대표이사 · 유에이엠코리아텍 · 본 컨텍스트 발행 2026-05-18**
