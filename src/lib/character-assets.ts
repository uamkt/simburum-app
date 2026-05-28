/**
 * 캐릭터 이미지 자산 — 자운 원장 (紫雲) 단일.
 *
 * v3 (2026-05-26): Higgsfield Nano Banana Pro 라운드 1 9종 PNG 통합 완료.
 *   Reference Element ID (영구 잠금): ef6d0b8f-7128-43f2-97f5-5ef334ade44e
 *   Element Name: jaun-master-v1
 *   생성 모델: nano_banana_pro (Nano Banana Pro · Google DeepMind / Gemini 3 Pro Image)
 *   해상도: 1536×2048 (3:4) · 2048×2048 (1:1 SNS)
 *   메인 컷 prompt: BRANDING_JAUN_v1 § "메인 hero" LOCKED 명세 100% 구현.
 *
 *   v3 산출물 9종 (public/characters/):
 *     jaun.png         메인 hero (한지 서재 + 자색 그라데이션, 도브 그레이 한복)
 *     jaun-saju.png    명리상담 (한지 위 사주 8자 붓글씨)
 *     jaun-tea.png     차담 (한옥 상담실 + 청자 다기)
 *     jaun-study.png   서재 (자평진전·적천수·궁통보감 책상)
 *     jaun-phone.png   전화상담 (헤드셋 + 책상)
 *     jaun-karrot.png  당근 만남 (서울 한옥마을 카페 + 청차 잔)
 *     jaun-sns.png     SNS 프로필 (1:1 클로즈업 헤드샷)
 *     jaun-a4.png      A4 결과지 hero (A4 결과지 들고 정면 포즈)
 *     jaun-brush.png   붓글씨 (두루마리 한지에 붓으로 사주 풀이)
 *
 *   기존 SVG placeholder는 _archive_2026-05-23/ 에 보관.
 *
 * Next.js Image 컴포넌트가 SVG/PNG 모두 처리 — 빌드 시 정적 자산 검증.
 */

import type { CharacterId } from "./persona";

/**
 * Higgsfield 라운드 1 PNG 통합 토글.
 * 새 PNG 라운드 발주 시 false 전환하여 svg fallback 복귀 가능.
 */
// ★ 2026-05-26 v3.0: jaun → jeonghae 호 변경. PNG 파일명은 jaun*.png 유지 (자산 재활용).
const HAS_HERO_PNG: Record<CharacterId, boolean> = {
  jeonghae: true
};

/**
 * 9종 액션 슬롯 — 결과지·랜딩·상담 페이지에서 컨텍스트별 사용.
 *   ── 라운드 1 통합 9종 (Higgsfield Nano Banana Pro, 2026-05-26) ──
 *   main:    메인 hero (default) — 한지 서재 + 자색 그라데이션
 *   saju:    명리상담 — /result Saju 섹션, /pricing Light 카드
 *   tea:     차담 — /booking 차담 CTA, /about-jaun 환속 후 일상 톤
 *   study:   서재 — /about-jaun 학자 톤 섹션, /result 결의 방향 보조 컷
 *   phone:   전화상담 — /booking phone CTA
 *   karrot:  당근 만남 — /pricing Standard, 당근 비즈프로필
 *   sns:     1:1 정사각 — SNS·Instagram·X·Facebook 프로필 아바타
 *   a4:      A4 결과지 표지 — PDF 다운로드·인쇄용 hero
 *   brush:   붓글씨 — /result Premium 섹션, 사주 8자 시각화 보조
 */
export type CharacterAction =
  | "main"
  | "saju"
  | "tea"
  | "study"
  | "phone"
  | "karrot"
  | "sns"
  | "a4"
  | "brush";

const ACTION_FILENAME: Record<CharacterAction, string> = {
  main: "jaun.png",
  saju: "jaun-saju.png",
  tea: "jaun-tea.png",
  study: "jaun-study.png",
  phone: "jaun-phone.png",
  karrot: "jaun-karrot.png",
  sns: "jaun-sns.png",
  a4: "jaun-a4.png",
  brush: "jaun-brush.png"
};

/**
 * 메인 hero 이미지 — 결과지 헤더·랜딩 등 기본 표시.
 * PNG 미통합 상태에서는 svg placeholder fallback.
 */
// ★ 2026-05-26 v3.0: id "jeonghae"로 변경되었으나 PNG 파일은 jaun*.png 그대로 활용 (자산 재활용).
export function characterImagePath(_id: CharacterId): string {
  return HAS_HERO_PNG[_id]
    ? `/characters/jaun.png`
    : `/characters/jaun.svg`;
}

/**
 * 컨텍스트별 액션 이미지 — main 외 8종.
 * 미통합 또는 정의되지 않은 액션은 메인 hero로 fallback.
 */
export function characterActionImagePath(id: CharacterId, action: CharacterAction): string {
  if (!HAS_HERO_PNG[id]) return characterImagePath(id);
  const fname = ACTION_FILENAME[action];
  return fname ? `/characters/${fname}` : characterImagePath(id);
}

/**
 * 1080×1920 인스타 스토리·릴스용 — 9:16 세로 컷.
 * 라운드 1에서는 별도 9:16 미발주 — 메인 hero(3:4)로 fallback.
 * 라운드 2 발주 시 jaun-9x16.png 추가 + story9x16 action 등록.
 */
export function characterStoryImagePath(id: CharacterId): string {
  return characterImagePath(id);
}

/**
 * 2480×3508 (A4 300dpi) 결과지 PDF 표지용.
 * 라운드 1에서는 1536×2048 (2K) PNG로 대체 — Premium PDF는 코드 합성으로 사주 8자 오버레이.
 * 정식 300dpi 발주 시 jaun-a4-300dpi.png 추가 후 토글.
 */
export function characterA4CoverPath(id: CharacterId): string {
  return characterActionImagePath(id, "a4");
}
