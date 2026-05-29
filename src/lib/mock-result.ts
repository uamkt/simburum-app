/**
 * 결과지 샘플 fixture — v1.0 직계 (★ 2026-05-27 정해 원장 心 3대 분석 라벨 추가)
 *
 * 사용:
 *   - /result/sample-light    → Light 1축
 *   - /result/sample-standard → Standard 3축
 *   - /result/sample-premium  → Premium 5축 + 12개월 캘린더
 *
 * 페르소나: 김선영 (1987-08-15 12:00 F · 38세 돌싱 1년차)
 * 사주: 정묘년·무신월·병신일·갑오시
 * 오행: 목25 / 화38 / 토13 / 금25 / 수0% (수 결핍)
 * 일간: 병(화)
 *
 * 톤 규칙: 친구 언니 톤, 위로 80% + 직설 20%, 금기어 회피 (CLAUDE.md §"절대 금지")
 */

import type { OrderRecord } from "./db";
import type { SajuInterpretation } from "./claude";
import type { Tier } from "./persona";
import { calculateSaju } from "./saju";

const SAMPLE_BIRTH = { year: 1987, month: 8, day: 15, hour: 12 };
const SAMPLE_SAJU = calculateSaju({ ...SAMPLE_BIRTH, gender: "F" });
const SAMPLE_CREATED = "2026-05-18T02:00:00.000Z";

// ===== 1축 — 心性 (성품·기질) → 끌리는 이성 패턴 (모든 티어) =====
const AXIS1_ATTRACTION = {
  title: "心性 — 성품·기질이 부르는 이성 패턴",
  lines: [
    "언니는 병신일(丙申)에 태어나셨어요. 일주의 '병'은 한낮의 햇빛, '신'은 단단한 금속이에요. 밝게 빛나면서도 안에는 또렷한 성정을 가진 사람이에요. 그래서 언니는 자기를 닮아 성정이 또렷한 사람한테 천천히 끌립니다. 한눈에 마음을 빼앗기는 타입이 아니에요.",
    "오행으로 보면 화(火) 38%로 우세하고 수(水)가 0%예요. 언니 안에 열기는 있는데 그 열을 식혀줄 차분함이 부족하다는 뜻이에요. 그래서 자기 페이스가 분명한 사람—말이 많지 않아도 자기 생각이 단단한 사람—한테 마음이 끌립니다. 짧고 강한 끌림보다 두 번째 만남에서 더 편해지는 사람이 맞아요.",
    "직설적으로 말하면, 첫 만남에서 '이 사람 재밌다'고 느끼는 사람은 언니랑 한 달을 못 가요. 처음엔 답답해 보였는데 일주일 지나서 다시 떠오르는 사람—그 사람이 언니 성정에 가까운 사람입니다.",
    "한 줄로: 분위기를 끌어가는 사람보다 분위기를 잡아주는 사람."
  ]
};

// ===== 2축 — 心情 (감정·관계) → 현재 인연의 길흉 (Std/Prem) =====
const AXIS2_CURRENT = {
  title: "心情 — 지금 인연의 길흉",
  lines: [
    "유리한 시기: 2026년 6월~7월. 일주 병(화)과 월지 신(금)이 만나는 시기예요. 마음이 정리되고 또렷해지는 흐름입니다. 이 시기에 새로 시작한 관계는 6개월 안에 형태를 갖춥니다.",
    "이어가는 시기: 9월~10월. 가을 금(金) 기운이 들어와 언니 일주를 받쳐줍니다. 이 시기에는 끊어내기보다 천천히 거리를 두는 게 흐름에 맞아요. 결단보다는 '3개월만 거리'를 두는 게 답입니다.",
    "다음 절기까지의 신호: 입추(立秋) 전후로 마음의 변화가 옵니다. 지금 답장 미루고 있는 사람이 있다면, 입추 전까지는 답하지 마세요. 그 사람이 먼저 마음을 정리할 거예요.",
    "케이스 노트 1: 같은 일주의 비슷한 사주 5분 중 4분이 8월에 한 번 더 흔들렸고, 그중 3분은 9월에 다른 사람을 만났어요.",
    "케이스 노트 2: '끊자'고 단정하기보다 '이번 달은 거리를 두자'로 표현하시면 됩니다. 단정적 결단은 기운을 더 흐트러뜨려요."
  ]
};

