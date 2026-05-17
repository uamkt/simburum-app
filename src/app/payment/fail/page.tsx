"use client";

import { Suspense } from "react";
import { useSearchParams } from "next/navigation";
import Link from "next/link";

function FailInner() {
  const params = useSearchParams();
  const code = params.get("code");
  const message = params.get("message") || "결제가 취소되었습니다";
  return (
    <div className="pt-24 text-center space-y-4 px-4">
      <div className="serif text-3xl text-wine">결제 실패</div>
      <p className="text-sm text-ink-soft">{message}</p>
      {code && <p className="text-[10px] text-ink-muted">코드: {code}</p>}
      <Link href="/" className="inline-block mt-6 px-6 py-3 rounded-full border border-wine text-wine">처음으로</Link>
    </div>
  );
}

export default function Fail() {
  return (
    <Suspense fallback={<div className="pt-24 text-center text-sm text-ink-soft">불러오는 중…</div>}>
      <FailInner />
    </Suspense>
  );
}
