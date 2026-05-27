/**
 * 결과지 인쇄 최적화 페이지 — 브라우저 ⌘P → PDF 저장 대체 경로
 * (정식 PDF는 /api/result/[id]/pdf 에서 다운로드)
 *
 * v4 발주서 §5.3 — 1번 방식(인쇄 HTML).
 */

import { notFound } from "next/navigation";
import { getOrder } from "@/lib/db";
import "./print.css";

export const dynamic = "force-dynamic";
export const metadata = { title: "팔자고 결과지 인쇄 — 자운 원장 (紫雲)" };

export default async function PrintPage({ params }: { params: { id: string } }) {
  const order = await getOrder(params.id);
  if (!order || order.status !== "ISSUED" || !order.interpretation) return notFound();
  const i = order.interpretation;
  const calendar = i.calendar12 || [];
  const ax: any = i.axes || {};
  const issuedDate = new Date(order.issuedAt!).toLocaleDateString("ko-KR");
  const star = (s: string) => s.startsWith("6월") || s.startsWith("12월");

  return (
    <div className="print-root">
      {/* 표지 */}
      <section className="print-cover print-page">
        <div className="cover-brand">八字考 · PAL-JA-GO</div>
        <h1 className="cover-title">팔자고 명리상담 결과지</h1>
        <p className="cover-sub">&ldquo;환속한 승려의 시선으로 사주를 봅니다.&rdquo;</p>
        <h2 className="cover-headline">{i.headline}</h2>
        <div className="cover-info-box">
          <div><span>발 급 번 호</span><b>{order.orderId}</b></div>
          <div><span>발 급 일</span><b>{issuedDate}</b></div>
          <div><span>티     어</span><b>{order.tier}</b></div>
          <div><span>발 급 자</span><b>자운 원장 (紫雲)</b></div>
        </div>
        <p className="cover-issuer">자운(紫雲) — 동국대 불교학과 · 환속 후 명리상담</p>
        {/* J-8 정통 IP 출처 박스 (2026-05-27) */}
        <p className="cover-sources">IP 출처: 자평진전(子平眞詮) · 적천수(滴天髓) · 궁통보감(窮通寶鑑) — 한국 사주명리 정통 3대 고전</p>
        {/* J-5 AI 표기 (2026-05-27) */}
        <p className="cover-ai-note">본 결과지는 자운 원장의 자평진전 분석 모델을 AI 도구로 정리한 것이며, 최종 풀이는 자운 원장이 직접 검수합니다.</p>
        <div className="cover-seal">紫雲</div>
      </section>

      {/* 사주 + 1축 */}
      <section className="print-page">
        <header className="print-header">
          <div>팔자고 · 八字考</div>
          <div>{order.tier} · {issuedDate}</div>
        </header>

        <h3 className="axis-title">사주 8자 (四柱八字)</h3>
        <div className="pillar-row">
          {[order.saju.year, order.saju.month, order.saju.day, order.saju.hour].map((p, idx) => (
            <div key={idx} className={`pillar-cell ${idx === 2 ? "day" : ""}`}>
              <div className="pillar-label">{["年柱", "月柱", "日柱(나)", "時柱"][idx]}</div>
              <div className="pillar-hanja">{p.hanja}</div>
              <div className="pillar-ko">{p.ko}</div>
            </div>
          ))}
        </div>

        <h3 className="axis-title">오행 분포 (五行)</h3>
        <div className="elements-row">
          {(["목", "화", "토", "금", "수"] as const).map(k => (
            <div key={k} className="element-cell">
              <div className="element-percent">{order.saju.elementPercent[k]}%</div>
              <div className="element-label">{k}</div>
            </div>
          ))}
        </div>

        {ax.axis1_attraction && (
          <div className="axis-section">
            <h3 className="axis-title">1. {ax.axis1_attraction.title}</h3>
            {ax.axis1_attraction.lines.map((ln: string, idx: number) => (
              <p key={idx} className="axis-line">{ln}</p>
            ))}
          </div>
        )}
      </section>

      {/* 2~5축 */}
      {(ax.axis2_current || ax.axis3_new || ax.axis4_action || ax.axis5_closing) && (
        <section className="print-page">
          <header className="print-header">
            <div>팔자고 · 八字考</div>
            <div>{order.tier} · {issuedDate}</div>
          </header>

          {ax.axis2_current && (
            <div className="axis-section">
              <h3 className="axis-title">2. {ax.axis2_current.title}</h3>
              {ax.axis2_current.lines.map((ln: string, idx: number) => (
                <p key={idx} className="axis-line">{ln}</p>
              ))}
            </div>
          )}

          {ax.axis3_new && (
            <div className="axis-section">
              <h3 className="axis-title">3. {ax.axis3_new.title}</h3>
              {ax.axis3_new.lines.map((ln: string, idx: number) => (
                <p key={idx} className="axis-line">{ln}</p>
              ))}
            </div>
          )}

          {ax.axis4_action && (
            <div className="axis-section">
              <h3 className="axis-title">4. {ax.axis4_action.title} — 7일 액션</h3>
              <ol>{ax.axis4_action.days7.map((d: string, idx: number) => <li key={idx}>{d}</li>)}</ol>
              {order.tier === "Premium" && ax.axis4_action.days30 && (
                <>
                  <h3 className="axis-title">4-B. 30일 액션 (Premium)</h3>
                  <ol>{ax.axis4_action.days30.map((d: string, idx: number) => <li key={idx}>{d}</li>)}</ol>
                </>
              )}
            </div>
          )}

          {ax.axis5_closing && (
            <div className="axis-section">
              <h3 className="axis-title">5. {ax.axis5_closing.title}</h3>
              <p className="axis-line" style={{ whiteSpace: "pre-line" }}>{ax.axis5_closing.text}</p>
              <div className="safety-box">
                <b>잠시만요.</b> 마음이 많이 힘드실 때는 사주는 잠시 접어두시고,
                24시간 무료인 <b>1393 자살예방상담전화</b>에 한 번만 전화해 주십시오.
                전문 상담사가 옆에서 함께 들어드립니다.
              </div>
            </div>
          )}
        </section>
      )}

      {/* 1년 캘린더 */}
      {calendar.length > 0 && (
        <section className="print-page">
          <header className="print-header">
            <div>팔자고 · 八字考</div>
            <div>{order.tier} · {issuedDate}</div>
          </header>
          <h3 className="axis-title">1년 인연 캘린더 (Premium)</h3>
          <div className="calendar-grid">
            {calendar.map((m, idx) => (
              <div key={idx} className={`calendar-cell ${star(m.month) ? "star" : ""}`}>
                <div className="calendar-month">{m.month}{star(m.month) && " ★"}</div>
                <div className="calendar-keyword">{m.keyword}</div>
                <div className="calendar-comment">{m.comment}</div>
              </div>
            ))}
          </div>
        </section>
      )}

      {/* 인쇄 안내 (화면에서만 보임) */}
      <div className="screen-only-tip">
        <p>👉 이 페이지는 인쇄 최적화 결과지입니다.</p>
        <ul>
          <li>⌘P (Mac) 또는 Ctrl+P (Windows) → &ldquo;PDF로 저장&rdquo;</li>
          <li>또는 정식 PDF 다운로드: <a href={`/api/result/${order.orderId}/pdf`}>/api/result/{order.orderId}/pdf</a></li>
        </ul>
      </div>
    </div>
  );
}
