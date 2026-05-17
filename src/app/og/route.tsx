/**
 * 동적 OG 이미지 — 1200×630 SNS 공유 카드
 *
 * 사용:
 *  - 기본:        /og                            → hook1 + 언니
 *  - 후킹별:      /og?v=hook2                    → HOOK_HEADLINES[1] + 언니
 *  - 캐릭터:      /og?char=halmae                → 할매 + 기본 카피
 *  - 결과지:      /og?headline={URI encoded}     → 개별 발급 카드
 *  - 조합:        /og?v=hook3&char=saebyeok      → 새벽 + hook3
 *
 * Next.js 14 `next/og` ImageResponse · Vercel Edge 런타임.
 */

import { ImageResponse } from "next/og";
import { HOOK_HEADLINES } from "@/lib/headlines";

export const runtime = "edge";

const SIZE = { width: 1200, height: 630 };

const CHARS = {
  unni: { name: "언니 · UNNI", sig: "그 사람은 언니 결이 아니에요.", border: "#7A1E2C" },
  halmae: { name: "할매 · HALMAE", sig: "이번 한 해는 본인부터.", border: "#A78BBF" },
  saebyeok: { name: "새벽 · SAEBYEOK", sig: "새 사람 와요. 곧.", border: "#1F2C44" }
} as const;
type CharId = keyof typeof CHARS;

export async function GET(req: Request) {
  const url = new URL(req.url);
  const headlineParam = url.searchParams.get("headline");
  const v = url.searchParams.get("v");
  const charParam = (url.searchParams.get("char") || "unni") as CharId;
  const char = CHARS[charParam] || CHARS.unni;
  const charId = char === CHARS[charParam] ? charParam : "unni";

  const hookMatch = (v || "").match(/^hook([1-5])$/);
  const hookCopy = hookMatch ? HOOK_HEADLINES[parseInt(hookMatch[1], 10) - 1] : null;
  const headline = headlineParam || hookCopy || "이번엔 진짜 마지막 사랑일까. 사주가 답합니다.";

  // 캐릭터 PNG를 절대 URL로 변환 (Edge runtime은 self-fetch 지원)
  const charImageUrl = `${url.origin}/characters/${charId}.png`;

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
        {/* 왼쪽 35% — 캐릭터 일러스트 */}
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
            alt={char.name}
            width={400}
            height={500}
            style={{
              objectFit: "cover",
              borderRadius: 24,
              border: `4px solid ${char.border}`,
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
          <div style={{ display: "flex", fontSize: 28, color: "#7A1E2C", letterSpacing: "0.25em", fontWeight: 700 }}>
            팔자고 · 八字考
          </div>
          <div style={{ display: "flex", fontSize: 88, color: "#7A1E2C", fontWeight: 900, marginTop: 20, letterSpacing: "-0.02em" }}>
            팔자고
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
          <div style={{ display: "flex", fontSize: 22, color: "#8A8275", marginTop: 24, fontStyle: "italic" }}>
            &ldquo;{char.sig}&rdquo;
          </div>
          <div style={{ display: "flex", fontSize: 20, color: "#7A1E2C", marginTop: 32, letterSpacing: "0.2em" }}>
            paljago.co.kr
          </div>
        </div>
      </div>
    ),
    { ...SIZE }
  );
}
