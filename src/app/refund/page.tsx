export const metadata = { title: "환불·청약철회 — 팔자고" };

export default function Refund() {
  return (
    <article className="pt-6 pb-12">
      <h1 className="serif text-2xl font-bold text-wine">환불·청약철회 안내</h1>
      <p className="text-xs text-ink-muted mt-2">옵션 ② DOCX §6 기반 · 2026-05-17 시행</p>

      <div className="mt-6 space-y-4 text-sm">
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
          <h2 className="serif font-bold text-ink">처리 시간</h2>
          <ul className="mt-2 space-y-1 text-xs leading-relaxed">
            <li>· 카드 결제: 영업일 3~5일</li>
            <li>· 카카오페이·네이버페이·토스페이: 영업일 1~3일</li>
            <li>· 가상계좌: 입금자 계좌 등록 후 1일</li>
          </ul>
        </div>

        <div className="rounded-xl bg-wine/10 p-4 border border-wine/30 text-xs">
          ※ Premium 부적 키링은 배송 시작 전 100% 환불, 배송 시작 후에는 굿즈 단가(약 2,500원) 차감 후 환불됩니다.
        </div>
      </div>
    </article>
  );
}
