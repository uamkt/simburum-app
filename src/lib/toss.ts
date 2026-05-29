/**
 * 토스페이먼츠 위젯형 SDK v2 래퍼 — 사장님 정의서 §8 직계
 * 핵심: confirm은 반드시 서버에서만 호출 (Basic Auth)
 */

import type { Tier } from "./persona";

export const TOSS_API = "https://api.tosspayments.com/v1";

export const PRICES: Record<Tier, number> = {
  Light: 4900,
  Standard: 12900,
  Premium: 24900
};

export const PRODUCT_NAMES: Record<Tier, string> = {
  Light: "心부름연구소 · 오늘의 이성운",
  Standard: "心부름연구소 · 3개월 인연 흐름",
  Premium: "心부름연구소 · 1년 인연 캘린더 + 부적 키링"
};

export interface ConfirmInput {
  paymentKey: string;
  orderId: string;
  amount: number;
}

export interface TossPaymentResult {
  paymentKey: string;
  orderId: string;
  status: "DONE" | "CANCELED" | "FAILED" | string;
  approvedAt: string;
  totalAmount: number;
  method: string;
  receipt?: { url: string };
}

/**
 * 결제 승인 — 서버 단독 호출 (절대 클라이언트 호출 금지)
 */
export async function confirmPayment(input: ConfirmInput): Promise<TossPaymentResult> {
  const secret = process.env.TOSS_SECRET_KEY;
  if (!secret) throw new Error("TOSS_SECRET_KEY 미설정");

  const auth = Buffer.from(secret + ":").toString("base64");

  const res = await fetch(`${TOSS_API}/payments/confirm`, {
    method: "POST",
    headers: {
      "Authorization": `Basic ${auth}`,
      "Content-Type": "application/json"
    },
    body: JSON.stringify({
      paymentKey: input.paymentKey,
      orderId: input.orderId,
      amount: input.amount
    })
  });

  if (!res.ok) {
    const err = await res.text();
    throw new Error(`Toss confirm 실패: ${res.status} ${err}`);
  }

  return (await res.json()) as TossPaymentResult;
}

/**
 * 결제 취소 (환불) — 7일 청약철회 발급 전 한정
 */
export async function cancelPayment(args: {
  paymentKey: string;
  cancelReason: string;
  cancelAmount?: number; // 부분 취소 시 (Premium 굿즈 단가 차감 등)
}) {
  const secret = process.env.TOSS_SECRET_KEY;
  if (!secret) throw new Error("TOSS_SECRET_KEY 미설정");
  const auth = Buffer.from(secret + ":").toString("base64");

  const res = await fetch(`${TOSS_API}/payments/${args.paymentKey}/cancel`, {
    method: "POST",
    headers: {
      "Authorization": `Basic ${auth}`,
      "Content-Type": "application/json"
    },
    body: JSON.stringify({
      cancelReason: args.cancelReason,
      cancelAmount: args.cancelAmount
    })
  });

  if (!res.ok) throw new Error(`Toss cancel 실패: ${res.status}`);
  return await res.json();
}

/**
 * 주문번호 생성 — 22자 영숫자 (토스 권장)
 */
export function makeOrderId(): string {
  const ts = Date.now().toString(36);
  const rand = Math.random().toString(36).slice(2, 10);
  return `pal_${ts}_${rand}`.slice(0, 22);
}
