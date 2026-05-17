/**
 * 랜딩 페이지 — 사장님 정의서 §5 디자인 시스템 + 컨셉 시트 v3 §3 스토리텔링
 * 6개 섹션: Hero → 공감 → 차별점 → 미리보기 → 가격 → CTA
 *
 * 헤드 카피 A/B 라우터: /?v=hook1~5 로 5종 분기. 미지정 시 hook1 기본.
 */

import Link from "next/link";
import { pickHook } from "@/lib/headlines";

export default function Landing({ searchParams }: { searchParams?: { v?: string } }) {
  const hook = pickHook(searchParams?.v);
  return (
    <div className="space-y-12 pt-8">
      {/* Hero */}
      <section className="text-center pt-6">
        <div className="serif text-6xl font-bold text-wine leading-none tracking-tight">팔자고</div>
        <div className="text-[10px] tracking-[0.3em] text-ink-muted mt-1">PAL-JA-GO · 八字考</div>
        <p className="serif text-sm text-wine mt-6 leading-relaxed">{hook.copy}</p>
        <h1 className="serif text-2xl font-bold text-ink mt-3 leading-snug">
          이번엔 진짜<br/>마지막 사랑일까.<br/>
          <span className="text-wine">사주가 답합니다.</span>
        </h1>
        <p className="serif italic text-sm text-ink-soft mt-4 leading-relaxed">
          &ldquo;미시녀 언니의 옆자리,<br/>그 한 줄 위로.&rdquo;
        </p>
        <Link
          href="/input"
          className="inline-block mt-8 wine-grad text-white font-medium px-8 py-4 rounded-full shadow-lg shadow-wine/20"
          data-hook={`hook${hook.idx + 1}`}
        >
          무료로 한 줄 받기 →
        </Link>
        <p className="text-[11px] text-ink-muted mt-4">2분 입력 · 결과지 1장 무료 미리보기</p>
      </section>

      {/* 공감 — 페르소나 직격 */}
      <section className="rounded-2xl bg-white/70 p-6 border border-hanji-deep">
        <h2 className="serif text-lg font-bold text-wine mb-4">이런 분께</h2>
        <ul className="space-y-3 text-sm text-ink leading-relaxed">
          <li className="flex gap-2"><span className="text-wine">·</span>카톡 답장을 8번 다시 쓰고 결국 못 보낸 분</li>
          <li className="flex gap-2"><span className="text-wine">·</span>전 남편 SNS를 매일 보고 계신 분</li>
          <li className="flex gap-2"><span className="text-wine">·</span>"다시 사랑할 수 있을까" 새벽 2시에 묻는 분</li>
        </ul>
      </section>

      {/* 차별점 3가지 */}
      <section>
        <h2 className="serif text-lg font-bold text-wine mb-4 text-center">팔자고의 결</h2>
        <div className="space-y-3">
          {[
            ["언니가 짚어드립니다", "점쟁이도 도사도 아닌 친구 언니의 한 줄. 위로 80% + 직설 20%."],
            ["사주 5축 결과지", "끌리는 이성 패턴 · 현재 인연 · 새 인연 시기 · 자존감 회복 · '이번엔 다를 수 있어요'."],
            ["1년 인연 캘린더 (Premium)", "12개월 흐름과 6월·12월 ★ 결의 인연 신호. 종이 부적 키링 동봉."]
          ].map(([t, d]) => (
            <div key={t} className="rounded-xl bg-hanji-soft p-4 border border-hanji-deep">
              <div className="serif font-bold text-ink">{t}</div>
              <div className="text-xs text-ink-soft mt-1 leading-relaxed">{d}</div>
            </div>
          ))}
        </div>
      </section>

      {/* 미리보기 (블러) */}
      <section>
        <h2 className="serif text-lg font-bold text-wine mb-4 text-center">결과지 미리보기</h2>
        <div className="cert-paper rounded-2xl p-5 relative">
          <div className="text-[10px] tracking-[0.3em] text-gold-deep text-center">★ 팔자고 · 결말 한 줄 ★</div>
          <h3 className="serif text-lg font-bold text-center mt-2 text-ink">끌리는 이성 패턴</h3>
          <p className="text-sm text-ink-soft leading-relaxed mt-3 blur-lock">
            언니는 乙酉(을·유) 일주라, 한눈에 마음을 빼앗기는 타입은 아니에요. 자기 페이스를 지키는 단단한 사람한테
            천천히 끌립니다. 짧고 강한 끌림보다, 두 번째 만남에서 더 편해지는 사람과 결이 맞아요.
          </p>
          <div className="text-center mt-4">
            <Link href="/input" className="text-xs text-wine underline">결과지 1축 무료로 풀어보기</Link>
          </div>
        </div>
      </section>

      {/* 가격 3티어 */}
      <section>
        <h2 className="serif text-lg font-bold text-wine mb-4 text-center">선택지 셋</h2>
        <div className="space-y-2">
          <PricingRow tier="Light" price="4,900" desc="오늘의 이성운 · 결과지 1축" />
          <PricingRow tier="Standard" price="12,900" desc="3개월 인연 흐름 · 결과지 3축 + 카톡 알림" recommended />
          <PricingRow tier="Premium" price="24,900" desc="1년 인연 캘린더 + 5축 완전공개 + 부적 키링 (200개 한정)" />
        </div>
      </section>

      {/* FAQ */}
      <section>
        <h2 className="serif text-lg font-bold text-wine mb-4">자주 묻는 질문</h2>
        <div className="space-y-3 text-sm">
          {[
            ["환불은 되나요?", "결과지 발급 클릭 전까지는 7일 이내 100% 환불 가능합니다. 발급 후에도 만족도 ★★ 이하 평가 시 50% 환불 안내를 받으실 수 있습니다."],
            ["사주를 정말 믿어도 되나요?", "팔자고는 \"오락·자기성찰·정서지지\"를 위한 서비스입니다. 결혼·이혼 같은 큰 결정의 근거가 아니라, 곁에 있어주는 한 줄로 활용해 주세요."],
            ["남성도 결제 가능한가요?", "현재는 미시녀(여성 페르소나) 전용으로 톤이 최적화되어 있습니다. 향후 결·HOME(부동산), 결·DAY(일반) 자회 브랜드에서 확대 예정."]
          ].map(([q, a]) => (
            <details key={q} className="rounded-xl bg-white/70 p-4 border border-hanji-deep">
              <summary className="serif font-bold cursor-pointer">{q}</summary>
              <p className="text-xs text-ink-soft mt-2 leading-relaxed">{a}</p>
            </details>
          ))}
        </div>
      </section>

      {/* Final CTA */}
      <section className="text-center pt-8">
        <Link
          href="/input"
          className="inline-block wine-grad text-white font-medium px-10 py-5 rounded-full shadow-xl shadow-wine/30"
        >
          지금 한 줄 받으러 가기 →
        </Link>
      </section>
    </div>
  );
}

function PricingRow({ tier, price, desc, recommended }: { tier: string; price: string; desc: string; recommended?: boolean }) {
  return (
    <div className={`rounded-xl p-4 border ${recommended ? "border-gold bg-hanji-soft" : "border-hanji-deep bg-white/70"}`}>
      <div className="flex justify-between items-baseline">
        <div className="serif font-bold text-ink">
          {tier}
          {recommended && <span className="ml-2 text-[10px] bg-gold text-white px-2 py-0.5 rounded-full">추천</span>}
        </div>
        <div className="serif font-bold text-wine">{price}<span className="text-xs ml-1">원</span></div>
      </div>
      <div className="text-xs text-ink-soft mt-1 leading-relaxed">{desc}</div>
    </div>
  );
}
