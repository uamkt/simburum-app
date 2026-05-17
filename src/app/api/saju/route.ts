/**
 * POST /api/saju
 *  입력 → 사주 8자 계산 → 주문 생성 (PENDING)
 *  결제 직전 호출. 비결제 단계라 Claude 호출 안 함.
 */

import { NextRequest, NextResponse } from "next/server";
import { z } from "zod";
import { calculateSaju, type BirthInput } from "@/lib/saju";
import { snapshotFromBirth, primaryCharacter, type Tier } from "@/lib/persona";
import { saveOrder } from "@/lib/db";
import { PRICES, makeOrderId } from "@/lib/toss";

const Schema = z.object({
  year: z.number().int().min(1900).max(2100),
  month: z.number().int().min(1).max(12),
  day: z.number().int().min(1).max(31),
  hour: z.number().int().min(0).max(23),
  minute: z.number().int().min(0).max(59).optional(),
  gender: z.enum(["F", "M"]),
  email: z.string().email(),
  phone: z.string().optional(),
  tier: z.enum(["Light", "Standard", "Premium"]),
  userKeyword: z.string().max(50).optional()
});

export async function POST(req: NextRequest) {
  let body;
  try {
    body = Schema.parse(await req.json());
  } catch (e: any) {
    return NextResponse.json({ error: "invalid_input", detail: e.errors }, { status: 400 });
  }

  // 14세 미만 차단 (개인정보보호법 §22 ⑥)
  const age = new Date().getFullYear() - body.year;
  if (age < 14) {
    return NextResponse.json({ error: "under_14" }, { status: 403 });
  }

  const birth: BirthInput = {
    year: body.year, month: body.month, day: body.day,
    hour: body.hour, minute: body.minute, gender: body.gender
  };

  const saju = calculateSaju(birth);
  const persona = snapshotFromBirth(body.year);
  const tier = body.tier as Tier;
  const characterId = primaryCharacter(tier);
  const orderId = makeOrderId();

  await saveOrder({
    orderId,
    tier,
    amount: PRICES[tier],
    status: "PENDING",
    email: body.email,
    phone: body.phone,
    saju,
    birth: { year: body.year, month: body.month, day: body.day, hour: body.hour },
    userKeyword: body.userKeyword,
    characterId,
    createdAt: new Date().toISOString()
  });

  return NextResponse.json({
    orderId,
    saju: {
      year: saju.year, month: saju.month, day: saju.day, hour: saju.hour,
      elementPercent: saju.elementPercent,
      attractionCode: saju.attractionCode
    },
    persona,
    tier,
    amount: PRICES[tier],
    characterId
  });
}
