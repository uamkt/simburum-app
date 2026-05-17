/**
 * POST /api/payment/webhook
 *  토스 가상계좌 입금·취소 알림 수신 (서명 검증)
 */

import { NextRequest, NextResponse } from "next/server";
import { updateOrder, getOrder } from "@/lib/db";

export async function POST(req: NextRequest) {
  // TODO: TOSS_WEBHOOK_SECRET 으로 서명 검증
  const event = await req.json();

  const orderId: string | undefined = event?.data?.orderId || event?.orderId;
  if (!orderId) return NextResponse.json({ ok: false }, { status: 400 });

  const order = await getOrder(orderId);
  if (!order) return NextResponse.json({ ok: false, error: "not_found" }, { status: 404 });

  // 이벤트 타입별 처리 (PAYMENT_STATUS_CHANGED, CANCEL_STATUS_CHANGED 등)
  if (event.eventType === "CANCEL_STATUS_CHANGED" || event?.status === "CANCELED") {
    await updateOrder(orderId, {
      status: "REFUNDED",
      refundedAt: new Date().toISOString()
    });
  }

  return NextResponse.json({ ok: true });
}
