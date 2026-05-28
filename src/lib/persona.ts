/**
 * 캐릭터 매칭 로직 — 정해 원장 (井海, JEONG-HAE) 단일 IP · 心부름연구소
 *
 * v3.0 (2026-05-26 박무진 대표 결정):
 *   기존 자운(紫雲) → 정해(井海)로 호 변경.
 *   외모·동국대·환속 백스토리 그대로 유지 (자운 PNG 9종 100% 재활용).
 *   사이트명: 팔자고 → 心부름연구소 전환.
 *   IP 추가: 心 3대 분석 (心性·心情·良心) 프레임 도입.
 *
 * v2 (2026-05-23): 기존 3캐릭터 폐기 → 자운 원장 단일 IP.
 * v1 (2025-...): 기존 3캐릭터 (언니·할매·새벽).
 *
 * 백스토리 (공식 v3.0):
 *   - 본명 비공개. 호(號) 정해(井海) — 우물(井)의 깊이 + 바다(海)의 넓이.
 *     한 사람의 마음(心) 깊이와 우주의 넓이를 모두 짚어 본다는 뜻.
 *   - 동국대학교 불교학과 졸업 (학부 4년).
 *   - 대한불교 조계종 출가, 약 10여 년 승려 생활.
 *   - 환속(還俗) 후 명리학 17년 연구 + 心부름연구소 원장.
 *   - 전문 분야: 자평진전(子平眞詮)·적천수(滴天髓)·궁통보감(窮通寶鑑)
 *                + 心 3대 분석 (心性·心情·良心).
 *
 * IP 핵심 — 心 3대 분석 프레임:
 *   - 心性 (성격·기질·재능)        → 사주 일주 기반
 *   - 心情 (감정·인연·관계)        → 사주 합·충 기반
 *   - 良心 (도덕·직업·중요한 결단)  → 사주 격국 기반
 *
 * 톤 (3합):
 *   - 신비성 (전직 승려의 도력·수행 깊이)
 *   - 학문성 (동국대 불교학과 + 명리 17년 연구 권위)
 *   - 현실성 (환속 후 시민과 직접 대화하는 도시형 상담실 톤)
 *
 * 금기: 점쟁이 클리셰 / 종교적 호객 / 단정 진단 / 외도·이혼 단어 / "결"·"한결" (CLAUDE.md §"절대 금지" 적용)
 */

import type { SajuResult } from "./saju";

export type Tier = "Light" | "Standard" | "Premium";
// ★ 2026-05-26 v3.0: jaun → jeonghae. 코드 호환을 위해 jaun alias 유지.
export type CharacterId = "jeonghae";

export interface Character {
  id: CharacterId;
  name: string;        // 정해
  hanja: string;       // 井海
  romaji: string;      // JEONG-HAE
  title: string;       // 원장
  archetype: string;
  ageRange: string;
  background: string;  // 한 줄 백스토리
  signature: string;   // 시그니처 한 줄
  color: { primary: string; accent: string; ink: string }; // ink = 心 朱紅
  appearsAt: Tier[];
}

export const CHARACTERS: Record<CharacterId, Character> = {
  jeonghae: {
    id: "jeonghae",
    name: "정해",
    hanja: "井海",
    romaji: "JEONG-HAE",
    title: "원장",
    archetype: "Sage + Scholar (전직 승려 · 동국대 불교학과 출신 · 환속 후 명리 17년 · 心부름연구소 원장)",
    ageRange: "47세",
    background: "동국대 불교학과 졸업, 조계종 출가 후 환속, 心부름연구소 원장 · 명리 17년 · 心 3대 분석",
    signature: "心(마음)이 부르는 것을 짚어드립니다.",
    color: { primary: "#4A2C5A", accent: "#D4A574", ink: "#C0392B" }, // 자색 + 한지 금 + 心 朱紅
    appearsAt: ["Light", "Standard", "Premium"]
  }
};

/**
 * 메인 발급자 선택 — 정해 원장 단일이므로 항상 'jeonghae'.
 */
export function primaryCharacter(_tier: Tier): CharacterId {
  return "jeonghae";
}

export function charactersForTier(_tier: Tier): CharacterId[] {
  return ["jeonghae"];
}

/**
 * 페르소나 — 입력 사주의 일간·연령대를 통해 톤 힌트만 변형.
 * 30~50대 여성 일상 페르소나 + 30~50대 자기성찰 페르소나 통합.
 */
export interface PersonaSnapshot {
  ageGroup: "20s_late" | "30s_early" | "30s_late" | "40s_early" | "40s_late" | "50s_early";
  toneHint: string;
}

export function snapshotFromBirth(year: number): PersonaSnapshot {
  const now = new Date().getFullYear();
  const age = now - year;
  if (age >= 50) return { ageGroup: "50s_early", toneHint: "50대 초반, 본인을 위한 시간을 처음 가져보는 단계" };
  if (age >= 45) return { ageGroup: "40s_late", toneHint: "40대 후반, 자녀 양육 정점 통과한 분" };
  if (age >= 40) return { ageGroup: "40s_early", toneHint: "40대 초반, 권태기 또는 재혼 고민의 시기" };
  if (age >= 35) return { ageGroup: "30s_late", toneHint: "30대 후반, 첫 결혼 결정 직전 또는 진로 분기점" };
  if (age >= 30) return { ageGroup: "30s_early", toneHint: "30대 초반, 첫 결혼 또는 진로 결정의 시기" };
  return { ageGroup: "20s_late", toneHint: "20대 후반, 새 인연 탐색 단계" };
}
