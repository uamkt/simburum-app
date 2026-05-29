export const metadata = { title: "개인정보처리방침 — 心부름연구소" };

export default function Privacy() {
  return (
    <article className="pt-6 pb-12">
      <header className="border-b border-hanji-deep pb-4">
        <h1 className="serif text-2xl font-bold text-wine">개인정보처리방침</h1>
        <p className="text-[10px] text-wine mt-1 font-medium">⚠ v1.0 초안 · 변호사 검수 전 · 시행일 2026-05-18</p>
      </header>

      <div className="mt-6 space-y-4 text-sm leading-relaxed">
        <Section title="1. 수집 항목">
          이름(선택), 이메일, 휴대폰(선택), 생년월일, 출생시간, 성별, 사용자 자유 키워드(선택), 결제정보, 접속 로그(IP·User-Agent·요청 시각).
          ※ 카드번호·CVC는 토스페이먼츠가 보관하며, 心부름연구소 서버에 저장하지 않습니다.
        </Section>
        <Section title="2. 수집 및 이용 목적">
          (1) 결제 처리 및 거래 검증 · (2) 결과지 발송 및 카카오 알림톡 발송(휴대폰 입력 시) · (3) 환불·청약철회 처리 · (4) 문의 응대 · (5) 부정 이용 방지 및 서비스 개선.
        </Section>
        <Section title="3. 보유 및 이용 기간">
          전자상거래법에 따른 계약·결제·청약철회 기록 5년 · 표시광고 관련 기록 6개월 · 결과지 60일(이후 자동 삭제) · 접속 로그 3개월. 보유 기간 경과 또는 이용 목적 달성 시 지체 없이 파기합니다.
        </Section>
        <Section title="4. 제3자 제공 및 처리위탁">
          <ul className="list-disc pl-5 space-y-1">
            <li>(주)토스페이먼츠 — 결제 처리·환불 (대한민국)</li>
            <li>Vercel Inc. — 호스팅 (미국, ICN1 리전 캐싱)</li>
            <li>Anthropic, PBC — AI 사주 해석 (미국, <b>사주 8자·티어·자유 키워드만 전송 / 이메일·이름·전화번호 미전송</b>)</li>
            <li>(주)카카오 — 알림톡 발송 (대한민국, 휴대폰 입력 시 한정)</li>
            <li>Upstash Inc. — 데이터 캐시 (Vercel KV 위탁 인프라)</li>
          </ul>
          <p className="mt-2">개인정보 국외 이전: 위 미국 사업자에게 클라우드 호스팅 및 AI 처리 목적으로 이전됩니다. 이용자는 결제 진행 시 동의로 간주됩니다.</p>
        </Section>
        <Section title="5. 정보주체의 권리">
          이용자는 언제든지 본인의 개인정보에 대한 열람·정정·삭제·처리정지를 요청할 수 있습니다.
          요청 방법: 이메일 <b>privacy@paljago.co.kr</b> 또는 카카오톡 채널 <b>@paljago</b>. 영업일 5일 이내 처리합니다.
        </Section>
        <Section title="6. 개인정보 보호책임자">
          성명: 박무진 (대표이사) · 이메일: privacy@paljago.co.kr · 회사: 주식회사 유에이엠코리아텍.
          개인정보 침해로 인한 신고·상담은 개인정보보호위원회(privacy.go.kr · ☎ 182), 한국인터넷진흥원(privacy.kisa.or.kr · ☎ 118)에 문의하실 수 있습니다.
        </Section>
        <Section title="7. 14세 미만 아동의 개인정보 보호">
          본 서비스는 14세 미만 아동의 개인정보를 수집하지 않습니다. 입력 단계에서 생년월일 기준으로 자동 차단되며, 14세 미만으로 확인되는 경우 입력값은 즉시 폐기합니다.
        </Section>
        <Section title="8. 자동 수집 정보 (쿠키 및 분석 도구)">
          서비스 품질 측정을 위해 다음을 사용합니다. Google Analytics 4 · Microsoft Clarity(세션 리플레이는 키 입력·결제 정보 마스킹). 이용자는 브라우저 설정에서 쿠키를 거부할 수 있으나, 일부 기능이 제한될 수 있습니다.
        </Section>
        <Section title="9. 개인정보 보호 조치">
          <ul className="list-disc pl-5 space-y-1">
            <li>전송 구간 TLS 1.2 이상 암호화 (HTTPS 강제)</li>
            <li>결제 정보 회사 서버 비저장 (토스페이먼츠 위탁)</li>
            <li>관리자 접근 권한 최소화 및 접근 기록 보관</li>
            <li>AI 호출 시 식별 정보(이메일·이름·전화) 제외, 사주 8자·키워드만 전송</li>
          </ul>
        </Section>
        <Section title="10. 방침 개정">
          본 방침은 법령·서비스·이용형태 변경 시 개정될 수 있으며, 개정 시 적용일 7일 전부터 본 페이지에 공지합니다. 이용자에게 불리한 개정은 30일 전 공지합니다.
          개정 이력: v1.0(초안) — 2026-05-18 시행.
        </Section>
      </div>

      <div className="border-t border-hanji-deep pt-4 mt-6 text-xs text-ink-muted">
        문의: privacy@paljago.co.kr · 카카오톡 채널 @paljago
      </div>
    </article>
  );
}

function Section({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <div>
      <h2 className="serif text-base font-bold text-ink">{title}</h2>
      <div className="text-xs text-ink-soft mt-1 leading-relaxed">{children}</div>
    </div>
  );
}
