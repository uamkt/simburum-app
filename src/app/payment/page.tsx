"use client";

import { Suspense, useEffect, useState } from "react";
import { useSearchParams } from "next/navigation";
import { loadPaymentWidget, type PaymentWidgetInstance } from "@tosspayments/payment-widget-sdk";

const CLIENT_KEY = process.env.NEXT_PUBLIC_TOSS_CLIENT_KEY!;
const CUSTOMER_KEY = "anonymous";

function PaymentInner() {
  const params = useSearchParams();
  const orderId = params.get("orderId");
  const amount = Number(params.get("amount") || 0);
  const tier = params.get("tier") || "Standard";
  const [widget, setWidget] = useState<PaymentWidgetInstance | null>(null);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    if (!orderId || !amount) return;
    (async () => {
      const w = await loadPaymentWidget(CLIENT_KEY, CUSTOMER_KEY);
      await w.renderPaymentMethods("#payment-method", { value: amount }, { variantKey: "DEFAULT" });
      await w.renderAgreement("#agreement", { variantKey: "AGREEMENT" });
      setWidget(w);
    })();
  }, [orderId, amount]);

  async function pay() {
    if (!widget || !orderId) return;
    setLoading(true);
    try {
      await widget.requestPayment({
        orderId,
        orderName: `心부름연구소 · ${tier}`,
        successUrl: `${window.location.origin}/payment/success`,
        failUrl: `${window.location.origin}/payment/fail`,
        customerEmail: undefined
      });
    } catch (e: any) {
      alert("결제 요청 실패: " + e.message);
      setLoading(false);
    }
  }

  if (!orderId) return <div className="pt-12 text-center text-sm">주문 정보 없음 — 처음부터 다시 시작해주세요.</div>;

  return (
    <div className="pt-6 pb-12 space-y-6">
      <header className="text-center">
        <div className="serif text-2xl font-bold text-wine">결제</div>
        <p className="text-xs text-ink-muted mt-1">주문번호 {orderId}</p>
        <p className="serif font-bold text-2xl text-ink mt-3">
          {amount.toLocaleString()}<span className="text-sm ml-1">원</span>
        </p>
        <p className="text-xs text-ink-soft mt-1">心부름연구소 · {tier}</p>
      </header>

      <div id="payment-method" className="rounded-xl overflow-hidden border border-hanji-deep bg-white" />
      <div id="agreement" className="rounded-xl overflow-hidden border border-hanji-deep bg-white" />

      <button disabled={loading || !widget} onClick={pay}
        className="w-full wine-grad text-white font-medium py-4 rounded-xl shadow-lg disabled:opacity-50">
        {loading ? "결제 처리 중…" : `${amount.toLocaleString()}원 결제`}
      </button>

      <p className="text-[10px] text-ink-muted text-center leading-relaxed">
        결제 처리는 토스페이먼츠가 담당합니다. 카드번호·CVC는 心부름연구소 서버에 저장되지 않습니다.
      </p>
    </div>
  );
}

export default function PaymentPage() {
  return (
    <Suspense fallback={<div className="pt-12 text-center text-sm text-ink-soft">결제 페이지 준비 중…</div>}>
      <PaymentInner />
    </Suspense>
  );
}
