# 자운 원장(紫雲) 세션 영구 보관 v1
> **작성**: 2026-05-23 · 박무진 대표 / Cowork 세션 산출물 인덱스
> **목적**: 다음 세션 진입 시 자운 원장 작업 컨텍스트 즉시 복원

---

## 0. 30초 요약

- **브랜드**: 팔자고 (PAL-JA-GO · 八字考)
- **호**: 자운(紫雲) · 본명 비공개
- **나이/톤**: 48세, "단정하지 않습니다. 결의 방향만 보여드립니다."
- **백스토리**: 동국대 불교학과 졸업 → 조계종 출가 → 환속 → 현 철학관 원장
- **3합 톤**: 신비성 (전직 승려) × 학문성 (동국대) × 현실성 (도시 양복 상담실)
- **현재 상태**: 코드 패치 완료 + PDF/print 라우트 완료 + 캔바 candidate 24종 생성 + 인물 PNG 최종 선택 대기

---

## 1. 결정 사항 잠금 (변경 금지 — 박 대표 명시 변경 시만)

### 1.1. 캐릭터 정체성
```
호:        자운(紫雲)
본명:      비공개
나이:      48세
학력:      동국대학교 불교학과 학사
경력:      조계종 출가 약 10여 년 → 환속
현직:      철학관 원장 · 사주명리상담 전문
전공:      자평진전(子平眞詮) · 적천수(滴天髓) · 궁통보감(窮通寶鑑)
시그니처:  단정하지 않습니다. 결의 방향만 보여드립니다.
```

### 1.2. 색조 잠금
```
Primary    자운 자색  #4A2C5A
Accent     한지 금    #D4A574
Background 한지 크림  #FCF6E9
Walnut     호두 갈색  #6B4423
Ink        잉크 검정  #1A1318
```

### 1.3. 톤 잠금
- **호칭**: "선생님" 또는 무호칭 경어 (친근 반말 "언니·애기" 절대 금지)
- **어미**: ~입니다 / ~보입니다 / ~하시지요
- **분량**: 위로 70% + 학자적 통찰 30%
- **한자 인용 시**: 반드시 한글 풀이 병기

### 1.4. 4채널 잠금
1. 당근마켓 — 지역 진입 + 후기 누적
2. paljago.co.kr — 결제 + 결과지 발급
3. 전화상담 30분 — Standard·Premium 부가가치
4. A4 PDF 결과지 — 자운 원장 인장 발급 결과지

---

## 2. 코드 변경 인벤토리 (13개 파일)

| 파일 | 변경 |
|---|---|
| `src/lib/persona.ts` | CharacterId = 'jaun' 단일, 백스토리 잠금 |
| `src/lib/character-assets.ts` | HAS_CANVAS_PNG.jaun 토글, A4 헬퍼 |
| `src/lib/prompt-templates.ts` | 자운 원장 학자체 5축 프롬프트 |
| `src/lib/headlines.ts` | 25 hook 카피 자운 원장 톤 v2 |
| `src/lib/mock-result.ts` | sample-* characterId 'jaun' |
| `src/lib/pdf-result.tsx` | PaljagoResultPDF Light 2p/Std 4p/Prem 6p |
| `src/app/og/route.tsx` | JAUN 단일, 자색 테두리 |
| `src/app/page.tsx` | 사장님 일부 편집 |
| `src/app/result/[id]/page.tsx` | 인장·캐릭터카드·다운로드 2버튼 |
| `src/app/result/[id]/print/page.tsx` | 인쇄 친화 페이지 |
| `src/app/result/[id]/print/print.css` | @page A4 + print:* |
| `src/app/api/result/[id]/pdf/route.tsx` | PDF GET, runtime nodejs, Blob 캐스팅 |
| `public/characters/jaun.svg` | Placeholder (PNG 도착 전) |

**의존성**: `@react-pdf/renderer ^4.5.1` (package.json 등록 완료)
**TS**: `npx tsc --noEmit` → 0 error (TS6053 .next/types 워닝 무시 가능)

---

## 3. 캔바 Candidate URL 인벤토리

