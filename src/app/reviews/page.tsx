/**
 * J-10 후기 게시 페이지 (2026-05-27)
 *
 * /reviews — 인증 구매자 후기 목록 (4점 이상 자동 게시, 닉네임 + 발급일 + 점수)
 * 가짜 후기 0건 약속 + 인증 구매자만 게시 정책 노출.
 */

import { listPublishedReviews } from "@/lib/db";

export const dynamic = "force-dynamic";
export const metadata = {
  title: "心부름연구소 후기 — 정해 원장 인증 구매자만",
  description: "정해 원장 결과지를 직접 받아보신 분들의 후기. 가짜 후기 0건 약속."
};

function Stars({ score }: { score: number }) {
  return (
    <span aria-label={`${score}점`} className="text-gold tracking-wide">
      {"★".repeat(score)}
      <span className="text-ink-muted/40">{"★".repeat(5 - score)}</span>
    </span>
  );
}

export default async function ReviewsPage() {
  const reviews = await listPublishedReviews(50);

  return (
    <div className="pt-8 pb-12 space-y-8">
      <header className="text-center">
        <div className="text-[10px] tracking-[0.3em] text-gold-deep">PAL-JA-GO · 八字考</div>
        <h1 className="serif text-2xl font-bold text-wine mt-2">정해 원장 결과지 후기</h1>
        <p className="serif text-sm text-ink-soft mt-3 leading-relaxed">
          인증 구매자만 후기를 작성하실 수 있습니다.<br/>
          가짜 후기 0건 약속 — 정해 원장 직접 검수.
        </p>
      </header>

      <section className="rounded-2xl bg-hanji-soft/70 p-5 border border-wine/30 text-xs leading-relaxed text-ink-soft">
        <div className="serif text-wine font-bold text-center mb-2 tracking-wide">후기 진정성 약속</div>
        <ul className="space-y-1">
          <li className="flex gap-2"><span className="text-wine">·</span>발급 완료된 주문에 한해 작성 가능합니다.</li>
          <li className="flex gap-2"><span className="text-wine">·</span>4점 이상 후기는 자동 게시, 3점 이하는 정해 원장 확인 후 게시합니다.</li>
          <li className="flex gap-2"><span className="text-wine">·</span>구매자 본인 닉네임 외 이름·전화·이메일은 게시되지 않습니다.</li>
        </ul>
      </section>

      {reviews.length === 0 ? (
        <section className="rounded-2xl bg-white/70 p-8 border border-hanji-deep text-center text-sm text-ink-soft leading-relaxed">
          아직 게시된 후기가 없습니다.<br/>
          첫 후기를 기다리고 있습니다.
        </section>
      ) : (
        <section className="space-y-3">
          {reviews.map(r => (
            <article key={`${r.createdAt}-${r.nickname}`} className="rounded-2xl bg-white/80 p-4 border border-hanji-deep">
              <div className="flex justify-between items-baseline">
                <div className="serif font-bold text-ink text-sm">{r.nickname}</div>
                <Stars score={r.score} />
              </div>
              <div className="text-[10px] text-ink-muted mt-1">
                {r.tier} · 인증 구매자 · 발급 {new Date(r.issuedAt).toLocaleDateString("ko-KR")}
              </div>
              <p className="text-sm text-ink-soft leading-relaxed mt-3 whitespace-pre-line">{r.body}</p>
            </article>
          ))}
        </section>
      )}
    </div>
  );
}
