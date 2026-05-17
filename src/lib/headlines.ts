/**
 * 헤드 카피 5종 A/B 테스트 풀 — 발주서 §10.1 직계
 *
 * /?v=hook1~5 쿼리로 분기. Phase 9 광고 운영 시 클릭률 측정.
 */

export const HOOK_HEADLINES = [
  '"내 사주에 \'다음 사랑\'이 정말 있다고요?"',           // hook1 — 호기심형
  '"2026년 6월, 언니에게 일어날 3가지 변화"',              // hook2 — 시기형
  '"카톡 답장 8번 다시 쓰셨으면, 사주가 답해요"',           // hook3 — 부정 후킹
  '"3,247명 미시녀가 본 \'이부망천 사주\'"',                // hook4 — 사회증명
  '"38세 돌싱 1년차, 다시 시작할 시기가 왔어요"'            // hook5 — 페르소나 직격
];

export function pickHook(v?: string): { idx: number; copy: string } {
  const m = (v || "").match(/^hook([1-5])$/);
  const idx = m ? parseInt(m[1], 10) - 1 : 0;
  return { idx, copy: HOOK_HEADLINES[idx] };
}
