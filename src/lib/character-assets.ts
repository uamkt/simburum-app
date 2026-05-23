/**
 * 캐릭터 이미지 자산 — 자운 원장 (紫雲) 단일.
 *
 * v2 (2026-05-23): 기존 3캐릭터 (unni/halmae/saebyeok) 폐기, 자운 원장 1종으로 통일.
 *   기존 PNG/SVG는 public/characters/_archive_2026-05-23/ 에 백업.
 *
 * Canva PNG가 도착하면 HAS_CANVAS_PNG.jaun = true 토글 후 jaun.png 사용.
 * 그 전까지는 jaun.svg placeholder (자운 자색 그라데이션 + "紫雲" 한자).
 *
 * Next.js Image 컴포넌트가 SVG/PNG 모두 처리 — 빌드 시 정적 자산 검증.
 */

import type { CharacterId } from "./persona";

const HAS_CANVAS_PNG: Record<CharacterId, boolean> = {
  // Canva Magic Media로 자운 원장 4종 (메인 1024x1280 / A4 2480x3508 / 1080x1080 / 1080x1920) 생성 후 true
  // 발주 명세서: docs/CANVA_BRIEF_JAUN_2026-05-23.md
  jaun: false
};

export function characterImagePath(id: CharacterId): string {
  return HAS_CANVAS_PNG[id]
    ? `/characters/${id}.png`
    : `/characters/${id}.svg`;
}

export function characterStoryImagePath(id: CharacterId): string {
  // 1080×1920 인스타 스토리·릴스 — PNG만 (Canva 업로드 후)
  return `/characters/${id}-9x16.png`;
}

export function characterA4CoverPath(id: CharacterId): string {
  // 2480×3508 (A4 300dpi) — 결과지 PDF 표지용
  return `/characters/${id}-a4.png`;
}
