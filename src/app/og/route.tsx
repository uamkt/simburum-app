/**
 * 동적 OG 이미지 — 1200×630 SNS 공유 카드
 *
 * 사용:
 *  - 기본: /og  → 메인 카피
 *  - 후킹별: /og?v=hook2 → HOOK_HEADLINES[1]
 *  - 결과지: /og?headline={URI encoded} → 개별 발급 카드
 *
 * Next.js 14 `next/og` ImageResponse 사용. Vercel 배포 시 Edge 런타임으로 자동 전환.
 */

import { ImageResponse } from "next/og";
import { HOOK_HEADLINES } from "@/lib/headlines";

export const runtime = "edge";

const SIZE = { width: 1200, height: 630 };

export async function GET(req: Request) {
  const url = new URL(req.url);
  const headlineParam = url.searchParams.get("headline");
  const v = url.searchParams.get("v");
  const hookMatch = (v || "").match(/^hook([1-5])$/);
  const hookCopy = hookMatch ? HOOK_HEADLINES[parseInt(hookMatch[1], 10) - 1] : null;
  const headline = headlineParam || hookCopy || "이번엔 진짜 마지막 사랑일까. 사주가 답합니다.";

  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          justifyContent: "center",
          background: "linear-gradient(180deg, #FCF6E9 0%, #F5ECD5 100%)",
          padding: "80px",
          fontFamily: "serif"
        }}
      >
        <div style={{ display: "flex", flexDirection: "column", alignItems: "center" }}>
          <div style={{ fontSize: 36, color: "#7A1E2C", letterSpacing: "0.3em", fontWeight: 700 }}>
            팔자고 · 八字考
          </div>
          <div style={{ fontSize: 96, color: "#7A1E2C", fontWeight: 900, marginTop: 24, letterSpacing: "-0.02em" }}>
            팔자고
          </div>
          <div
            style={{
              fontSize: 44,
              color: "#1A1318",
              marginTop: 48,
              textAlign: "center",
              lineHeight: 1.4,
              maxWidth: 950,
              fontWeight: 700
            }}
          >
            {headline}
          </div>
          <div style={{ fontSize: 28, color: "#7A1E2C", marginTop: 40, fontStyle: "italic" }}>
            미시녀 언니의 옆자리, 그 한 줄 위로.
          </div>
          <div style={{ fontSize: 22, color: "#8A8275", marginTop: 32, letterSpacing: "0.2em" }}>
            paljago.co.kr
          </div>
        </div>
      </div>
    ),
    { ...SIZE }
  );
}
