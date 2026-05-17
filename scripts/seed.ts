/**
 * 로컬 개발용 시드 스크립트
 *  - 가상 주문 1건 생성 → /result/{orderId} 로 결과지 미리보기
 *  - 실 결제 없이 UI 톤 검증용
 *
 * 실행: `npx tsx scripts/seed.ts`
 */

import { calculateSaju } from "../src/lib/saju";
import { primaryCharacter, snapshotFromBirth } from "../src/lib/persona";
import { saveOrder } from "../src/lib/db";

const SAMPLE = {
  year: 1987, month: 6, day: 15, hour: 5, minute: 30, gender: "F" as const,
  email: "demo@paljago.co.kr", phone: "010-0000-0000",
  tier: "Premium" as const, userKeyword: "이번엔"
};

(async () => {
  const saju = calculateSaju(SAMPLE);
  const persona = snapshotFromBirth(SAMPLE.year);
  const orderId = `seed_${Date.now()}`;

  await saveOrder({
    orderId,
    tier: SAMPLE.tier,
    amount: 24900,
    status: "ISSUED",
    email: SAMPLE.email,
    phone: SAMPLE.phone,
    saju,
    birth: { year: SAMPLE.year, month: SAMPLE.month, day: SAMPLE.day, hour: SAMPLE.hour },
    userKeyword: SAMPLE.userKeyword,
    characterId: primaryCharacter(SAMPLE.tier),
    interpretation: {
      headline: "이번엔 진짜 마지막 사랑일까. 사주가 답합니다.",
      attractionCode: saju.attractionCode,
      axes: {
        axis1_attraction: {
          title: "끌리는 이성 패턴",
          lines: [
            `언니는 ${saju.day.ko}(${saju.day.hanja}) 일주라, 한눈에 마음을 빼앗기는 타입은 아니에요.`,
            "자기 페이스를 지키는 단단한 사람한테 천천히 끌립니다.",
            "짧고 강한 끌림보다, 두 번째 만남에서 더 편해지는 사람과 결이 맞아요."
          ]
        },
        axis5_closing: {
          title: "'이번엔 다를 수 있어요'",
          text: "언니, '이번에 또 안 되면 어떡하지' 라는 그 마음, 사주는 알아요. 안 되는 게 아니라 결이 다른 사람에게 너무 오래 머물렀던 것이에요."
        }
      },
      calendar12: [
        { month: "1월", keyword: "안정·정돈", comment: "본인 통장 정리부터." },
        { month: "6월", keyword: "결의 인연(★)", comment: "셋째 주, 일상 동선의 사람을 주목." },
        { month: "12월", keyword: "마무리·반성", comment: "한 해의 결을 정리." }
      ],
      selfHarmSignal: false
    },
    createdAt: new Date().toISOString(),
    paidAt: new Date().toISOString(),
    issuedAt: new Date().toISOString()
  });

  console.log("✓ 시드 생성 완료. /result/" + orderId);
})();
