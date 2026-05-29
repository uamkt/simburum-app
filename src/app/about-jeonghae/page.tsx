/**
 * 정해(井海) 원장 소개 페이지 — 心부름연구소 학자 백스토리
 *
 * v3.0 (2026-05-27): paljago-app → 心부름연구소 전환.
 *   자운(紫雲) 호 폐기 → 정해(井海) 호 + 心 3대 분석 IP.
 *   매칭율 94% 검증 후 신규 페이지 생성.
 */

import Link from "next/link";
import Image from "next/image";
import { characterImagePath } from "@/lib/character-assets";

export const metadata = {
  title: "정해(井海) 원장 — 心부름연구소",
  description: "동국대 불교학과 출신 · 환속 후 명리 17년 · 정해(井海) 원장. 우물(井)의 깊이로 한 사람의 마음을, 바다(海)의 넓이로 그 마음의 우주를 짚는다."
};

export default function AboutJeonghaePage() {
  return (
    <article className="pt-6 pb-12 space-y-10">
      {/* Hero — 정해 원장 인장 + 호 풀이 */}
      <section className="text-center">
        <div className="text-[10px] tracking-[0.3em] text-gold-deep mb-2">心부름연구소 · 명리상담 원장</div>
        <h1 className="serif text-4xl font-bold text-wine">정해 원장</h1>
        <div className="serif text-2xl font-bold mt-2" style={{ color: "#C0392B" }}>井海</div>
        <p className="serif text-sm text-ink-soft mt-4 leading-relaxed tracking-wide">
          우물(井)의 깊이로 한 사람의 마음을,<br/>
          바다(海)의 넓이로 그 마음의 우주를 짚는다.
        </p>
      </section>

      {/* 정해 원장 hero PNG (자운 9종 재활용, fill 모드 fix) */}
      <section className="rounded-2xl bg-hanji-soft p-4 border border-hanji-deep flex justify-center">
        <div className="relative w-56 aspect-[3/4] rounded-2xl overflow-hidden border-2 border-wine/40">
          <Image
            src={characterImagePath("jeonghae")}
            alt="정해 원장 (井海)"
            fill
            sizes="224px"
            className="object-cover"
            priority
          />
        </div>
      </section>

      {/* 백스토리 */}
      <section className="rounded-2xl cert-paper p-6 space-y-3 text-sm text-ink leading-relaxed">
        <h2 className="serif text-lg font-bold text-wine mb-2">정해(井海) 원장 소개</h2>
        <p>
          <b>동국대학교 불교학과</b> 학사 졸업 후 <b>대한불교 조계종</b>에 출가하여 약 10여 년간 승려로 수행하셨습니다.
          환속(還俗) 이후 <b>명리학(命理學) 17년</b> 연구에 매진하며 자평진전(子平眞詮)·적천수(滴天髓)·궁통보감(窮通寶鑑)
          3대 고전을 중심으로 정통 사주명리를 풀어 오셨습니다.
        </p>
        <p>
          현재 <b>心부름연구소 원장</b>으로서 사주명리에 심리학적 통찰을 결합한 <b>心 3대 분석</b> 프레임을 정립하셨습니다.
          단순한 운세 풀이가 아니라, 한 사람의 心(마음)이 부르는 것 — 心性·心情·良心을 차분히 짚어 드리는 것이
          정해 원장의 방식입니다.
        </p>
        <p className="serif text-wine pt-2 tracking-wide">
          &ldquo;<span style={{ color: "#C0392B" }}>心</span>(마음)이 부르는 것을 짚어드립니다.&rdquo;
        </p>
      </section>

      {/* 心 3대 분석 프레임 깊이 소개 */}
      <section>
        <h2 className="serif text-lg font-bold text-wine mb-4 text-center">心 3대 분석 프레임</h2>
        <div className="space-y-3">
          <div className="rounded-xl bg-hanji-soft p-5 border border-hanji-deep">
            <div className="serif font-bold text-ink mb-1">
              <span style={{ color: "#C0392B" }}>心性</span> — 성품·기질 (Character)
            </div>
            <div className="text-xs text-ink-soft leading-relaxed">
              사주 일주(日柱)와 오행 분포에서 타고난 성품·재능·관계 스타일을 짚어 드립니다.
              내가 왜 이런 사람인지, 어떤 사람에게 끌리는지 — 정해 원장이 자평진전 격국론으로 깊이 풀어 드립니다.
            </div>
          </div>
          <div className="rounded-xl bg-hanji-soft p-5 border border-hanji-deep">
            <div className="serif font-bold text-ink mb-1">
              <span style={{ color: "#C0392B" }}>心情</span> — 감정·인연·관계 흐름 (Emotion)
            </div>
            <div className="text-xs text-ink-soft leading-relaxed">
              사주 합(合)·충(沖)·형(刑)·해(害)에서 마음의 흐름과 인연의 시기를 짚어 드립니다.
              지금 마음이 왜 무거운지, 언제 풀리는지, 어떤 사람과 만나는 흐름인지 — 적천수 통변으로 차분히 안내합니다.
            </div>
          </div>
          <div className="rounded-xl bg-hanji-soft p-5 border border-hanji-deep">
            <div className="serif font-bold text-ink mb-1">
              <span style={{ color: "#C0392B" }}>良心</span> — 도덕·결단·방향 (Conscience)
            </div>
            <div className="text-xs text-ink-soft leading-relaxed">
              사주 격국·용신에서 중요한 결단의 방향을 짚어 드립니다.
              이직·결혼·사업·진로 같은 큰 선택 앞에서 단정 진단이 아닌 <b>방향</b>을 — 궁통보감 절기 흐름으로
              현실적으로 풀어 드립니다.
            </div>
          </div>
        </div>
      </section>

      {/* 4중 약속 */}
      <section className="rounded-2xl bg-hanji-soft/70 p-5 border border-wine/30">
        <h3 className="serif text-sm font-bold text-wine text-center mb-3 tracking-wide">정해 원장 4중 약속</h3>
        <ul className="space-y-1.5 text-xs text-ink-soft leading-relaxed">
          <li className="flex gap-2"><span className="serif text-wine font-bold w-4">玄</span><span>신점·굿·부적이 아닙니다 — 자평진전 정통 명리학 17년</span></li>
          <li className="flex gap-2"><span className="serif font-bold w-4" style={{ color: "#C0392B" }}>心</span><span>AI 도구 보조 분석 — 정해 원장이 직접 心을 검수합니다</span></li>
          <li className="flex gap-2"><span className="serif text-wine font-bold w-4">眞</span><span>후기 진정성 — 가짜 후기 0건, 인증 구매자만 게시</span></li>
          <li className="flex gap-2"><span className="serif text-wine font-bold w-4">還</span><span>환불 24시간 약속 — 만족도 3.5점 미만 자동 환불</span></li>
        </ul>
      </section>

      {/* CTA */}
      <section className="text-center">
        <Link
          href="/input"
          className="inline-block wine-grad text-white font-medium px-8 py-4 rounded-full shadow-lg shadow-wine/20"
        >
          정해 원장이 <span style={{ color: "#FFD9D0" }}>心</span>을 짚어드립니다 →
        </Link>
        <p className="text-[11px] text-ink-muted mt-3">2분 입력 · 心 한 줄 무료 미리보기</p>
      </section>
    </article>
  );
}
