/**
 * POST /api/payment/confirm
 *  토스 결제 승인 → 서버 검증 → 주문 PAID → Claude 해석 호출 → 결과지 발급
 *  사장님 정의서 §7 그대로
 */

import { NextRequest, NextResponse } from "next/server";
import { z } from "zod";
import { confirmPayment } from "@/lib/toss";
import { getOrder, updateOrder, cacheGet, cacheSet } from "@/lib/db";
import { interpretSaju, cacheKey } from "@/lib/claude";
import { snapshotFromBirth } from "@/lib/persona";

const Schema = z.object({
  paymentKey: z.string().min(1),
  orderId: z.string().min(1),
  amount: z.number().int().positive()
});

export async function POST(req: NextRequest) {
  let body;
  try { body = Schema.parse(await req.json()); }
  catch (e: any) { return NextResponse.json({ error: "invalid_input" }, { status: 400 }); }

  // 1) 주문 존재 + 금액 일치 검증 (위·변조 방지)
  const order = await getOrder(body.orderId);
  if (!order) return NextResponse.json({ error: "order_not_found" }, { status: 404 });
  if (order.amount !== body.amount) {
    return NextResponse.json({ error: "amount_mismatch" }, { status: 400 });
  }
  if (order.status === "PAID" || order.status === "ISSUED") {
    return NextResponse.json({ error: "already_processed", orderId: body.orderId }, { status: 409 });
  }

  // 2) 토스 confirm (서버 단독 Basic Auth)
  let toss;
  try {
    toss = await confirmPayment(body);
  } catch (e: any) {
    return NextResponse.json({ error: "toss_confirm_failed", detail: e.message }, { status: 502 });
  }
  if (toss.status !== "DONE") {
    return NextResponse.json({ error: "payment_not_done", status: toss.status }, { status: 400 });
  }

  // 3) 주문 PAID 마킹
  await updateOrder(body.orderId, {
    status: "PAID",
    paymentKey: toss.paymentKey,
    paidAt: new Date().toISOString()
  });

  // 4) Claude 해석 (캐시 우선)
  const persona = snapshotFromBirth(order.birth.year);
  const ck = cacheKey({
    saju: order.saju, tier: order.tier,
    characterId: order.characterId, userKeyword: order.userKeyword
  });
  let interpretation = await cacheGet<any>(ck);
  if (!interpretation) {
    try {
      interpretation = await interpretSaju({
        saju: order.saju, persona, tier: order.tier,
        characterId: order.characterId, userKeyword: order.userKeyword
      });
      await cacheSet(ck, interpretation, 7 * 24 * 3600);
    } catch (e: any) {
      // Claude 실패 시: 결제는 성공이므로 결과지 발급만 대기 상태로
      return NextResponse.json({
        orderId: body.orderId,
        status: "PAID_PENDING_ISSUE",
        message: "결제 완료, 결과지 발급 대기 중. 5분 내 재시도 또는 카톡 채널 문의."
      }, { status: 202 });
    }
  }

  // 5) 결과지 발급 (ISSUED) — 이 시점부터 청약철회 제한 (전자상거래법 §17 ② 5호)
  await updateOrder(body.orderId, {
    status: "ISSUED",
    interpretation,
    issuedAt: new Date().toISOString()
  });

  return NextResponse.json({
    orderId: body.orderId,
    status: "ISSUED",
    redirect: `/result/${body.orderId}`,
    receipt: toss.receipt?.url
  });
}
