/**
 * 이용약관 게시 페이지
 * 본문은 옵션 ② 결제·환불·법무 DOCX §4의 14개 조항을 변호사 검수 후 v1.1로 게시.
 */

export const metadata = { title: "이용약관 — 팔자고" };

export default function Terms() {
  return (
    <article className="pt-6 pb-12 prose prose-sm max-w-none">
      <h1 className="serif text-2xl font-bold text-wine">이용약관 (v1.0 초안)</h1>
      <p className="text-xs text-ink-muted">
        본 약관은 옵션 ② DOCX §4의 14개 조항 초안입니다. 변호사 검수 완료 후 v1.1로 교체됩니다.
      </p>
      <p className="serif text-xs leading-relaxed mt-6">
        본 약관 본문은 별도 문서(<code>팔자고_v3_옵션②_결제법무.docx §4</code>)에 정리되어 있으며,
        변호사 검수 후 본 페이지에 v1.1 본문이 게시됩니다. 게시 전까지는 결제 화면에 첨부된 청약철회 안내를 우선 참조해 주세요.
      </p>
      <p className="text-xs mt-4">문의: help@paljago.co.kr · 카카오톡 채널 @paljago</p>
    </article>
  );
}