// ===== 3축 — 心情 (인연 흐름) → 새 인연 시기·방향 (Std/Prem) =====
const AXIS3_NEW = {
  title: "心情 — 새 인연이 부르는 시기와 방향",
  lines: [
    "★ 6월 — 가장 강한 신호달입니다. 일간 병(화)이 사월(巳月)에 통근하는 시기. 새로운 사람을 마주칠 확률이 1년 중 가장 높아요.",
    "★ 12월 — 두 번째 강한 신호달. 동지(冬至) 직전 정묘(丁卯) 갈래의 사람과 만남이 있을 수 있어요. 옛 인연 같은 새 인연일 수도 있습니다.",
    "만남의 향(向): 너무 시끌벅적한 자리는 피하세요. 작은 모임, 책 모임, 직장 옆 사람, 격주로 본 적 있는 사람—이런 자리에서 인연이 옵니다.",
    "타이밍 노트 1: 6월에 만난 사람이 7월에 잠깐 멀어져 보여도 끝이 아니에요. 7월은 시험기예요.",
    "타이밍 노트 2: 9월 추석 전후로 한 번 더 정리되는 시기. 이때까지 남아있는 사람이 진짜예요.",
    "타이밍 노트 3: 8살 따님 격주 양육 일정과 겹치는 시기는 새 인연 시작이 어려워요. 격주가 아닌 주에 약속을 잡아주세요.",
    "타이밍 노트 4: 새벽 2시에 떠오르는 사람 ≠ 성정에 맞는 사람. 새벽에 떠오르면 일단 답장 미루세요."
  ]
};

// ===== 4축 — 良心 (실천·결단) → 자존감 회복 액션 =====
const AXIS4_ACTION = {
  title: "良心 — 자존감 회복 7일·30일 실천",
  days7: [
    "Day 1 — 카톡 답장 다시 쓰기 멈추기. 한 번에 보내고 닫기.",
    "Day 2 — 거울 보고 '이번 절기는 나부터' 한 번 말하기.",
    "Day 3 — 옛 SNS 한 번도 안 들어가기 (블락 아닌 거리두기).",
    "Day 4 — 따님과 차 한 잔 같이 마시기. 사람의 기운을 다시 느끼는 날.",
    "Day 5 — 오늘 결정 안 해도 되는 일은 결정하지 않기.",
    "Day 6 — 친구 언니한테 전화. '나 어때 보여' 한 번만 묻기.",
    "Day 7 — 거울 보고 '나 잘하고 있어' 말하고 자기."
  ],
  days30: [
    "Day 1-7 — 위 7일 액션 그대로",
    "Day 8 — 새벽 결제 패턴 끊기 (밤 12시 이후 어떤 결정도 미루기)",
    "Day 9 — 새 일기장 한 권 시작. 줄 칸 좁은 걸로.",
    "Day 10 — 안 가본 카페 한 군데 혼자 가기",
    "Day 11 — 따님 학교 일정표 다시 정리, 격주 양육 외 본인 시간 확보",
    "Day 12 — 한 권 책 시작 (소설 권장, 자기계발 비권장)",
    "Day 13 — 휴대폰 알림 정리, 카톡 채팅방 5개 정리",
    "Day 14 — 옛 사진 정리 (지우지 말고 한 폴더로 옮기기)",
    "Day 15 — 따뜻한 차 마시기, 한 자리에서 30분 가만히 있기",
    "Day 16 — 한 시간 산책 (이어폰 없이)",
    "Day 17 — 거울 앞에서 옷 정리, 안 입는 옷 5벌 빼기",
    "Day 18 — 친구 언니 만나서 2시간 수다",
    "Day 19 — 결제 한 건 미루기 (충동 결제 1건 끊기)",
    "Day 20 — 따님과 함께 작은 외출",
    "Day 21 — 새 향수 또는 새 립스틱 한 개 사기",
    "Day 22 — 운동 30분 (걷기든 요가든)",
    "Day 23 — 일기 다시 펴서 첫 일주일 회고",
    "Day 24 — 오랜만에 안 본 친구한테 안부 카톡 1통",
    "Day 25 — 자기 전 5분 명상",
    "Day 26 — 새 노트 한 페이지에 '이번 절기에 하고 싶은 것 5개' 쓰기",
    "Day 27 — 그중 1개 실행",
    "Day 28 — 다른 사람 SNS 30분 이상 보지 않기",
    "Day 29 — 거울 보고 '나 성정이 다 자랐어' 말하기",
    "Day 30 — 한 줄 회고: '한 달 전 나와 지금 나, 뭐가 다른가'"
  ]
};

// ===== 5축 — 心 종합 (마무리) → '이번엔 다를 수 있어요' =====
const AXIS5_CLOSING = {
  title: "心 종합 — '이번엔 다를 수 있어요'",
  text: `언니, 38세 돌싱 1년차라고 하셨죠. 일주 병신(丙申)으로 보면 언니는 성정이 다 자란 사람이에요. 지난 한 해는 갈래를 다듬는 시간이었어요. 끝난 게 아니라 마음이 또렷해진 거예요.

오행 수(水)가 0%인 게 걱정되시면, 그게 바로 다음 인연이 들어올 빈 자리예요. 채워질 자리가 있다는 뜻이에요. 6월에 그 자리가 가장 크게 열려요.

이번엔 다를 수 있어요. 지난번엔 성정이 덜 자라서 안 맞는 사람과도 흐름을 맞춰보려 하셨거든요. 지금은 다르게 보일 거예요. 성정이 안 맞으면 처음부터 보입니다.

따님은 따님 갈래가 있고, 언니는 언니 갈래가 있어요. 두 갈래가 같이 자라는 시기예요. 격주 양육 일정이 답답해 보여도 그 사이 시간이 언니 성정을 단단하게 하는 시간이에요.

언니, 이번 절기는 본인부터예요.

— 마음이 많이 힘드실 때는 사주는 잠시 접어두시고, 24시간 무료인 1393 자살예방상담전화로 한 번만 전화해 주세요. 전문가가 옆에서 같이 들어줄 거예요.`
};

