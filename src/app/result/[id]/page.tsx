/**
 * 결과지 페이지 — 사장님 미시녀 결과지 샘플 v1.0의 5축 톤 그대로
 */

import Image from "next/image";
import { notFound } from "next/navigation";
import { getOrder } from "@/lib/db";
import { CHARACTERS } from "@/lib/persona";
import { characterImagePath } from "@/lib/character-assets";
import SatisfactionForm from "@/components/result/SatisfactionForm";
import UpgradeCard from "@/components/UpgradeCard";

export const dynamic = "force-dynamic";

export default async function ResultPage({ params }: { params: { id: string } }) {
  const order = await getOrder(params.id);
  if (!order || order.status !== "ISSUED" || !order.interpretation) return notFound();

  const i = order.interpretation;
  const char = CHARACTERS[order.characterId];
  const calMonths = i.calendar12 || [];
  const cal6 = i.calendar6 || [];
  const star = (s: string) => s.startsWith("6월") || s.startsWith("12월");

  return (
    <article className="pt-6 pb-12 space-y-8">
      {/* 헤더 + 발급 정보 */}
      <header className="cert-paper rounded-2xl px-6 py-7 relative">
        {/* 정해 원장 인장(印章) — 자색 테두리 + "井海" 한자 */}
        <div className="absolute right-4 top-4 w-12 h-12 border-2 rounded-full flex items-center justify-center serif font-bold rotate-6 bg-hanji-soft/80 text-[15px]"
             style={{ borderColor: char.color.primary, color: char.color.primary }}>
          井海
        </div>
        <div className="text-[10px] tracking-[0.3em] text-gold-deep text-center">★ 心부름연구소 · 心 3대 분석 · 정해 원장 ★</div>
        <h1 className="serif text-2xl font-bold text-ink text-center mt-2 leading-snug">{i.headline}</h1>
        <div className="text-[10px] text-ink-muted text-center mt-2 leading-relaxed">
          발급: 정해 원장(井海) · 동국대 불교학과 · 환속 후 명리상담
        </div>

        {/* 사주 8자 */}
        <div className="grid grid-cols-4 gap-2 mt-6 text-center">
          {[order.saju.year, order.saju.month, order.saju.day, order.saju.hour].map((p, idx) => (
            <div key={idx} className={`rounded-lg p-2 ${idx === 2 ? "bg-wine text-white" : "bg-white/70"}`}>
              <div className="text-[9px] opacity-70">{["年柱","月柱","日柱(나)","時柱"][idx]}</div>
              <div className="serif text-xl font-bold">{p.hanja}</div>
              <div className="text-[9px] mt-1">{p.ko}</div>
            </div>
          ))}
        </div>

        {/* 오행 분포 */}
        <div className="mt-4 flex justify-around text-[10px] text-ink-soft">
          {(["목","화","토","금","수"] as const).map(k => (
            <div key={k} className="text-center">
              <div className="serif text-sm font-bold text-wine">{order.saju.elementPercent[k]}%</div>
              <div>{k}</div>
            </div>
          ))}
        </div>

        <div className="text-[10px] text-ink-muted text-center mt-4 border-t border-dashed border-hanji-deep pt-2">
          No. {order.orderId} · 발행 {new Date(order.issuedAt!).toLocaleDateString("ko-KR")}
        </div>
        {/* J-5 AI 표기 (2026-05-27) */}
        <p className="text-[10px] text-ink-muted text-center mt-2 leading-relaxed">
          본 결과지는 정해 원장의 자평진전 분석 모델을 AI 도구로 정리한 것이며, 최종 풀이는 정해 원장이 직접 검수합니다.
        </p>
      </header>

      {/* 캐릭터 매칭 */}
      <section className="rounded-2xl bg-white/80 p-5 border border-hanji-deep flex gap-4 items-center">
        <div className="w-20 h-20 rounded-full overflow-hidden flex-shrink-0 border-2"
             style={{borderColor: char.color.primary}}>
          <Image
            src={characterImagePath(char.id)}
            alt={`${char.name} (${char.romaji}) 캐릭터`}
            width={160}
            height={160}
            className="w-full h-full object-cover"
            priority
          />
        </div>
        <div className="flex-1">
          <div className="serif font-bold text-ink">{char.name} {char.title} · {char.hanja}</div>
          <div className="text-[10px] text-ink-muted">{char.background} · {char.ageRange}</div>
          {/* ★ 2026-05-26 italic 제거 — 자운 인장 톤(정적·차분) 적합 + tracking-wide 운치. */}
          <p className="serif text-sm mt-2 leading-relaxed tracking-wide" style={{ color: char.color.primary }}>&ldquo;{char.signature}&rdquo;</p>
        </div>
      </section>

      {/* 축들 */}
      {Object.entries(i.axes || {}).map(([key, ax]: any) => (
        <section key={key} className="rounded-2xl bg-white/80 p-5 border border-hanji-deep">
          <h2 className="serif text-lg font-bold text-wine mb-3">{ax.title}</h2>
          {ax.lines && (
            <div className="space-y-2 text-sm text-ink leading-relaxed">
              {ax.lines.map((ln: string, idx: number) => <p key={idx}>{ln}</p>)}
            </div>
          )}
          {ax.days7 && (
            <div>
              <div className="text-xs font-bold text-wine mb-2">7일 액션</div>
              <ol className="space-y-1 text-sm">
                {ax.days7.map((d: string, idx: number) => (
                  <li key={idx} className="flex gap-2"><span className="text-wine font-bold">{idx+1}.</span> {d}</li>
                ))}
              </ol>
              {ax.days30 && order.tier === "Premium" && (
                <details className="mt-4">
                  <summary className="text-xs font-bold text-wine cursor-pointer">30일 액션 보기 (Premium)</summary>
                  <ol className="grid grid-cols-2 gap-2 mt-3 text-xs">
                    {ax.days30.map((d: string, idx: number) => (
                      <li key={idx} className="rounded-lg bg-hanji-soft p-2"><b>Day {idx+1}.</b> {d}</li>
                    ))}
                  </ol>
                </details>
              )}
            </div>
          )}
          {ax.text && <p className="text-sm text-ink leading-relaxed">{ax.text}</p>}
        </section>
      ))}

      {/* 자살예방 안내 (selfHarmSignal 또는 항상 푸터에) */}
      <section className="rounded-2xl bg-wine/10 border border-wine/30 p-4 text-xs leading-relaxed">
        <span className="serif font-bold text-wine">잠시만요.</span> 마음이 많이 힘드실 때는 사주는 잠시 접어두시고,
        24시간 무료인 <b>1393 자살예방상담전화</b>에 한 번만 전화해 주세요. 전문 상담사가 옆에서 함께 들어드립니다.
      </section>

      {/* 12개월 캘린더 (Premium) */}
      {calMonths.length > 0 && (
        <section className="rounded-2xl bg-white/80 p-5 border border-hanji-deep">
          <h2 className="serif text-lg font-bold text-wine mb-3">1년 인연 캘린더</h2>
          <div className="grid grid-cols-2 gap-2">
            {calMonths.map((m, idx) => (
              <div key={idx} className={`rounded-lg p-2 text-xs ${star(m.month) ? "bg-wine/10 border border-wine/30" : "bg-hanji-soft"}`}>
                <div className="font-bold text-wine">{m.month}{star(m.month) && " ★"}</div>
                <div className="text-ink mt-0.5">{m.keyword}</div>
                <div className="text-ink-soft text-[10px] mt-1 leading-snug">{m.comment}</div>
              </div>
            ))}
          </div>
        </section>
      )}

      {/* J-9 6개월 사주 흐름 미니 캘린더 (Standard 전용, 2026-05-27) */}
      {cal6.length > 0 && (
        <section className="rounded-2xl bg-white/80 p-5 border border-hanji-deep">
          <h2 className="serif text-lg font-bold text-wine mb-1">향후 6개월 사주 흐름</h2>
          <p className="text-[11px] text-ink-muted mb-3 leading-relaxed">재물·인연·이동 핵심 흐름 (Standard)</p>
          <div className="grid grid-cols-2 gap-2">
            {cal6.map((m, idx) => (
              <div key={idx} className={`rounded-lg p-2 text-xs ${star(m.month) ? "bg-wine/10 border border-wine/30" : "bg-hanji-soft"}`}>
                <div className="font-bold text-wine">{m.month}{star(m.month) && " ★"}</div>
                <div className="text-ink-soft text-[10px] mt-1 leading-snug">{m.flow}</div>
              </div>
            ))}
          </div>
        </section>
      )}

      {/* J-12 업그레이드 카드 (Light·Standard만, 2026-05-27) */}
      <UpgradeCard currentTier={order.tier} />

      {/* A4 PDF 다운로드 + 인쇄 보기 (v4 §5) */}
      <section className="rounded-2xl bg-hanji-soft p-4 border border-hanji-deep">
        <div className="text-xs font-bold text-wine mb-2">정해 원장 인장 결과지 (A4)</div>
        <div className="flex flex-col gap-2">
          <a
            href={`/api/result/${order.orderId}/pdf`}
            className="block text-center text-sm wine-grad text-white font-medium py-3 rounded-xl"
            data-test="download-pdf"
          >
            정해 원장 인장 결과지 (A4 PDF) 받기 →
          </a>
          <a
            href={`/result/${order.orderId}/print`}
            target="_blank"
            rel="noopener"
            className="block text-center text-xs text-wine border border-wine rounded-xl py-2"
          >
            직접 인쇄 / 모바일 캡쳐
          </a>
        </div>
      </section>

      {/* 만족도 평가 — A/S 자동 환불 트리거 */}
      <section className="text-center">
        <div className="text-xs text-ink-muted mb-2">결과지 만족도를 알려주세요</div>
        <SatisfactionForm orderId={order.orderId} />
      </section>

      {/* 법무 안내 */}
      <section className="text-[10px] text-ink-muted leading-relaxed border-t border-hanji-deep pt-4">
        ※ 본 콘텐츠는 오락·자기성찰·정서지지 목적이며, 의학·법률·결혼/이혼 결정의 근거로 사용되지 않습니다.
        이혼·결혼·임신에 대한 단정적 진단을 하지 않으며, 사주 결과는 참고용입니다.
        외도·바람 같은 단정 단어는 '마음의 변화/관심의 이동'으로 표현하며, 외모·체형·나이 비하는 일절 사용하지 않습니다.
      </section>
    </article>
  );
}

