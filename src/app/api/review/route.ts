/**
 * J-10 후기 수집 API (2026-05-27)
 *
 * POST /api/review — 인증 구매자만 후기 작성
 *   요청: { orderId, nickname, score (1~5), body }
 *   검증: orderId가 ISSUED 상태 + 닉네임/본문 길이 + 점수 1~5
 *   동작: 4점 이상은 자동 PUBLISHED, 3점 이하는 PENDING (박 대표 확인 후 결정)
 *
 * GET /api/review — 게시된 후기 목록 (공개)
 */

import { NextResponse } from "next/server";
import { getOrder, saveReview, listPublishedReviews, type ReviewRecord } from "@/lib/db";

export const dynamic = "force-dynamic";

export async function GET() {
  const reviews = await listPublishedReviews(50);
  // 응답 시 nickname·score·body·tier·issuedAt만 노출 (orderId·reviewId 비공개)
  return NextResponse.json({
    reviews: reviews.map(r => ({
      nickname: r.nickname,
      score: r.score,
      body: r.body,
      tier: r.tier,
      issuedAt: r.issuedAt,
      createdAt: r.createdAt
    }))
  });
}

export async function POST(req: Request) {
  let payload: any;
  try {
    payload = await req.json();
  } catch {
    return NextResponse.json({ error: "잘못된 요청 형식입니다." }, { status: 400 });
  }

  const { orderId, nickname, score, body } = payload || {};

  if (typeof orderId !== "string" || !orderId.trim()) {
    return NextResponse.json({ error: "발급 번호가 필요합니다." }, { status: 400 });
  }
  if (typeof nickname !== "string" || nickname.trim().length < 2 || nickname.length > 16) {
    return NextResponse.json({ error: "닉네임은 2~16자입니다." }, { status: 400 });
  }
  if (typeof score !== "number" || score < 1 || score > 5 || !Number.isInteger(score)) {
    return NextResponse.json({ error: "점수는 1~5 정수입니다." }, { status: 400 });
  }
  if (typeof body !== "string" || body.trim().length < 10 || body.length > 400) {
    return NextResponse.json({ error: "후기 본문은 10~400자입니다." }, { status: 400 });
  }

  const order = await getOrder(orderId);
  if (!order || order.status !== "ISSUED" || !order.issuedAt) {
    return NextResponse.json({ error: "발급된 주문에서만 후기 작성이 가능합니다." }, { status: 403 });
  }

  const reviewId = `rev_${Date.now().toString(36)}_${Math.random().toString(36).slice(2, 8)}`;
  const review: ReviewRecord = {
    reviewId,
    orderId,
    tier: order.tier,
    nickname: nickname.trim(),
    score: score as 1 | 2 | 3 | 4 | 5,
    body: body.trim(),
    issuedAt: order.issuedAt,
    createdAt: new Date().toISOString(),
    status: score >= 4 ? "PUBLISHED" : "PENDING"
  };

  await saveReview(review);

  return NextResponse.json({
    ok: true,
    reviewId,
    status: review.status,
    message: review.status === "PUBLISHED"
      ? "후기를 등록해주셔서 감사합니다. 후기 페이지에 바로 게시됩니다."
      : "후기가 접수되었습니다. 자운 원장 확인 후 게시 여부를 결정해드립니다."
  });
}
