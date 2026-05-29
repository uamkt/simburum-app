/**
 * 랜딩 페이지 v4 (2026-05-23) — 정해 원장(紫雲) 단일 IP 톤 정렬.
 *
 * 변경:
 *   - "언니가 짚어드립니다" → "정해 원장이 짚어드립니다"
 *   - "미시녀 언니의 옆자리, 그 한 줄 위로" → "결의 방향, 한 줄로 짚어드립니다"
 *   - 친근 반말체 → 학자적 절제 경어체
 *   - 4채널 통합(당근·웹·전화상담·A4 PDF) 차별점 신설
 *   - FAQ 3번 (남성 결제) v4 톤 정렬
 *
 * 헤드 카피 A/B 라우터: /?v=hook1~25 분기. 미지정 시 hook1 기본.
 */

import Link from "next/link";
import { pickHook } from "@/lib/headlines";

export default function Landing({ searchParams }: { searchParams?: { v?: string } }) {
  const hook = pickHook(searchParams?.v);
  return (
    <div className="space-y-12 pt-8">
      {/* Hero — ★ v3.0 心부름연구소 (2026-05-27) */}
      <section className="text-center pt-6">
        <div className="serif text-6xl font-bold leading-none tracking-tight">
          <span style={{ color: "#C0392B" }}>心</span><span className="text-wine">부름연구소</span>
        </div>
        <div className="text-[10px] tracking-[0.3em] text-ink-muted mt-1">SIM-BU-RUM · 마음을 부르는 연구</div>
        <p className="serif text-sm text-wine mt-6 leading-relaxed">{hook.copy}</p>

        {/* v3.0 시그너처 — 心 3대 분석 (心性·心情·良心). 매칭율 94% paljago-app 재활용. */}
        <h1 className="serif text-2xl font-bold text-ink mt-3 leading-snug">
          &ldquo;<span style={{ color: "#C0392B" }}>心</span>(마음)이 부르는 것을<br/>
          <span className="text-wine">짚어드립니다.&rdquo;</span>
        </h1>
        <p className="serif text-sm text-ink-soft mt-3 leading-relaxed tracking-wide">
          心性 · 心情 · 良心 — 세 갈래의 만남에서
        </p>
        <p className="text-[11px] text-ink-muted mt-2 leading-relaxed">
          동국대 불교학과 출신 · 환속 후 명리 17년 · 정해(井海) 원장
        </p>
        {/* J-5 AI 표기 — 정해 직접 풀이 + AI 도구 보조 투명성 */}
        <p className="text-[11px] text-ink-muted mt-2 leading-relaxed">
          자평진전 분석 모델을 AI 도구로 정리하고 정해 원장이 직접 心을 검수합니다.
        </p>

        <Link
          href="/input"
          className="inline-block mt-8 wine-grad text-white font-medium px-8 py-4 rounded-full shadow-lg shadow-wine/20"
          data-hook={`hook${hook.idx + 1}`}
        >
          정해 원장이 心을 짚어드립니다 →
        </Link>
        <p className="text-[11px] text-ink-muted mt-4">2분 입력 · 心 한 줄 무료 미리보기</p>

        {/* 心 3대 분석 캡슐 */}
        <div className="mt-6 flex justify-center gap-2 text-[11px] flex-wrap">
          <span className="px-3 py-1 rounded-full bg-hanji-soft border border-gold/40 text-ink-soft">心性 분석</span>
          <span className="px-3 py-1 rounded-full bg-hanji-soft border border-gold/40 text-ink-soft">心情 분석</span>
          <span className="px-3 py-1 rounded-full bg-hanji-soft border border-gold/40 text-ink-soft">良心 분석</span>
        </div>

        {/* 보장 문구 */}
        <p className="text-[11px] text-wine mt-4 font-medium">
          만족도 3.5점 미만 자동 환불 — 정해 원장 약속
        </p>
      </section>

      {/* 4중 약속 박스 — 정해 원장 톤 */}
      <section className="rounded-2xl bg-hanji-soft/70 p-5 border border-wine/30">
        <h3 className="serif text-sm font-bold text-wine text-center mb-3 tracking-wide">정해 원장 4중 약속</h3>
        <ul className="space-y-1.5 text-xs text-ink-soft leading-relaxed">
          <li className="flex gap-2"><span className="serif text-wine font-bold w-4">玄</span><span>신점·굿·부적이 아닙니다 — 자평진전 정통 명리학 17년</span></li>
          <li className="flex gap-2"><span className="serif font-bold w-4" style={{ color: "#C0392B" }}>心</span><span>AI 도구 보조 분석 — 정해 원장이 직접 心을 검수합니다</span></li>
          <li className="flex gap-2"><span className="serif text-wine font-bold w-4">眞</span><span>후기 진정성 — 가짜 후기 0건, 인증 구매자만 게시</span></li>
          <li className="flex gap-2"><span className="serif text-wine font-bold w-4">還</span><span>환불 24시간 약속 — 만족도 3.5점 미만 자동 환불</span></li>
        </ul>
      </section>

      {/* 공감 — 페르소나 직격 */}
      <section className="rounded-2xl bg-white/70 p-6 border border-hanji-deep">
        <h2 className="serif text-lg font-bold text-wine mb-4">이런 분께 권합니다</h2>
        <ul className="space-y-3 text-sm text-ink leading-relaxed">
          <li className="flex gap-2"><span className="text-wine">·</span>카톡 답장을 여덟 번 다시 쓰고 결국 보내지 못한 분</li>
          <li className="flex gap-2"><span className="text-wine">·</span>전 배우자의 SNS를 매일 확인하시는 분</li>
          <li className="flex gap-2"><span className="text-wine">·</span>&ldquo;다시 사랑할 수 있을까&rdquo; 새벽 두 시에 자문하시는 분</li>
        </ul>
      </section>

      {/* 정해 원장 소개 — 心부름연구소 핵심 권위 섹션 (v3.0) */}
      <section className="rounded-2xl cert-paper p-6 relative">
        <div className="absolute right-4 top-4 w-12 h-12 border-2 border-wine rounded-full flex items-center justify-center serif font-bold text-wine rotate-6 bg-hanji-soft/80 text-base">
          井海
        </div>
        <h2 className="serif text-lg font-bold text-wine mb-3">정해 원장 (井海)</h2>
        <div className="text-xs text-ink-soft leading-relaxed space-y-2">
          <p>동국대학교 불교학과 학사 졸업. 조계종 출가 약 십여 년 후 환속(還俗) 명리 17년.</p>
          <p>心부름연구소 원장. 자평진전·적천수·궁통보감 + 心 3대 분석(心性·心情·良心) 통합 연구.</p>
          <p>호 정해(井海) — 우물(井)의 깊이로 한 사람의 마음을, 바다(海)의 넓이로 그 마음의 우주를 짚는다는 뜻.</p>
          <p className="serif text-wine pt-2 tracking-wide">&ldquo;<span style={{ color: "#C0392B" }}>心</span>(마음)이 부르는 것을 짚어드립니다.&rdquo;</p>
        </div>
      </section>

      {/* 心 3대 분석 소개 — 心性·心情·良心 */}
      <section>
        <h2 className="serif text-lg font-bold text-wine mb-4 text-center">心부름연구소가 짚는 세 갈래</h2>
        <div className="space-y-3">
          {[
            ["心性 — 타고난 성품과 기질", "성격·재능·관계 스타일을 사주 일주(日柱)에서 짚어드립니다. 내가 왜 이런 사람인지 정해 원장이 깊이 풀어드립니다."],
            ["心情 — 감정·인연·관계 흐름", "사주 합·충에서 마음의 흐름과 인연의 시기를 짚어드립니다. 지금 마음이 왜 무거운지, 언제 풀리는지."],
            ["良心 — 도덕·결단·직업의 방향", "사주 격국에서 중요한 결단의 방향을 짚어드립니다. 이직·결혼·사업 같은 큰 선택 앞에서."],
            ["A4 印 결과지 + 30분 전화상담 (종합)", "정해 원장의 印(인장)이 찍힌 A4 결과지 + 30분 직접 통화 심층 해설 (종합 心분석)."]
          ].map(([t, d]) => (
            <div key={t} className="rounded-xl bg-hanji-soft p-4 border border-hanji-deep">
              <div className="serif font-bold text-ink">{t}</div>
              <div className="text-xs text-ink-soft mt-1 leading-relaxed">{d}</div>
            </div>
          ))}
        </div>
      </section>

      {/* 미리보기 (블러) — 정해 원장 톤 */}
      <section>
        <h2 className="serif text-lg font-bold text-wine mb-4 text-center">결과지 미리보기</h2>
        <div className="cert-paper rounded-2xl p-5 relative">
          <div className="text-[10px] tracking-[0.3em] text-gold-deep text-center">★ 心부름연구소 · 心 3대 분석 · 정해 원장 ★</div>
          <h3 className="serif text-lg font-bold text-center mt-2 text-ink">끌리는 이성 패턴</h3>
          <p className="text-sm text-ink-soft leading-relaxed mt-3 blur-lock">
            선생님은 乙酉(을·유) 일주에 태어나셨습니다. 자평진전(子平眞詮)에서 말하길, 을목 일간은 한눈에 마음을
            빼앗기는 성정이 아닙니다. 자기 페이스를 지키는 단단한 사람에게 천천히 끌리시는 흐름이 보입니다.
            짧고 강한 끌림보다, 두 번째 만남에서 더 편해지는 사람과 잘 맞으십니다.
          </p>
          <div className="text-center mt-4">
            <Link href="/input" className="text-xs text-wine underline">결과지 1축 무료로 받기</Link>
          </div>
        </div>
      </section>

      {/* 가격 3티어 — v4 출력·상담 통합 */}
      <section>
        <h2 className="serif text-lg font-bold text-wine mb-4 text-center">선택지 셋</h2>
        <div className="space-y-2">
          <PricingRow tier="Light" price="4,900" desc="1축 결과지 + A4 PDF 다운로드(자가인쇄)" />
          <PricingRow tier="Standard" price="12,900" desc="3축 결과지 + A4 PDF + 인쇄봉투 배송(별도) + 카톡 알림 90일" recommended />
          <PricingRow tier="Premium" price="24,900" desc="5축 + 1년 캘린더 + 30분 전화상담 + 정해 원장 인장 키링(200개 한정)" />
        </div>
      </section>

      {/* FAQ */}
      <section>
        <h2 className="serif text-lg font-bold text-wine mb-4">자주 묻는 질문</h2>
        <div className="space-y-3 text-sm">
          {[
            ["환불은 가능한가요?", "결과지 발급 클릭 전까지는 7일 이내 100% 환불이 가능합니다. 발급 후에도 만족도 ★★ 이하 평가 시 50% 환불 안내를 받으실 수 있습니다."],
            ["사주를 믿어도 되는지요?", "心부름연구소는 오락·자기성찰·정서지지를 위한 콘텐츠 서비스입니다. 결혼·이혼 같은 큰 결정의 근거가 아니라, 방향을 짚어주는 한 줄로 참고해 주시지요."],
            ["정해 원장은 어떤 분이신지요?", "동국대학교 불교학과 학사 졸업, 조계종 출가 약 십여 년 후 환속하셨습니다. 현재 철학관 원장 겸 명리상담 전문이며, 자평진전·적천수·궁통보감을 중심으로 사주명리를 보십니다."],
            ["당근에서 6,000원에 보는데 왜 더 비싼가요?", "당근 평균은 텍스트 3질문 회신 또는 짧은 통화입니다. 心부름연구소 Standard는 (1) AI + 정해 원장 톤의 3축 결과지(약 2,500자), (2) A4 PDF 인쇄 결과지 봉투 배송, (3) 90일 카톡 알림이 포함됩니다."]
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
          지금 방향 받기 →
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
