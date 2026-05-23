# 캐릭터 자산 백업 — 2026-05-23

## 이동 사유
박무진 대표 결정 (2026-05-23): 권위 부여를 위해 단일 남성 원장 캐릭터로 IP 전환.
당근마켓 + 온라인사이트 + 전화상담 + A4 PDF 결과지 출력 채널 우선화.

## 보관 자산 (3캐릭터 × 3포맷 = 9장)
- halmae.png / halmae-9x16.png / halmae.svg  (Caregiver+Sage, 60대)
- unni.png   / unni-9x16.png   / unni.svg    (Mentor+Lover, 35-40세)
- saebyeok.png / saebyeok-9x16.png / saebyeok.svg (Innocent+Lover, 27세)

## 복원 방법
필요 시 mv ./_archive_2026-05-23/*.{png,svg} ../  하면 즉시 복원.
단, src/lib/persona.ts·character-assets.ts·mock-result.ts·og/route.tsx의
CharacterId 타입을 'unni' | 'halmae' | 'saebyeok' 로 되돌려야 함.

## 관련 커밋
- 폐기 직전 커밋: 51b5ac0 (Phase 7-E)
- 신규 단일 캐릭터 도입 커밋: TBD (Phase 8-A 예정)