### 3.1. v3 라운드 — instagram_post 4:5 (★ 인물 portrait 정상)
| # | design_id (저장됨) | 캔바 URL |
|---|---|---|
| A v3-1 | DAHKe98q6FY | https://www.canva.com/d/4PBsssKcB6bUa4N |
| **B v3-2 ★권장** | DAHKe9n9uRY | https://www.canva.com/d/PKIXHb2TADt93Lu |
| C v3-3 | DAHKezSm19c | https://www.canva.com/d/gwI99wrFwhTzrmZ |
| D v3-4 | DAHKezswtxM | https://www.canva.com/d/xWPLusTIGwZMs-m |

### 3.2. v4 라운드 — card/invitation 8종 (텍스트 템플릿, 인물 없음 — 사장님 캔바 계정 정리 권장)
Card: DAHKe5QKl-0 / DAHKe3_K7d8 / DAHKe8uYux0 / DAHKe6TcihM
Invitation: DAHKe0F1EUc / DAHKezDMKlg / DAHKe0IG1uo / DAHKewO0QSc

### 3.3. v2 라운드 — instagram_post 4 + pinterest_pin 4 + flyer 4 = 12 candidate (이전 보고에 URL 정리됨)

---

## 4. 산출물 (Desktop)

| 파일 | 내용 |
|---|---|
| `~/Desktop/팔자고_v4_개발절차정의서_2026-05-23.docx` | v4 전체 사양 (12장, 27KB) |
| `~/Desktop/팔자고_v41_인수인계_피드백절차서_2026-05-23.docx` | v4.1 인계 + 피드백 프로토콜 (10장, 25KB) |
| `~/Desktop/jaun_v3_4candidates_compare.png` | v3 4종 인물 비교 콜라주 (1.4MB) |
| `~/Desktop/jaun_v4_8candidates_compare.png` | v4 8종 비교 콜라주 (텍스트 템플릿 한계 검증) |
| `~/Desktop/paljago-app/docs/CANVA_BRIEF_JAUN_2026-05-23.md` | 캔바 작업자 단독 전달용 발주서 |
| `~/Desktop/paljago-app/public/characters/_archive_2026-05-23/` | 기존 3캐릭터 PNG 9장 + SVG 3장 백업 |

---

## 5. 미결정 잔존 작업

| # | 항목 | 권장 |
|---|---|---|
| 1 | 인물 PNG 최종 선택 | v3-B (DAHKe9n9uRY) crop 후 jaun.png 사용 권장 |
| 2 | A4 PDF 실인쇄 테스트 | Light/Std/Prem 각 1회 출력 검증 |
| 3 | 25개 hook 한국어 톤 미세 검수 | 사장님 직접 1줄씩 확인 |
| 4 | 캔바 계정 정리 | v4 텍스트 템플릿 8개 design 삭제 |
| 5 | dev 서버 자운 원장 인장 표시 검증 | /result/sample-premium 새로고침 |
| 6 | 당근마켓 비즈프로필 개설 | 캔바 정사각 카드뉴스 5종 + 가격 노출 |
| 7 | 전화상담 카톡채널 또는 Calendly 연결 | Standard·Premium 부가가치 |

---

## 6. 다음 세션 재개 방법

```
박 대표 한 마디: "자운 원장 작업 이어가자"
→ Claude 즉시 행동:
  1) 본 SESSION_ARCHIVE 읽음
  2) v4.1 인수인계 절차서 §9 검수 체크리스트 실행
  3) 미결정 잔존 §5 항목 우선순위 확인
  4) 박 대표 결정 받고 진행
```

---

## 7. 관련 권한 정보 (CLAUDE.md §Vercel Rule 인용)

```
git config user.email = ceo@uamkt.com  (반드시 검증)
MDX <숫자 패턴 0건 (vercel build 차단 방지)
` 2.ext` 중복 파일 0건 (macOS sed 부작용 방지)
AdSense-safe: 신규 블로그 일일 5건 이하 발행
```

---

*본 문서는 2026-05-23 Cowork 세션 종료 시점의 자운 원장 작업 전체 컨텍스트 스냅샷이다. v4.2 사이클 진행 시 본 문서를 갱신한다.*
