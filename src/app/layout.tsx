import type { Metadata } from "next";
import "./globals.css";

// ★ 2026-05-26 v4 "결" 과다 반복 정리 — 사장님 지적 정정. "결의 방향" → "방향" (자운 IP 톤 최적합).
// 시그너처 LOCKED v2: "단정하지 않습니다. 방향만 보여드립니다." (A안 — 단순 제거 + 정직).
export const metadata: Metadata = {
  title: "팔자고 — 자운 원장의 사주명리 결과지",
  description: "단정하지 않습니다. 방향만 보여드립니다. 동국대 불교학과 출신 자운(紫雲) 원장이 사주 8자로 짚어드리는 5축 결과지.",
  metadataBase: new URL("https://paljago.co.kr"),
  openGraph: {
    title: "팔자고 — 자운(紫雲) 원장이 짚는 방향",
    description: "단정하지 않습니다. 방향만 보여드립니다.",
    images: [{ url: "/og", width: 1200, height: 630, alt: "팔자고 — 자운 원장이 짚는 방향" }],
    locale: "ko_KR",
    type: "website"
  },
  twitter: { card: "summary_large_image" },
  robots: { index: true, follow: true }
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="ko">
      <body className="min-h-screen">
        <main className="mx-auto max-w-app px-4 pb-24">{children}</main>
        <footer className="mx-auto max-w-app px-4 pb-8 pt-12 text-xs text-ink-muted">
          <div className="border-t border-hanji-deep pt-4 space-y-1">
            <p className="font-medium text-ink-soft">주식회사 유에이엠코리아텍 · 대표 박무진</p>
            <p>사업자등록번호: [W2 등록] · 통신판매업: [W2 등록]</p>
            <p>이메일 help@paljago.co.kr · 카카오 채널 @paljago</p>
            <p className="flex gap-3 pt-2">
              <a href="/terms" className="underline">이용약관</a>
              <a href="/privacy" className="underline">개인정보처리방침</a>
              <a href="/refund" className="underline">환불·청약철회</a>
            </p>
            <p className="pt-2 text-[10px] leading-relaxed">
              ※ 본 콘텐츠는 오락·자기성찰·정서지지 목적이며, 의학·법률·결혼/이혼 결정의 근거로 사용되지 않습니다.
              우울감이 깊거나 자해 충동이 든다면 1393 자살예방상담전화(24시간 무료)로 전화 주세요.
            </p>
          </div>
        </footer>
      </body>
    </html>
  );
}
