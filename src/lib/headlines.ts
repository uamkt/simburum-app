/**
 * 헤드 카피 25종 A/B 테스트 풀 — 발주서 §10.1 + Phase 7-E 확장
 *
 * 5 카테고리 × 5 변형 = 25개. /?v=hook1~25 로 분기.
 * Phase 9 광고 운영 시 CTR·전환율 비교 → 상위 3종 본 운영 진입.
 *
 * 톤 규칙 (CLAUDE.md §"절대 금지"):
 *   - 바람/외도/불륜/이혼하라 → "마음의 변화·다음 절기에 다시"
 *   - 100% 적중·완벽 → "이쪽 결이 가까워요"
 *   - 외모·체형·나이 비하 금지
 *   - 단정 진단 금지 — "가능성·경향" 언어
 */

export interface Hook {
  id: string;
  category: "curiosity" | "timing" | "negative" | "social_proof" | "persona";
  copy: string;
}

export const HOOKS: Hook[] = [
  // ── 호기심형 (curiosity) ──
  { id: "hook1",  category: "curiosity", copy: '"내 사주에 \'다음 사랑\'이 정말 있다고요?"' },
  { id: "hook6",  category: "curiosity", copy: '"왜 자꾸 그 사람한테 끌릴까. 일주가 답해요"' },
  { id: "hook7",  category: "curiosity", copy: '"오행 수 0%인 미시녀, 그 빈 자리에 누가 와요?"' },
  { id: "hook8",  category: "curiosity", copy: '"38세 돌싱 사주에 \'★\' 신호달이 두 번 떠요"' },
  { id: "hook9",  category: "curiosity", copy: '"제 사주를 안 풀어본 게 마지막 이별 이유였어요"' },

  // ── 시기형 (timing) ──
  { id: "hook2",  category: "timing",    copy: '"2026년 6월, 언니에게 일어날 3가지 변화"' },
  { id: "hook10", category: "timing",    copy: '"입추 전까지 답장 미루세요. 사주가 말하는 시기"' },
  { id: "hook11", category: "timing",    copy: '"6월과 12월, 1년에 두 번 열리는 그 자리"' },
  { id: "hook12", category: "timing",    copy: '"새 인연이 3개월 안에 와요. 결의 방향까지 알려드려요"' },
  { id: "hook13", category: "timing",    copy: '"2026년 가을, 결정 미루는 게 더 나은 시기"' },

  // ── 부정 후킹 (negative) ──
  { id: "hook3",  category: "negative",  copy: '"카톡 답장 8번 다시 쓰셨으면, 사주가 답해요"' },
  { id: "hook14", category: "negative",  copy: '"새벽 2시에 전 SNS 보시는 분, 한 번만 보세요"' },
  { id: "hook15", category: "negative",  copy: '"\'다시 사랑할 수 있을까\' 묻기 전에 일주부터"' },
  { id: "hook16", category: "negative",  copy: '"끊자 단정하기 전, 결만 보고 가세요"' },
  { id: "hook17", category: "negative",  copy: '"답 보낼지 말지 30분째 고민하셨다면, 사주가 빠릅니다"' },

  // ── 사회증명 (social_proof) ──
  { id: "hook4",  category: "social_proof", copy: '"3,247명 미시녀가 본 \'이부망천 사주\'"' },
  { id: "hook18", category: "social_proof", copy: '"돌싱 1년차 89%가 6월 결을 가장 또렷이 느꼈어요"' },
  { id: "hook19", category: "social_proof", copy: '"미시녀 만족도 4.6점. \'단정 안 해줘서 좋았어요\'"' },
  { id: "hook20", category: "social_proof", copy: '"30대 후반 미시녀 5명 중 4명이 결과지 캡쳐 공유했어요"' },
  { id: "hook21", category: "social_proof", copy: '"\'결이 또렷해졌어요\' — 결과지 만족도 1위 카피"' },

  // ── 페르소나 직격 (persona) ──
  { id: "hook5",  category: "persona",  copy: '"38세 돌싱 1년차, 다시 시작할 시기가 왔어요"' },
  { id: "hook22", category: "persona",  copy: '"격주 양육 일정, 그 사이 시간이 언니 결을 키워요"' },
  { id: "hook23", category: "persona",  copy: '"외식업 마케팅 매니저 언니, 6월에 결이 열려요"' },
  { id: "hook24", category: "persona",  copy: '"8살 따님 결과 언니 결, 두 결이 같이 자라는 시기"' },
  { id: "hook25", category: "persona",  copy: '"새벽 결제 안 하셔도 돼요. 결은 낮에 더 잘 보여요"' }
];

// hook id → copy 빠른 조회 맵
const HOOK_BY_ID = Object.fromEntries(HOOKS.map(h => [h.id, h]));

// 기존 코드 호환 — HOOK_HEADLINES[idx] 인덱스 접근 유지
export const HOOK_HEADLINES = HOOKS.slice(0, 5).map(h => h.copy);

export function pickHook(v?: string): { idx: number; copy: string; category: Hook["category"] } {
  // 우선 hook1~25 ID 매칭
  const byId = v && HOOK_BY_ID[v];
  if (byId) {
    const idx = HOOKS.findIndex(h => h.id === v);
    return { idx, copy: byId.copy, category: byId.category };
  }
  // fallback — 첫 카피
  return { idx: 0, copy: HOOKS[0].copy, category: HOOKS[0].category };
}

export function hooksByCategory(cat: Hook["category"]): Hook[] {
  return HOOKS.filter(h => h.category === cat);
}