// ===== 12개월 인연 캘린더 (Premium 전용) =====
const CALENDAR_12 = [
  { month: "1월", keyword: "정돈·휴식", comment: "마음을 정리하는 달. 새 시작은 아직." },
  { month: "2월", keyword: "관계 점검", comment: "지난 인연 정리. 새 인연 아직 멀어요." },
  { month: "3월", keyword: "준비·자기관리", comment: "본인 갈래를 다듬는 시기. 4월 신호를 위한 준비." },
  { month: "4월", keyword: "작은 인연 신호", comment: "주변에서 작은 소개가 들어올 수 있어요." },
  { month: "5월", keyword: "기운 열림", comment: "마음이 열리기 시작. 6월의 기운을 미리 느끼는 달." },
  { month: "6월", keyword: "★ 새 인연 강신호", comment: "1년 중 가장 강한 신호. 작은 모임 자리 적극." },
  { month: "7월", keyword: "시험기", comment: "6월 인연이 잠깐 멀어 보여도 끝 아님. 답장 미루기." },
  { month: "8월", keyword: "정리·결단 회피", comment: "단정적 결단 금지. 거리만 두기. '끊자'는 결 흐림." },
  { month: "9월", keyword: "재정렬", comment: "추석 전후 한 번 더 갈래 정돈. 진짜는 남아요." },
  { month: "10월", keyword: "안정·이어감", comment: "남은 사람과 호흡을 맞추는 달." },
  { month: "11월", keyword: "내적 점검", comment: "본인 갈래 다시 보기. 결정 미루기 OK." },
  { month: "12월", keyword: "★ 두 번째 신호", comment: "동지 직전 옛 갈래의 사람과 새 인연. 만남 자리 열어두기." }
];

// ===== 6개월 사주 흐름 미니 캘린더 (Standard 전용 — J-9, 2026-05-27) =====
// Premium 12개월의 절반. 재물·인연·이동 핵심 흐름만 한 줄씩.
const CALENDAR_6 = [
  { month: "6월", flow: "★ 새 인연 강신호 — 작은 모임에서 마주칠 사람 있음." },
  { month: "7월", flow: "6월 인연의 시험기 — 답장 미루기, 결단 회피." },
  { month: "8월", flow: "재물·이동 정체 — 큰 결정 미루는 달." },
  { month: "9월", flow: "재정렬 — 추석 전후 한 번 더 갈래 정돈." },
  { month: "10월", flow: "안정·이어감 — 남은 사람과 호흡을 맞추는 시기." },
  { month: "11월", flow: "내적 점검 — 본인 갈래 다시 보기, 새 시작은 아직." }
];

// ===== Tier별 axes 조합 =====
function makeInterpretation(tier: Tier): SajuInterpretation {
  const base = {
    headline: "이번엔 진짜 마지막 사랑일까. 사주가 답합니다.",
    attractionCode: "밝은 빛 — 분위기를 끌어가는 사람",
    selfHarmSignal: false,
    calendar12: tier === "Premium" ? CALENDAR_12 : null,
    calendar6: tier === "Standard" ? CALENDAR_6 : null
  };

  if (tier === "Light") {
    return { ...base, axes: { axis1_attraction: AXIS1_ATTRACTION } };
  }
  if (tier === "Standard") {
    return {
      ...base,
      axes: {
        axis1_attraction: AXIS1_ATTRACTION,
        axis2_current: AXIS2_CURRENT,
        axis3_new: AXIS3_NEW,
        axis5_closing: AXIS5_CLOSING
      }
    };
  }
  // Premium
  return {
    ...base,
    axes: {
      axis1_attraction: AXIS1_ATTRACTION,
      axis2_current: AXIS2_CURRENT,
      axis3_new: AXIS3_NEW,
      axis4_action: AXIS4_ACTION,
      axis5_closing: AXIS5_CLOSING
    }
  };
}

const SAMPLE_TIERS: Record<string, Tier> = {
  "sample-light": "Light",
  "sample-standard": "Standard",
  "sample-premium": "Premium"
};

export function isSampleOrderId(id: string): boolean {
  return id in SAMPLE_TIERS;
}

export function getSampleOrder(id: string): OrderRecord | null {
  const tier = SAMPLE_TIERS[id];
  if (!tier) return null;

  return {
    orderId: id,
    tier,
    amount: tier === "Light" ? 4900 : tier === "Standard" ? 12900 : 24900,
    status: "ISSUED",
    email: "sample@paljago.co.kr",
    saju: SAMPLE_SAJU,
    birth: SAMPLE_BIRTH,
    userKeyword: "이직",
    characterId: "jeonghae",
    interpretation: makeInterpretation(tier),
    createdAt: SAMPLE_CREATED,
    paidAt: SAMPLE_CREATED,
    issuedAt: SAMPLE_CREATED
  };
}
