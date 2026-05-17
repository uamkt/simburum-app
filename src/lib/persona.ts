/**
 * 캐릭터 매칭 로직 — 사장님 정의서 v1.0 §5 캐릭터 IP 3인
 * 결제 티어 × 사주 일주 × 페르소나 분기
 */

import type { SajuResult } from "./saju";

export type Tier = "Light" | "Standard" | "Premium";
export type CharacterId = "unni" | "halmae" | "saebyeok";

export interface Character {
  id: CharacterId;
  name: string;        // 언니 · 할매 · 새벽
  romaji: string;
  archetype: string;
  ageRange: string;
  signature: string;   // 시그니처 한 줄
  color: { primary: string; accent: string };
  appearsAt: Tier[];
}

export const CHARACTERS: Record<CharacterId, Character> = {
  unni: {
    id: "unni",
    name: "언니",
    romaji: "UNNI",
    archetype: "Mentor + Lover",
    ageRange: "35-40세",
    signature: "언니, 그 사람은 언니 결이 아니에요. 오늘은 답장 미뤄요.",
    color: { primary: "#7A1E2C", accent: "#D4A574" },
    appearsAt: ["Light", "Standard", "Premium"]
  },
  halmae: {
    id: "halmae",
    name: "할매",
    romaji: "HALMAE",
    archetype: "Caregiver + Sage",
    ageRange: "60대 후반",
    signature: "애기야, 그 사람은 다음 절기에 다시 봐. 이번 한 해는 본인부터.",
    color: { primary: "#A78BBF", accent: "#88A48A" },
    appearsAt: ["Premium"]
  },
  saebyeok: {
    id: "saebyeok",
    name: "새벽",
    romaji: "SAEBYEOK",
    archetype: "Innocent + Lover",
    ageRange: "27세",
    signature: "이거 보려고 새벽까지 깨어 있으셨죠? 새 사람 와요.",
    color: { primary: "#1F2C44", accent: "#E9B87D" },
    appearsAt: ["Light", "Standard", "Premium"]
  }
};

/**
 * 메인 발급자 선택 — 티어 기준
 * Light/Standard: 언니
 * Premium: 언니 + 할매 (할매가 1년 캘린더 발급)
 * 무료 진입: 새벽 (가이드)
 */
export function primaryCharacter(tier: Tier): CharacterId {
  if (tier === "Premium") return "unni"; // Premium도 메인은 언니, 할매는 보조
  return "unni";
}

export function charactersForTier(tier: Tier): CharacterId[] {
  if (tier === "Premium") return ["unni", "halmae", "saebyeok"];
  if (tier === "Standard") return ["unni", "saebyeok"];
  return ["unni"];
}

/**
 * 페르소나 — MISI-LOVE는 단일 페르소나 (김선영, 38세 돌싱)
 * 입력 사주의 일간·연령대를 통해 변형
 */
export interface PersonaSnapshot {
  ageGroup: "20s_late" | "30s_early" | "30s_late" | "40s_early" | "40s_late" | "50s_early";
  toneHint: string;  // Claude 프롬프트에 합성될 톤 힌트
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
