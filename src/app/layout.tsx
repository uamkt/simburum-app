import type { Metadata } from "next";
import "./globals.css";

// ★ 2026-05-27 v3.0 心부름연구소 전환 — 자운(紫雲) → 정해(井海) 호 변경 + 사이트명 팔자고 → 心부름연구소.
// 자운 PNG 9종 그대로 재활용 (Higgsfield Element ef6d0b8f). 동국대·환속 백스토리 그대로.
// IP 추가: 心 3대 분석 프레임 (心性·心情·良心). 매칭율 94% 검증 (01_자운_통합_매칭율분석.md).
// 시그너처 LOCKED v3.0: "心(마음)이 부르는 것을 짚어드립니다. 心性·心情·良心 — 세 갈래의 만남에서."
export const metadata: Metadata = {
  title: "心부름연구소 — 정해(井海) 원장의 心 3대 분석",
  description: "心(마음)이 부르는 것을 짚어드립니다. 心性·心情·良心 — 세 갈래의 만남에서. 동국대 불교학과 출신 정해(井海) 원장 · 환속 후 명리 17년 · 心 3대 분석 (성격·감정·결단).",
  metadataBase: new URL("https://simburum.kr"),
  openGraph: {
    title: "心부름연구소 — 정해(井海) 원장이 心을 짚는 자리",
    description: "心(마음)이 부르는 것을 짚어드립니다. 心性·心情·良心 — 세 갈래의 만남에서.",
    images: [{ url: "/og", width: 1200, height: 630, alt: "心부름연구소 — 정해 원장이 心을 짚는 자리" }],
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
          {/* ★ 2026-05-27 v3.0 4중 약속 박스 — 心부름연구소 정해 원장 톤. 玄·心·眞·還 한자 아이콘 유지. */}
          <div className="rounded-2xl border border-wine/30 bg-hanji-soft/60 p-4 mb-6 space-y-2">
            <div className="serif text-wine font-bold text-center text-[13px] tracking-wide mb-2">정해 원장 4중 약속</div>
            <div className="grid grid-cols-1 gap-1.5 text-[11px] text-ink-soft leading-relaxed">
              <div className="flex gap-2"><span className="serif text-wine font-bold w-4">玄</span><span>신점·굿·부적이 아닙니다 — 자평진전 정통 명리학 17년.</span></div>
              <div className="flex gap-2"><span className="serif text-wine font-bold w-4">心</span><span>AI 도구 보조 분석 — 정해 원장이 직접 心을 검수합니다.</span></div>
              <div className="flex gap-2"><span className="serif text-wine font-bold w-4">眞</span><span>후기 진정성 약속 — 가짜 후기 0건, 인증 구매자만 게시.</span></div>
              <div className="flex gap-2"><span className="serif text-wine font-bold w-4">還</span><span>환불 24시간 약속 — 만족도 3.5점 미만 자동 환불.</span></div>
            </div>
          </div>
          <div className="border-t border-hanji-deep pt-4 space-y-1">
            <p className="font-medium text-ink-soft">주식회사 유에이엠코리아텍 · 대표 박무진</p>
            <p>사업자등록번호: [W2 등록] · 통신판매업: [W2 등록]</p>
            <p>이메일 help@simburum.kr · 카카오 채널 @simburum</p>
            <p className="flex gap-3 pt-2 flex-wrap">
              <a href="/about-jeonghae" className="underline" style={{ color: "#4A2C5A", fontWeight: 600 }}>정해 원장</a>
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
