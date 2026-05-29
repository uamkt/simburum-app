/**
 * J-12 무료 미리보기 → 유료 전환 투명성 카드 (2026-05-27)
 *
 * Light 결과지 하단에 표시. Standard·Premium 가격·환불 정책을 한 화면에 투명 노출.
 * 자운 색상(자색 + 한지 금) 톤. 호객 단어 0건.
 */

import Link from "next/link";
import type { Tier } from "@/lib/persona";

interface UpgradeCardProps {
  currentTier: Tier;
}

export default function UpgradeCard({ currentTier }: UpgradeCardProps) {
  if (currentTier === "Premium") return null;

  const showStandard = currentTier === "Light";
  const showPremium = currentTier === "Light" || currentTier === "Standard";

  return (
    <section className="rounded-2xl cert-paper p-5 border border-wine/40">
      <div className="serif text-sm font-bold text-wine text-center mb-1 tracking-wide">
        더 넓은 시야로 짚어 보시려면
      </div>
      <p className="text-[11px] text-ink-muted text-center mb-4 leading-relaxed">
        정해 원장 정통 명리 풀이를 단계별로 받아보실 수 있습니다.
      </p>

      <div className="space-y-2">
        {showStandard && (
          <Link href="/input?tier=Standard" className="block rounded-xl bg-hanji-soft border border-gold p-3">
            <div className="flex justify-between items-baseline">
              <div className="serif font-bold text-ink text-sm">
                Standard
                <span className="ml-2 text-[10px] bg-gold text-white px-2 py-0.5 rounded-full">추천</span>
              </div>
              <div className="serif font-bold text-wine text-sm">12,900<span className="text-[10px] ml-1">원</span></div>
            </div>
            <div className="text-[11px] text-ink-soft mt-1 leading-relaxed">
              3축 결과지 + 6개월 사주 흐름 미니 캘린더 + A4 PDF + 카톡 알림 90일
            </div>
          </Link>
        )}

        {showPremium && (
          <Link href="/input?tier=Premium" className="block rounded-xl bg-white/80 border border-wine/30 p-3">
            <div className="flex justify-between items-baseline">
              <div className="serif font-bold text-ink text-sm">Premium</div>
              <div className="serif font-bold text-wine text-sm">24,900<span className="text-[10px] ml-1">원</span></div>
            </div>
            <div className="text-[11px] text-ink-soft mt-1 leading-relaxed">
              5축 결과지 + 12개월 인연 캘린더 + 30분 전화상담 + 정해 원장 인장 키링(200개 한정)
            </div>
          </Link>
        )}
      </div>

      <div className="mt-4 pt-3 border-t border-dashed border-hanji-deep">
        <ul className="space-y-1 text-[10px] text-ink-soft leading-relaxed">
          <li className="flex gap-1.5"><span className="text-wine">·</span>환불 24시간 약속 — 발급 클릭 전 7일 이내 100% 환불</li>
          <li className="flex gap-1.5"><span className="text-wine">·</span>만족도 3.5점 미만 자동 환불 — 정해 원장 직접 약속</li>
          <li className="flex gap-1.5"><span className="text-wine">·</span>가짜 후기 0건 — 인증 구매자 후기만 게시</li>
        </ul>
      </div>
    </section>
  );
}
