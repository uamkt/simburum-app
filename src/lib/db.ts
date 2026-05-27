/**
 * 주문·결과지 영속화 — Vercel KV (Redis 호환) 기반
 * MVP: KV로 충분 (Light·Standard·Premium 주문 100만 건까지)
 * 스케일 시: PostgreSQL(Vercel Postgres) 이관
 */

import { kv } from "@vercel/kv";
import type { Tier, CharacterId } from "./persona";
import type { SajuResult } from "./saju";
import type { SajuInterpretation } from "./claude";

export interface OrderRecord {
  orderId: string;
  tier: Tier;
  amount: number;
  status: "PENDING" | "PAID" | "ISSUED" | "REFUNDED";
  email: string;
  phone?: string;
  saju: SajuResult;
  birth: { year: number; month: number; day: number; hour: number };
  userKeyword?: string;
  characterId: CharacterId;
  interpretation?: SajuInterpretation;
  paymentKey?: string;
  satisfaction?: 1 | 2 | 3 | 4 | 5;
  createdAt: string;
  paidAt?: string;
  issuedAt?: string;
  refundedAt?: string;
}

const TTL_DAYS = 60; // 결과지 보존 60일 (이용약관 §6)

export async function saveOrder(o: OrderRecord) {
  await kv.set(`order:${o.orderId}`, o, { ex: TTL_DAYS * 24 * 3600 });
}

export async function getOrder(orderId: string): Promise<OrderRecord | null> {
  // 샘플 결과지 fixture — KV 호출 없이 즉시 반환 (W3 광고·내부 검토용)
  if (orderId.startsWith("sample-")) {
    const { getSampleOrder } = await import("./mock-result");
    return getSampleOrder(orderId);
  }
  return (await kv.get<OrderRecord>(`order:${orderId}`)) || null;
}

export async function updateOrder(orderId: string, patch: Partial<OrderRecord>) {
  const existing = await getOrder(orderId);
  if (!existing) throw new Error(`주문 ${orderId} 없음`);
  const updated = { ...existing, ...patch };
  await saveOrder(updated);
  return updated;
}

// 캐시 — 동일 사주 입력 재생성 비용 절감
export async function cacheGet<T>(key: string): Promise<T | null> {
  return (await kv.get<T>(`cache:${key}`)) || null;
}
export async function cacheSet<T>(key: string, value: T, ttlSec = 3600 * 24 * 7) {
  await kv.set(`cache:${key}`, value, { ex: ttlSec });
}

// J-10 후기 시스템 (2026-05-27)
// 4점 이상 자동 게시, 3점 이하 박 대표 확인 후 결정.
export interface ReviewRecord {
  reviewId: string;          // rev_xxxx
  orderId: string;           // 인증 구매자 발급 번호
  tier: Tier;
  nickname: string;          // 닉네임 (이름·전화 PII 미포함)
  score: 1 | 2 | 3 | 4 | 5;
  body: string;              // 후기 본문 (최대 400자)
  issuedAt: string;          // 발급일 (인증 표시용)
  createdAt: string;         // 후기 작성일
  status: "PENDING" | "PUBLISHED" | "REJECTED";  // 4점↑ 자동 PUBLISHED, 3점↓ PENDING
}

const REVIEW_TTL_DAYS = 365;  // 후기는 1년 보존

export async function saveReview(r: ReviewRecord) {
  await kv.set(`review:${r.reviewId}`, r, { ex: REVIEW_TTL_DAYS * 24 * 3600 });
  // 인덱스: 게시 상태별 reviewId 목록 (게시 페이지 조회용)
  if (r.status === "PUBLISHED") {
    await kv.lpush(`reviews:published`, r.reviewId);
  } else {
    await kv.lpush(`reviews:pending`, r.reviewId);
  }
}

export async function getReview(reviewId: string): Promise<ReviewRecord | null> {
  return (await kv.get<ReviewRecord>(`review:${reviewId}`)) || null;
}

export async function listPublishedReviews(limit = 50): Promise<ReviewRecord[]> {
  // dev/preview 환경에서 KV 미설정 시 빈 배열로 graceful fallback
  // (production Vercel에서는 실제 KV 연결되어 정상 조회)
  try {
    const ids = (await kv.lrange<string>(`reviews:published`, 0, limit - 1)) || [];
    if (!ids.length) return [];
    const reviews = await Promise.all(ids.map(id => getReview(id).catch(() => null)));
    return reviews.filter((r): r is ReviewRecord => r !== null);
  } catch (err) {
    console.warn("[reviews] KV unreachable — returning empty list:", (err as Error)?.message);
    return [];
  }
}
