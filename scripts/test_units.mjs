// 순수 함수 단위 테스트 — 외부 ENV 불필요
import { calculateSaju, pillarsString } from "../src/lib/saju.ts";
import { extractJSON } from "../src/lib/prompt-templates.ts";
import { makeOrderId, PRICES } from "../src/lib/toss.ts";
import { cacheKey } from "../src/lib/claude.ts";
import { primaryCharacter, charactersForTier, snapshotFromBirth } from "../src/lib/persona.ts";

let pass = 0, fail = 0;
function ok(name, cond, extra) {
  if (cond) { console.log("  ✅", name); pass++; }
  else { console.log("  ❌", name, extra || ""); fail++; }
}

console.log("\n[T1] calculateSaju — 김선영 페르소나 (1987-08-15 12:00 F)");
try {
  const s = calculateSaju({ year: 1987, month: 8, day: 15, hour: 12, gender: "F" });
  console.log("    pillars:", pillarsString(s));
  console.log("    오행%:", JSON.stringify(s.elementPercent));
  console.log("    일간:", s.dayStem, "(" + s.dayElement + ")");
  console.log("    끌림코드:", s.attractionCode);
  ok("year pillar 2자", s.year.ko.length === 2);
  ok("hanja 변환", s.year.hanja.length === 2 && /[一-鿿]/.test(s.year.hanja));
  ok("오행 합계 100% 근사", Math.abs(Object.values(s.elementPercent).reduce((a,b)=>a+b,0) - 100) <= 5,
     "합=" + Object.values(s.elementPercent).reduce((a,b)=>a+b,0));
  ok("끌림코드 존재", !!s.attractionCode);
} catch (e) { console.log("  ❌ calculateSaju 예외:", e.message); fail++; }

console.log("\n[T2] extractJSON — 펜스 + 평문 모두");
ok("plain JSON", extractJSON('{"a":1}').a === 1);
ok("```json fenced```", extractJSON('```json\n{"b":2}\n```').b === 2);
ok("앞뒤 잡음", extractJSON('이것은 응답입니다. {"c":3} 끝.').c === 3);
try { extractJSON("no braces"); ok("빈 입력 throw", false); } catch { ok("빈 입력 throw", true); }

console.log("\n[T3] makeOrderId — 형식·유일성");
const ids = new Set();
for (let i = 0; i < 100; i++) ids.add(makeOrderId());
ok("100건 고유", ids.size === 100);
const sample = makeOrderId();
ok("길이 ≤ 22", sample.length <= 22, "len=" + sample.length);
ok("pal_ prefix", sample.startsWith("pal_"));

console.log("\n[T4] cacheKey — 결정성");
const sa = calculateSaju({ year: 1987, month: 8, day: 15, hour: 12, gender: "F" });
const k1 = cacheKey({ saju: sa, tier: "Standard", characterId: "unni", userKeyword: "이직" });
const k2 = cacheKey({ saju: sa, tier: "Standard", characterId: "unni", userKeyword: "이직" });
const k3 = cacheKey({ saju: sa, tier: "Premium",  characterId: "unni", userKeyword: "이직" });
ok("동일 입력 → 동일 키", k1 === k2);
ok("티어 차이 → 키 차이", k1 !== k3);

console.log("\n[T5] persona — 자운 원장 단일 IP (v4 2026-05-23 박무진 결정)");
ok("Light → jaun", primaryCharacter("Light") === "jaun");
ok("Standard → jaun", primaryCharacter("Standard") === "jaun");
ok("Premium → jaun", primaryCharacter("Premium") === "jaun");
ok("모든 티어 단일 캐릭터", charactersForTier("Light").length === 1 && charactersForTier("Standard").length === 1 && charactersForTier("Premium").length === 1);
ok("1987 → 30s_late", snapshotFromBirth(1987).ageGroup === "30s_late");

console.log("\n[T6] PRICES — 발주서 일치");
ok("Light 4900", PRICES.Light === 4900);
ok("Standard 12900", PRICES.Standard === 12900);
ok("Premium 24900", PRICES.Premium === 24900);

console.log(`\n━━━ 결과: ${pass} pass / ${fail} fail ━━━`);
process.exit(fail > 0 ? 1 : 0);
