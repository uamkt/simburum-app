/**
 * 캐릭터 이미지 자산 — Canva Magic Media PNG 우선, 없으면 SVG placeholder fallback.
 *
 * Canva W1 결과물을 public/characters/{id}.png 로 떨어뜨리면 자동 우선 사용.
 * 그 전까지는 SVG placeholder (브랜드 그라데이션 + 캐릭터 글자)가 사용됨.
 *
 * Next.js Image 컴포넌트가 SVG/PNG 모두 처리 — 빌드 시 정적 자산 검증.
 */

import type { CharacterId } from "./persona";

const HAS_CANVAS_PNG: Record<CharacterId, boolean> = {
  // Canva PNG 업로드 후 해당 줄을 true 로 토글 (또는 빌드 시 fs.existsSync로 자동 감지하는 게 더 안전한데
  // Next.js Edge 런타임 호환을 위해 명시 토글로 유지)
  // 2026-05-18: 3종 모두 Canva Magic Design 생성·익스포트 완료 (1024×1280 PNG)
  unni: true,      // U2 — Korean woman late 30s, bob hair, beige knit, tea cup + notebook
  halmae: true,    // H2 — grandmother late 60s, gray bun, green nubi jeogori, paper amulet
  saebyeok: true   // S7 — Korean woman 27, hoodie, diary, dawn blue + candle
};

export function characterImagePath(id: CharacterId): string {
  return HAS_CANVAS_PNG[id]
    ? `/characters/${id}.png`
    : `/characters/${id}.svg`;
}

export function characterStoryImagePath(id: CharacterId): string {
  // 1080×1920 인스타 스토리 — PNG만 (Canva 업로드 후)
  return `/characters/${id}-9x16.png`;
}
