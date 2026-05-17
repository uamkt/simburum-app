/**
 * 팔자고 사주 계산 래퍼 — lunar-javascript 기반
 * 사장님 정의서 v1.0 §3 사주 엔진 그대로
 *
 * - 양력 → 음력 변환
 * - 사주 8자(년주·월주·일주·시주) 계산
 * - 오행 분포 계산
 * - 일주 기준 끌림 코드 산출
 */

// @ts-ignore — lunar-javascript는 자체 타입 미포함
import { Solar } from "lunar-javascript";

export interface BirthInput {
  year: number;       // 양력 연 (1900~2100)
  month: number;      // 양력 월 (1~12)
  day: number;        // 양력 일 (1~31)
  hour: number;       // 시 (0~23)
  minute?: number;    // 분 (0~59) — 시진 보정용
  gender: "F" | "M";  // 성별 (페르소나 분기용 — MISI-LOVE는 F만 노출)
}

export interface SajuPillar {
  ko: string;        // 한글 (예: "을유")
  hanja: string;     // 한자 (예: "乙酉")
  stem: string;      // 천간 (예: "을")
  branch: string;    // 지지 (예: "유")
  stemElement: string;   // 천간 오행 (목·화·토·금·수)
  branchElement: string; // 지지 오행
  branchAnimal: string;  // 지지 동물 (자축인묘진사오미신유술해 → 쥐·소·범 …)
}

export interface SajuResult {
  year: SajuPillar;
  month: SajuPillar;
  day: SajuPillar;    // 일주 = "나"
  hour: SajuPillar;
  elementCount: { 목: number; 화: number; 토: number; 금: number; 수: number };
  elementPercent: { 목: number; 화: number; 토: number; 금: number; 수: number };
  dayStem: string;        // 일간 (사주의 "나")
  dayElement: string;     // 일간 오행
  attractionCode: string; // 끌림 코드 (5축 ①에서 사용)
}

const ELEMENT_OF_STEM: Record<string, string> = {
  갑: "목", 을: "목", 병: "화", 정: "화", 무: "토",
  기: "토", 경: "금", 신: "금", 임: "수", 계: "수"
};
const ELEMENT_OF_BRANCH: Record<string, string> = {
  자: "수", 축: "토", 인: "목", 묘: "목", 진: "토", 사: "화",
  오: "화", 미: "토", 신: "금", 유: "금", 술: "토", 해: "수"
};
const ANIMAL_OF_BRANCH: Record<string, string> = {
  자: "쥐", 축: "소", 인: "범", 묘: "토끼", 진: "용", 사: "뱀",
  오: "말", 미: "양", 신: "원숭이", 유: "닭", 술: "개", 해: "돼지"
};

// 일주 → 끌림 코드 (5축 ①) — 60갑자별 1줄 매핑 일부 (전체는 60수)
const ATTRACTION_BY_DAY_STEM: Record<string, string> = {
  갑: "큰 결의 끌림 — 솔직한 사람",
  을: "천천히 끌림 — 두 번째 만남에서 풀리는 사람",
  병: "밝은 결 — 분위기를 끌어가는 사람",
  정: "조용한 빛 — 옆에서 따뜻한 사람",
  무: "단단한 결 — 흔들리지 않는 사람",
  기: "넉넉한 결 — 한 발 물러서 챙기는 사람",
  경: "선명한 결 — 직설적이고 또렷한 사람",
  신: "섬세한 결 — 작은 신호를 알아차리는 사람",
  임: "물의 결 — 흐름에 맞춰주는 사람",
  계: "고요한 결 — 깊이가 있는 사람"
};

// lunar-javascript는 한자(예: "丁卯")를 반환하므로 한자 → 한글 정규화 후 기존 매핑 사용
const STEM_HANJA_TO_HANGUL: Record<string, string> = {
  甲:"갑", 乙:"을", 丙:"병", 丁:"정", 戊:"무",
  己:"기", 庚:"경", 辛:"신", 壬:"임", 癸:"계"
};
const BRANCH_HANJA_TO_HANGUL: Record<string, string> = {
  子:"자", 丑:"축", 寅:"인", 卯:"묘", 辰:"진", 巳:"사",
  午:"오", 未:"미", 申:"신", 酉:"유", 戌:"술", 亥:"해"
};
const STEM_HANGUL_TO_HANJA: Record<string, string> = Object.fromEntries(
  Object.entries(STEM_HANJA_TO_HANGUL).map(([h, k]) => [k, h])
);
const BRANCH_HANGUL_TO_HANJA: Record<string, string> = Object.fromEntries(
  Object.entries(BRANCH_HANJA_TO_HANGUL).map(([h, k]) => [k, h])
);

function pillarFrom(raw: string): SajuPillar {
  // raw가 한자든 한글이든 모두 수용 (lunar-javascript는 한자 반환)
  const c0 = raw.charAt(0);
  const c1 = raw.charAt(1);
  const stem = STEM_HANJA_TO_HANGUL[c0] || c0;       // 한자면 한글로, 한글이면 그대로
  const branch = BRANCH_HANJA_TO_HANGUL[c1] || c1;
  const hanjaStem = STEM_HANGUL_TO_HANJA[stem] || c0;
  const hanjaBranch = BRANCH_HANGUL_TO_HANJA[branch] || c1;
  return {
    ko: stem + branch,
    hanja: hanjaStem + hanjaBranch,
    stem,
    branch,
    stemElement: ELEMENT_OF_STEM[stem] || "?",
    branchElement: ELEMENT_OF_BRANCH[branch] || "?",
    branchAnimal: ANIMAL_OF_BRANCH[branch] || "?"
  };
}

export function calculateSaju(input: BirthInput): SajuResult {
  const solar = Solar.fromYmdHms(
    input.year, input.month, input.day,
    input.hour, input.minute || 0, 0
  );
  const lunar = solar.getLunar();
  const ec = lunar.getEightChar();

  const year = pillarFrom(ec.getYear());
  const month = pillarFrom(ec.getMonth());
  const day = pillarFrom(ec.getDay());
  const hour = pillarFrom(ec.getTime());

  // 오행 카운트
  const count = { 목: 0, 화: 0, 토: 0, 금: 0, 수: 0 };
  for (const p of [year, month, day, hour]) {
    if (p.stemElement in count) (count as any)[p.stemElement]++;
    if (p.branchElement in count) (count as any)[p.branchElement]++;
  }
  const total = 8;
  const percent = {
    목: Math.round((count.목 / total) * 100),
    화: Math.round((count.화 / total) * 100),
    토: Math.round((count.토 / total) * 100),
    금: Math.round((count.금 / total) * 100),
    수: Math.round((count.수 / total) * 100)
  };

  return {
    year, month, day, hour,
    elementCount: count,
    elementPercent: percent,
    dayStem: day.stem,
    dayElement: day.stemElement,
    attractionCode: ATTRACTION_BY_DAY_STEM[day.stem] || "조용한 끌림"
  };
}

export function pillarsString(saju: SajuResult): string {
  return `${saju.year.ko}년 · ${saju.month.ko}월 · ${saju.day.ko}일 · ${saju.hour.ko}시`;
}
