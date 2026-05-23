/**
 * GET /api/result/[id]/pdf
 *   결과지 A4 PDF 다운로드 (자운 원장 인장)
 *
 *   v4 발주서 §5 직계.
 *   Node.js runtime 필수 (@react-pdf/renderer 는 Edge 미지원).
 */

import { NextResponse } from "next/server";
import { renderToBuffer } from "@react-pdf/renderer";
import { getOrder } from "@/lib/db";
import { PaljagoResultPDF } from "@/lib/pdf-result";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

export async function GET(_: Request, { params }: { params: { id: string } }) {
  const order = await getOrder(params.id);
  if (!order) {
    return NextResponse.json({ error: "not_found" }, { status: 404 });
  }
  if (order.status !== "ISSUED" || !order.interpretation) {
    return NextResponse.json({ error: "not_issued", status: order.status }, { status: 403 });
  }

  const buffer = await renderToBuffer(<PaljagoResultPDF order={order} />);
  const dt = new Date(order.issuedAt!).toISOString().slice(0, 10).replace(/-/g, "");
  const filename = `paljago_result_${order.orderId}_${order.tier}_${dt}.pdf`;

  // Buffer (Node) → BodyInit. Node 22+ undici 타입 엄격성 우회 cast.
  return new NextResponse(buffer as unknown as BodyInit, {
    status: 200,
    headers: {
      "Content-Type": "application/pdf",
      "Content-Disposition": `attachment; filename="${filename}"`,
      "Cache-Control": "private, max-age=86400"
    }
  });
}
