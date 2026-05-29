export const metadata = { title: "환불·청약철회 — 心부름연구소" };

export default function Refund() {
  return (
    <article className="pt-6 pb-12">
      <header className="border-b border-hanji-deep pb-4">
        <h1 className="serif text-2xl font-bold text-wine">환불·청약철회 안내</h1>
        <p className="text-[10px] text-wine mt-1 font-medium">⚠ v1.0 초안 · 변호사 검수 전 · 시행일 2026-05-18</p>
      </header>

      <div className="mt-6 space-y-4 text-sm">
        {/* J-11 환불 24시간 약속 (2026-05-27) */}
        <div className="rounded-xl bg-wine/10 p-4 border border-wine/30">
          <div className="serif font-bold text-wine text-center tracking-wide">정해 원장 환불 24시간 약속</div>
          <p className="text-xs text-ink-soft text-center mt-2 leading-relaxed">
            환불 신청 접수 후 <b>24시간 이내</b> 처리 + 처리 완료 SMS 자동 발송.<br/>
            만족도 3.5점 미만 평가 시 정해 원장 자동 환불 검토.
          </p>
        </div>

        <div className="rounded-xl bg-hanji-soft p-4 border border-gold/40">
          <h2 className="serif font-bold text-wine">3단 환불 정책</h2>
          <ol className="list-decimal pl-5 mt-3 space-y-2 leading-relaxed">
            <li><b>발급 전 청약철회</b> — 결과지 발급 클릭 전 7일 이내: <b>100% 환불</b></li>
            <li><b>만족도 자동 환불</b> — 발급 후 ★★ 이하 평가 시: <b>50% 환불</b> (내부 정책 보강, 7일 이내 신청)</li>
            <li><b>발급 후 청약철회 제한</b> — ★★★ 이상 평가 시: 청약철회 불가 (전자상거래법 §17 ② 5호)</li>
          </ol>
        </div>

        <div>
          <h2 className="serif font-bold text-ink">신청 방법</h2>
          <ul className="mt-2 space-y-1 text-xs leading-relaxed">
            <li>· 카카오톡 채널 <b>@paljago</b> (영업일 1일 내 확인)</li>
            <li>· 이메일 <b>help@paljago.co.kr</b> (영업일 2일 내 확인)</li>
          </ul>
        </div>

        <div>
          <h2 className="serif font-bold text-ink">처리 시간 — 24시간 약속</h2>
          <ul className="mt-2 space-y-1 text-xs leading-relaxed">
            <li>· <b>접수 처리</b>: 24시간 이내 정해 원장 직접 확인 + SMS 안내 발송</li>
            <li>· 카드 결제: 心부름연구소 측 처리 24시간 + 카드사 영업일 3~5일</li>
            <li>· 카카오페이·네이버페이·토스페이: 心부름연구소 측 처리 24시간 + PG 영업일 1~3일</li>
            <li>· 가상계좌: 입금자 계좌 등록 후 1일</li>
          </ul>
        </div>

        <div className="rounded-xl bg-wine/10 p-4 border border-wine/30 text-xs">
          ※ Premium 부적 키링은 배송 시작 전 100% 환불, 배송 시작 후에는 굿즈 단가(약 2,500원) 차감 후 환불됩니다.
        </div>

        <div>
          <h2 className="serif font-bold text-ink">법적 근거 및 분쟁 해결</h2>
          <ul className="mt-2 space-y-1 text-xs leading-relaxed text-ink-soft">
            <li>· 전자상거래 등에서의 소비자보호에 관한 법률 §17 (청약철회) · §18 (효과)</li>
            <li>· 디지털 콘텐츠는 §17 ② 5호에 따라 제공 개시 후 청약철회가 제한될 수 있으며, 본 서비스는 결과지 발급 시점을 제공 개시 시점으로 봅니다.</li>
            <li>· 분쟁 발생 시 한국소비자원(1372 · kca.go.kr) 또는 전자거래분쟁조정위원회(ecmc.or.kr)를 통한 조정을 신청하실 수 있습니다.</li>
          </ul>
        </div>
      </div>

      <div className="border-t border-hanji-deep pt-4 mt-6 text-xs text-ink-muted">
        문의: help@paljago.co.kr · 카카오톡 채널 @paljago
      </div>
    </article>
  );
}
