"use client";

import { useState } from "react";

export default function SatisfactionForm({ orderId }: { orderId: string }) {
  const [stars, setStars] = useState(0);
  const [submitted, setSubmitted] = useState(false);
  const [reason, setReason] = useState("");

  async function submit() {
    setSubmitted(true);
    // TODO: /api/satisfaction 라우트 추가 (W3 단계)
    if (stars <= 2) {
      alert("만족도 ★★ 이하 — 50% 환불 안내 메일이 발송됩니다. 사유를 적어주시면 더 빠르게 처리됩니다.");
    }
  }

  return (
    <div className="inline-flex flex-col items-center gap-3">
      <div className="flex gap-1">
        {[1,2,3,4,5].map(n => (
          <button key={n} onClick={()=>setStars(n)}
            className={`text-3xl transition ${n <= stars ? "text-gold" : "text-ink/20"}`}>
            ★
          </button>
        ))}
      </div>
      {stars > 0 && !submitted && (
        <>
          {stars <= 2 && (
            <textarea
              value={reason}
              onChange={e=>setReason(e.target.value)}
              placeholder="사유 (선택, 환불 처리 시 참고)"
              className="w-64 px-3 py-2 rounded-lg border border-hanji-deep bg-white/90 text-sm"
              rows={2}
            />
          )}
          <button onClick={submit} className="px-6 py-2 rounded-full wine-grad text-white text-sm">
            제출
          </button>
        </>
      )}
      {submitted && <p className="text-xs text-ink-soft">감사합니다 — 결과 반영됐어요.</p>}
    </div>
  );
}
