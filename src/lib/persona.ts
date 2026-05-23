/**
 * 캐릭터 매칭 로직 — 자운 원장 (紫雲, JA-UN) 단일 IP
 *
 * v2 (2026-05-23 박무진 대표 결정):
 *   기존 3캐릭터 (언니·할매·새벽) 폐기 → 단일 남성 원장 캐릭터로 권위 통일.
 *   당근마켓 + 온라인사이트 + 전화상담 + A4 PDF 결과지 출력 채널 우선화.
 *
 * 백스토리 (공식):
 *   - 본명 비공개. 호(號) 자운(紫雲) — 자줏빛 구름, 길조의 상징.
 *   - 동국대학교 불교학과 졸업 (학부 4년).
 *   - 대한불교 조계종 출가, 약 10여 년 승려 생활.
 *   - 환속(還俗) 후 현재 철학관 원장 겸 명리상담 전문.
 *   - 전문 분야: 사주명리학, 자평진전(子平眞詮), 적천수(滴天髓), 작명.
 *
 * 톤 (3합):
 *   - 신비성 (전직 승려의 도력·수행 깊이)
 *   - 학문성 (동국대 불교학과의 동양철학 정통성)
 *   - 현실성 (환속 후 시민과 직접 대화하는 도시형 상담실 톤)
 *
 * 금기: 점쟁이 클리셰 / 종교적 호객 / 단정 진단 / 외도·이혼 단어 (CLAUDE.md §"절대 금지" 적용)
 */

import type { SajuResult } from "./saju";

export type Tier = "Light" | "Standard" | "Premium";
export type CharacterId = "jaun";

export interface Character {
  id: CharacterId;
  name: string;        // 자운
  hanja: string;       // 紫雲
  romaji: string;      // JA-UN
  title: string;       // 원장
  archetype: string;
  ageRange: string;
  background: string;  // 한 줄 백스토리
  signature: string;   // 시그니처 한 줄
  color: { primary: string; accent: string };
  appearsAt: Tier[];
}

export const CHARACTERS: Record<CharacterId, Character> = {
  jaun: {
    id: "jaun",
    name: "자운",
    hanja: "紫雲",
    romaji: "JA-UN",
    title: "원장",
    archetype: "Sage + Scholar (전직 승려 · 동국대 불교학과 출신 · 환속 후 명리상담)",
    ageRange: "48세",
    background: "동국대 불교학과 졸업, 조계종 출가 후 환속, 현 철학관 원장",
    signature: "단정하지 않습니다. 결의 방향만 보여드립니다.",
    color: { primary: "#4A2C5A", accent: "#D4A574" }, // 자운 자색 + 한지 금
    appearsAt: ["Light", "Standard", "Premium"]
  }
};

/**
 * 메인 발급자 선택 — 자운 원장 단일이므로 항상 'jaun'.
 * (티어별 시그니처/카피 변형은 prompt-templates.ts에서 톤 강도 조정)
 */
export function primaryCharacter(_tier: Tier): CharacterId {
  return "jaun";
}

export function charactersForTier(_tier: Tier): CharacterId[] {
  return ["jaun"];
}

/**
 * 페르소나 — MISI-LOVE 단일 페르소나 (김선영, 38세 돌싱 1년차) 유지.
 * 입력 사주의 일간·연령대를 통해 톤 힌트만 변형.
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
  if (age >= 35) return { ageGroup: "30s_late", toneHint: "30대 후반, 돌싱 또는 첫 결혼 결정 직전" };
  if (age >= 30) return { ageGroup: "30s_early", toneHint: "30대 초반, 첫 결혼 또는 진로 결정의 시기" };
  return { ageGroup: "20s_late", toneHint: "20대 후반, 새 인연 탐색 단계" };
}
