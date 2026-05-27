/**
 * Anthropic Claude API 클라이언트 — 사장님 정의서 §9 직계
 * 사주 8자 + 페르소나 변수만 전송 (개인식별정보 미전송)
 */

import Anthropic from "@anthropic-ai/sdk";
import { buildSajuPrompt, extractJSON } from "./prompt-templates";
import type { SajuResult } from "./saju";
import type { CharacterId, PersonaSnapshot, Tier } from "./persona";

const client = new Anthropic({ apiKey: process.env.ANTHROPIC_API_KEY! });
const MODEL = process.env.ANTHROPIC_MODEL || "claude-sonnet-4-5";

export interface SajuInterpretation {
  headline: string;
  attractionCode: string;
  axes: Record<string, any>;
  calendar12: Array<{ month: string; keyword: string; comment: string }> | null;
  // J-9 Standard 6개월 미니 캘린더 (2026-05-27)
  calendar6?: Array<{ month: string; flow: string }> | null;
  selfHarmSignal: boolean;
}

export async function interpretSaju(args: {
  saju: SajuResult;
  persona: PersonaSnapshot;
  tier: Tier;
  characterId: CharacterId;
  userKeyword?: string;
}): Promise<SajuInterpretation> {
  const prompt = buildSajuPrompt(args);

  const resp = await client.messages.create({
    model: MODEL,
    max_tokens: 4096,
    messages: [{ role: "user", content: prompt }]
  });

  const text = resp.content
    .filter((b: any) => b.type === "text")
    .map((b: any) => b.text)
    .join("\n");

  const json = extractJSON(text);
  return json as SajuInterpretation;
}

/**
 * 결과지 캐싱 키 — 동일 입력 시 재생성 비용 절감.
 * 사주 8자 + 페르소나 + 티어 + 키워드 해시
 */
export function cacheKey(args: {
  saju: SajuResult;
  tier: Tier;
  characterId: CharacterId;
  userKeyword?: string;
}): string {
  const { saju, tier, characterId, userKeyword } = args;
  return `interp:${saju.year.ko}${saju.month.ko}${saju.day.ko}${saju.hour.ko}:${tier}:${characterId}:${userKeyword || "_"}`;
}
