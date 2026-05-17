"use client";

import { Suspense, useEffect, useState } from "react";
import { useSearchParams, useRouter } from "next/navigation";

function SuccessInner() {
  const params = useSearchParams();
  const router = useRouter();
  const [msg, setMsg] = useState("결제 확인 중…");

  useEffect(() => {
    const paymentKey = params.get("paymentKey");
    const orderId = params.get("orderId");
    const amount = Number(params.get("amount") || 0);
    if (!paymentKey || !orderId || !amount) { setMsg("결제 파라미터 누락"); return; }

    (async () => {
      const res = await fetch("/api/payment/confirm", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ paymentKey, orderId, amount })
      });
      const data = await res.json();
      if (!res.ok) { setMsg(`결제 검증 실패: ${data.error}`); return; }
      router.replace(`/result/${orderId}`);
    })();
  }, [params, router]);

  return (
    <div className="pt-24 text-center space-y-4">
      <div className="serif text-5xl text-wine">결</div>
      <p className="text-sm text-ink-soft">{msg}</p>
    </div>
  );
}

export default function Success() {
  return (
    <Suspense fallback={<div className="pt-24 text-center text-sm text-ink-soft">결제 확인 중…</div>}>
      <SuccessInner />
    </Suspense>
  );
}
