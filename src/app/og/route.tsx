/**
 * 동적 OG 이미지 — 1200×630 SNS 공유 카드
 *
 * v2 (2026-05-23): 단일 자운 원장(紫雲) IP.
 *   기존 ?char=unni|halmae|saebyeok 파라미터는 폐기됨 (호환을 위해 무시).
 *
 * 사용:
 *  - 기본:        /og                            → hook1 + 자운 원장
 *  - 후킹별:      /og?v=hook2                    → HOOK_HEADLINES[1] + 자운 원장
 *  - 결과지:      /og?headline={URI encoded}     → 개별 발급 카드
 *
 * Next.js 14 `next/og` ImageResponse · Vercel Edge 런타임.
 */

import { ImageResponse } from "next/og";
import { pickHook } from "@/lib/headlines";

export const runtime = "edge";

const SIZE = { width: 1200, height: 630 };

// ★ 2026-05-27 v3.0 心부름연구소 — 정해(井海) 원장 단일 IP (자운 PNG 그대로 활용)
const CHARACTER = {
  name: "정해 원장 · 井海",
  sig: "心(마음)이 부르는 것을 짚어드립니다.",
  border: "#4A2C5A", // 자색 유지
  accent: "#D4A574", // 한지 금 유지
  ink: "#C0392B"     // 心 朱紅 추가
} as const;

export async function GET(req: Request) {
  const url = new URL(req.url);
  const headlineParam = url.searchParams.get("headline");
  const v = url.searchParams.get("v");

  const hookCopy = v ? pickHook(v).copy : null;
  const headline = headlineParam || hookCopy || "이번엔 진짜 마지막 사랑일까. 사주가 답합니다.";

  // 자운 원장 이미지를 절대 URL로 변환
  const charImageUrl = `${url.origin}/characters/jaun.png`;

  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "row",
          background: "linear-gradient(180deg, #FCF6E9 0%, #F5ECD5 100%)",
          fontFamily: "serif"
        }}
      >
        {/* 왼쪽 35% — 자운 원장 일러스트 */}
        <div
          style={{
            width: "35%",
            height: "100%",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            padding: "40px"
          }}
        >
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={charImageUrl}
            alt={CHARACTER.name}
            width={400}
            height={500}
            style={{
              objectFit: "cover",
              borderRadius: 24,
              border: `4px solid ${CHARACTER.border}`,
              boxShadow: "0 12px 40px rgba(0,0,0,0.15)"
            }}
          />
        </div>

        {/* 오른쪽 65% — 카피 */}
        <div
          style={{
            width: "65%",
            height: "100%",
            display: "flex",
            flexDirection: "column",
            justifyContent: "center",
            padding: "60px 80px 60px 20px"
          }}
        >
          <div style={{ display: "flex", fontSize: 28, color: CHARACTER.border, letterSpacing: "0.25em", fontWeight: 700 }}>
            心부름연구소 · 心 3대 분석
          </div>
          <div style={{ display: "flex", fontSize: 88, color: CHARACTER.border, fontWeight: 900, marginTop: 20, letterSpacing: "-0.02em" }}>
            <span style={{ color: CHARACTER.ink }}>心</span>부름연구소
          </div>
          <div
            style={{
              display: "flex",
              fontSize: 36,
              color: "#1A1318",
              marginTop: 36,
              lineHeight: 1.4,
              fontWeight: 700
            }}
          >
            {headline}
          </div>
          {/* ★ 2026-05-26 italic 제거 — satori NotoSerifKR italic 미지원 학습 + 자운 인장 톤(정적·차분)에 italic 부적합. letterSpacing 1.5px로 운치 강조. */}
          <div style={{ display: "flex", fontSize: 22, color: "#8A8275", marginTop: 24, letterSpacing: "1.5px" }}>
            &ldquo;{CHARACTER.sig}&rdquo;
          </div>
          <div style={{ display: "flex", fontSize: 18, color: CHARACTER.accent, marginTop: 12, letterSpacing: "0.15em" }}>
            정해(井海) 원장 · 동국대 불교학과 · 환속 후 명리 17년
          </div>
          <div style={{ display: "flex", fontSize: 20, color: CHARACTER.border, marginTop: 24, letterSpacing: "0.2em" }}>
            simburum.kr
          </div>
        </div>
      </div>
    ),
    { ...SIZE }
  );
}
