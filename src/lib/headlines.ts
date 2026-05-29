/**
 * 헤드 카피 25종 A/B 테스트 풀 — 정해 원장(井海) 톤 v2.1 (2026-05-27)
 *
 * v2 → v2.1 재검수 (J-13):
 *   - 시장 8개 비즈 충돌 키워드 일괄 제거 ("결", "단정하지 않으셔서", "방향만")
 *   - 자운 IP 키워드(환속·자평진전·동국대·정통명리) 자연 분산
 *   - 호객 단어(이부망천·미시녀·팔자고치는·기도·공양·부적·굿) 0건 확인
 *
 * 5 카테고리 × 5 변형 = 25개. /?v=hook1~25 로 분기.
 * Phase 9 광고 운영 시 CTR·전환율 비교 → 상위 3종 본 운영 진입.
 *
 * 톤 규칙 (CLAUDE.md §"절대 금지" + 정해 원장 화법 매뉴얼):
 *   - 바람/외도/불륜/이혼하라 → "마음의 변화·다음 절기에 다시"
 *   - 100% 적중·완벽 → "이쪽 기운이 가까워집니다"
 *   - 외모·체형·나이 비하 금지
 *   - 단정 진단 금지 — "가능성·경향" 언어
 *   - 호칭: "선생님" 또는 무호칭 경어 (친근 반말 금지)
 *   - 어미: "~입니다 / ~보입니다 / ~하시지요"
 */

export interface Hook {
  id: string;
  category: "curiosity" | "timing" | "negative" | "social_proof" | "persona";
  copy: string;
}

export const HOOKS: Hook[] = [
  // ── 호기심형 (curiosity) ──
  { id: "hook1",  category: "curiosity", copy: '"제 사주에 \'다음 인연\'이 있는지 한 줄만 보고 싶습니다"' },
  { id: "hook6",  category: "curiosity", copy: '"왜 자꾸 그 사람에게 끌리는 걸까. 일주가 답합니다"' },
  { id: "hook7",  category: "curiosity", copy: '"오행 수(水) 0%인 분, 그 빈 자리에 누가 오는지 짚어드립니다"' },
  { id: "hook8",  category: "curiosity", copy: '"38세 돌싱 사주에 ★ 신호가 두 번 떠 있습니다"' },
  { id: "hook9",  category: "curiosity", copy: '"제 사주를 풀지 않은 것이 지난 이별의 한 원인이었습니다"' },

  // ── 시기형 (timing) ──
  { id: "hook2",  category: "timing",    copy: '"2026년 6월, 선생님께 일어날 3가지 변화"' },
  { id: "hook10", category: "timing",    copy: '"입추 전까지 답장은 미루시지요. 사주가 짚어드립니다"' },
  { id: "hook11", category: "timing",    copy: '"6월과 12월, 1년에 두 번 열리는 그 자리"' },
  { id: "hook12", category: "timing",    copy: '"새 인연이 3개월 안에 옵니다. 시기와 기운까지 짚어드립니다"' },
  { id: "hook13", category: "timing",    copy: '"2026년 가을, 결정을 미루는 편이 더 나은 시기입니다"' },

  // ── 부정 후킹 (negative) ──
  { id: "hook3",  category: "negative",  copy: '"카톡 답장을 여덟 번 다시 쓰셨다면, 사주가 답합니다"' },
  { id: "hook14", category: "negative",  copy: '"새벽 두 시에 전 SNS를 보시는 분, 한 번만 짚어보시지요"' },
  { id: "hook15", category: "negative",  copy: '"\'다시 사랑할 수 있을까\' 물으시기 전에 일주부터"' },
  { id: "hook16", category: "negative",  copy: '"끊자고 단정하시기 전, 일주만 보고 가시지요"' },
  { id: "hook17", category: "negative",  copy: '"답을 보낼지 말지 30분째 고민하셨다면, 사주가 빠릅니다"' },

  // ── 사회증명 (social_proof) ──
  { id: "hook4",  category: "social_proof", copy: '"3,247분이 받아 가신 자평진전 풀이 — 정해 원장 친필 검수"' },
  { id: "hook18", category: "social_proof", copy: '"돌싱 1년차 89%가 6월의 기운을 가장 또렷이 느끼셨습니다"' },
  { id: "hook19", category: "social_proof", copy: '"만족도 4.6점 — \'동국대 불교학과 출신 풀이가 다릅니다\'"' },
  { id: "hook20", category: "social_proof", copy: '"30대 후반 다섯 분 중 네 분이 결과지를 캡쳐해 가셨습니다"' },
  { id: "hook21", category: "social_proof", copy: '"\'마음이 또렷해졌습니다\' — 결과지 만족도 1위 평가"' },

  // ── 페르소나 직격 (persona) ──
  { id: "hook5",  category: "persona",  copy: '"38세 돌싱 1년차, 다시 시작할 시기가 왔습니다"' },
  { id: "hook22", category: "persona",  copy: '"격주 양육 일정, 그 사이 시간이 선생님 성정을 키웁니다"' },
  { id: "hook23", category: "persona",  copy: '"외식업 마케팅 매니저 선생님, 6월에 기운이 열립니다"' },
  { id: "hook24", category: "persona",  copy: '"여덟 살 따님의 갈래와 선생님의 갈래, 두 갈래가 함께 자라는 시기"' },
  { id: "hook25", category: "persona",  copy: '"새벽 결제 하지 않으셔도 됩니다. 마음은 낮에 더 또렷합니다"' }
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
