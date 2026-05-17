export const metadata = { title: "개인정보처리방침 — 팔자고" };

export default function Privacy() {
  return (
    <article className="pt-6 pb-12">
      <h1 className="serif text-2xl font-bold text-wine">개인정보처리방침 (v1.0 초안)</h1>
      <p className="text-xs text-ink-muted mt-2">
        본 방침은 옵션 ② DOCX §5 초안입니다. 변호사 검수 후 v1.1로 교체됩니다.
      </p>
      <div className="mt-6 space-y-4 text-sm leading-relaxed">
        <Section title="1. 수집 항목">
          이름, 이메일, 휴대폰, 생년월일, 출생시간, 성별, 결제정보, 접속 로그.
          ※ 카드번호·CVC는 토스페이먼츠가 저장하며, 팔자고 서버에 미저장.
        </Section>
        <Section title="2. 수집 목적">
          결제 처리·결과지 발송·환불·문의 응대·서비스 개선.
        </Section>
        <Section title="3. 보유 기간">
          전자상거래법에 따른 5년(계약·결제 기록) / 결과지 60일 / 접속로그 3개월.
        </Section>
        <Section title="4. 제3자 제공·위탁">
          토스페이먼츠(결제) · Vercel(호스팅, 미국) · Anthropic(AI, 미국, 사주 8자만 전송) · 카카오(알림톡).
        </Section>
        <Section title="5. 정보주체 권리">
          열람·정정·삭제·처리정지: privacy@paljago.co.kr
        </Section>
        <Section title="6. 책임자">
          박무진 (대표이사) · privacy@paljago.co.kr
        </Section>
        <Section title="7. 14세 미만">
          수집하지 않습니다. 생년월일 기준 자동 차단.
        </Section>
      </div>
    </article>
  );
}

function Section({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <div>
      <h2 className="serif text-base font-bold text-ink">{title}</h2>
      <p className="text-xs text-ink-soft mt-1 leading-relaxed">{children}</p>
    </div>
  );
}
