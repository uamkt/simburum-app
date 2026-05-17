/**
 * GET /api/result/[id]
 *  결과지 데이터 조회 (PAID 또는 ISSUED 상태에서만)
 */

import { NextResponse } from "next/server";
import { getOrder } from "@/lib/db";

export async function GET(_: Request, { params }: { params: { id: string } }) {
  const order = await getOrder(params.id);
  if (!order) return NextResponse.json({ error: "not_found" }, { status: 404 });
  if (order.status !== "ISSUED" && order.status !== "PAID") {
    return NextResponse.json({ error: "not_issued", status: order.status }, { status: 403 });
  }
  return NextResponse.json({
    orderId: order.orderId,
    tier: order.tier,
    characterId: order.characterId,
    saju: order.saju,
    interpretation: order.interpretation,
    issuedAt: order.issuedAt
  });
}
