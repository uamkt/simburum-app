/**
 * 이용약관 (v1.0 초안)
 * 옵션 ② 결제·환불·법무 DOCX §4의 14개 조항 표준 초안.
 * 변호사 검수 후 v1.1로 교체.
 */

export const metadata = { title: "이용약관 — 心부름연구소" };

export default function Terms() {
  return (
    <article className="pt-6 pb-12">
      <header className="border-b border-hanji-deep pb-4">
        <h1 className="serif text-2xl font-bold text-wine">이용약관</h1>
        <p className="text-[10px] text-wine mt-1 font-medium">⚠ v1.0 초안 · 변호사 검수 전 · 시행일 2026-05-18</p>
      </header>

      <div className="mt-6 space-y-5 text-sm leading-relaxed">
        <Article n={1} title="목적">
          본 약관은 주식회사 유에이엠코리아텍(이하 &quot;회사&quot;)이 운영하는 &quot;心부름연구소&quot;(simburum.kr · simburum.com,
          이하 &quot;서비스&quot;)의 이용과 관련하여 회사와 이용자의 권리·의무 및 책임사항을 규정함을 목적으로 합니다.
        </Article>

        <Article n={2} title="용어의 정의">
          <ul className="list-disc pl-5 space-y-1 text-xs">
            <li>&quot;이용자&quot;란 본 약관에 따라 서비스를 이용하는 자를 말합니다.</li>
            <li>&quot;콘텐츠&quot;란 사주 8자 입력을 기반으로 AI가 생성하는 5축 결과지·캘린더·텍스트·이미지를 말합니다.</li>
            <li>&quot;결과지 발급&quot;이란 결제 완료 후 콘텐츠가 화면에 표시·저장된 시점을 말합니다.</li>
            <li>&quot;굿즈&quot;란 Premium 티어에 포함되는 부적 키링 등 유체물을 말합니다.</li>
          </ul>
        </Article>

        <Article n={3} title="약관의 게시 및 개정">
          본 약관은 서비스 화면 또는 연결화면에 게시합니다. 회사는 관련 법령을 위반하지 않는 범위에서 본 약관을 개정할 수 있으며,
          개정 시 적용일자 및 사유를 명시하여 적용일 7일 전부터 공지합니다. 이용자에게 불리한 개정은 30일 전 공지합니다.
        </Article>

        <Article n={4} title="서비스의 제공">
          회사는 다음 콘텐츠를 제공합니다.
          <ul className="list-disc pl-5 mt-1 space-y-1 text-xs">
            <li>Light(4,900원): 끌리는 이성 패턴 1축</li>
            <li>Standard(12,900원): 1축 + 현재 인연·새 인연 시기·자존감 액션·위로 클로징 (3축 + 보조)</li>
            <li>Premium(24,900원): 5축 전체 + 12개월 인연 캘린더 + 부적 키링 1개(200개 한정 굿즈)</li>
          </ul>
          서비스는 연중무휴 24시간 제공함을 원칙으로 하되, 시스템 점검·장애·천재지변 등 부득이한 사유 시 일시 중단될 수 있습니다.
        </Article>

        <Article n={5} title="비회원 결제 및 이용">
          본 서비스는 별도 회원가입 없이 사주 정보·이메일 입력 및 결제로 이용 가능합니다. 입력한 정보는 결과지 발송·환불 처리 목적으로만 사용됩니다.
        </Article>

        <Article n={6} title="이용자의 의무">
          <ul className="list-disc pl-5 space-y-1 text-xs">
            <li>이용자는 정확한 정보를 입력해야 하며, 타인의 정보를 무단 입력해서는 안 됩니다.</li>
            <li>결과지·이미지·텍스트의 무단 복제·배포·상업적 이용은 금지됩니다.</li>
            <li>서비스를 이용한 자해·타해·범죄 행위에 사용해서는 안 됩니다.</li>
          </ul>
        </Article>

        <Article n={7} title="회사의 의무">
          회사는 관련 법령·본 약관이 정하는 권리행사 및 의무를 준수하며, 안정적인 서비스 제공을 위해 최선을 다합니다.
          이용자의 개인정보를 본 서비스의 개인정보처리방침에 따라 보호합니다.
        </Article>

        <Article n={8} title="결제 및 가격">
          결제는 토스페이먼츠를 통해 처리되며, 카드·계좌이체·간편결제(카카오페이·네이버페이·토스페이)·가상계좌를 지원합니다.
          카드번호·CVC 등 결제수단 정보는 토스페이먼츠가 보관하며, 회사 서버에는 저장하지 않습니다.
        </Article>

        <Article n={9} title="청약철회 및 환불">
          전자상거래법 §17 및 본 서비스 환불 정책에 따릅니다. 자세한 사항은 <a href="/refund" className="text-wine underline">환불·청약철회 안내</a> 페이지를 참조하세요.
          요약: <b>결과지 발급 전 7일 이내 100% 환불</b> · 만족도 ★★ 이하 시 50% 환불 · 발급 후 ★★★ 이상은 청약철회 제한.
        </Article>

        <Article n={10} title="콘텐츠의 성격 및 면책">
          본 서비스가 제공하는 콘텐츠는 <b>오락·자기성찰·정서지지를 목적으로 하는 디지털 콘텐츠</b>이며, 다음에 해당하지 않습니다.
          <ul className="list-disc pl-5 mt-1 space-y-1 text-xs">
            <li>의학·심리치료·정신과적 진단 또는 처방의 대체</li>
            <li>법률·세무·결혼·이혼 결정의 근거</li>
            <li>특정 인물·상대방에 대한 단정적 평가</li>
          </ul>
          이용자는 위 사항을 인지하고 이용하며, 회사는 콘텐츠에 근거한 이용자의 결정·행위로 발생한 손해에 대해 책임지지 않습니다.
        </Article>

        <Article n={11} title="안전 안내 (자해·우울 시그널)">
          회사는 이용자 입력 텍스트에서 우울·자해·죽음 관련 표현을 감지한 경우, 결과지 첫 화면에 <b>1393 자살예방상담전화(24시간 무료)</b> 안내를 우선 배치합니다.
          본 서비스는 응급 상담 기능을 제공하지 않으므로, 위기 상황 시 즉시 1393 또는 119에 연락해 주시기 바랍니다.
        </Article>

        <Article n={12} title="지식재산권">
          서비스에 포함된 텍스트·이미지·캐릭터(언니·할매·새벽)·디자인·코드의 저작권은 회사에 귀속됩니다.
          이용자가 결제로 발급받은 개인 결과지는 비상업적 개인 열람·SNS 공유 범위에서 자유롭게 사용할 수 있습니다.
        </Article>

        <Article n={13} title="14세 미만 이용 제한">
          본 서비스는 14세 미만의 결제·이용을 제한합니다. 입력 단계에서 생년월일을 기준으로 자동 차단됩니다.
        </Article>

        <Article n={14} title="준거법 및 관할">
          본 약관 및 서비스 이용에 관한 분쟁은 대한민국 법령을 준거법으로 하며, 회사 본점 소재지를 관할하는 법원을 1심 합의관할 법원으로 합니다.
          분쟁 발생 시 양 당사자는 신의성실 원칙에 따라 합의로 해결하도록 노력합니다.
        </Article>

        <div className="border-t border-hanji-deep pt-4 mt-6 text-xs text-ink-muted leading-relaxed">
          <p>부칙: 본 약관 v1.0(초안)은 2026-05-18부터 시행합니다. 변호사 검수 완료 후 v1.1을 게시하며, 개정 사항은 본 페이지 상단에 변경 이력으로 명시합니다.</p>
          <p className="mt-2">문의: help@simburum.kr · 카카오톡 채널 @paljago</p>
        </div>
      </div>
    </article>
  );
}

function Article({ n, title, children }: { n: number; title: string; children: React.ReactNode }) {
  return (
    <section>
      <h2 className="serif font-bold text-ink">제{n}조 ({title})</h2>
      <div className="text-xs text-ink-soft mt-1 leading-relaxed">{children}</div>
    </section>
  );
}
