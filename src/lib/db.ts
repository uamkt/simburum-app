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
