import type { Metadata } from "next";
import "./globals.css";

// ★ 2026-05-27 v2.1 시그너처 — '환속한 승려의 시선으로 사주를 봅니다.' (시장 8개 비즈 0건 차별화).
export const metadata: Metadata = {
  title: "팔자고 — 자운 원장의 사주명리 결과지",
  description: "환속한 승려의 시선으로 사주를 봅니다. 동국대 불교학과 출신 자운(紫雲) 원장이 자평진전·적천수·궁통보감으로 짚어드리는 5축 결과지.",
  metadataBase: new URL("https://paljago.co.kr"),
  openGraph: {
    title: "팔자고 — 자운(紫雲) 원장이 짚는 사주",
    description: "환속한 승려의 시선으로 사주를 봅니다.",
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
          {/* J-6 4중 약속 박스 (2026-05-27) — 시장 자정 카피 통합 + 자운 IP 한자 아이콘 */}
          <div className="rounded-2xl border border-wine/30 bg-hanji-soft/60 p-4 mb-6 space-y-2">
            <div className="serif text-wine font-bold text-center text-[13px] tracking-wide mb-2">자운 원장 4중 약속</div>
            <div className="grid grid-cols-1 gap-1.5 text-[11px] text-ink-soft leading-relaxed">
              <div className="flex gap-2"><span className="serif text-wine font-bold w-4">玄</span><span>신점·굿·부적이 아닙니다 — 자평진전 정통 명리학.</span></div>
              <div className="flex gap-2"><span className="serif text-wine font-bold w-4">心</span><span>AI 도구 보조 분석 — 자운 원장이 직접 검수합니다.</span></div>
              <div className="flex gap-2"><span className="serif text-wine font-bold w-4">眞</span><span>후기 진정성 약속 — 가짜 후기 0건, 인증 구매자만 게시.</span></div>
              <div className="flex gap-2"><span className="serif text-wine font-bold w-4">還</span><span>환불 24시간 약속 — 만족도 3.5점 미만 자동 환불.</span></div>
            </div>
          </div>
          <div className="border-t border-hanji-deep pt-4 space-y-1">
            <p className="font-medium text-ink-soft">주식회사 유에이엠코리아텍 · 대표 박무진</p>
            <p>사업자등록번호: [W2 등록] · 통신판매업: [W2 등록]</p>
            <p>이메일 help@paljago.co.kr · 카카오 채널 @paljago</p>
            <p className="flex gap-3 pt-2">
              <a href="/terms" className="underline">이용약관</a>
              <a href="/privacy" className="underline">개인정보처리방침</a>
              <a href="/refund" className="underline">환불·청약철회</a>
              <a href="/reviews" className="underline">후기</a>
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
