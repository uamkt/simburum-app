"use client";

import { useRouter } from "next/navigation";
import { useState } from "react";

type Tier = "Light" | "Standard" | "Premium";

export default function InputPage() {
  const router = useRouter();
  const [year, setYear] = useState<string>("");
  const [month, setMonth] = useState<string>("");
  const [day, setDay] = useState<string>("");
  const [hour, setHour] = useState<string>("12");
  const [email, setEmail] = useState<string>("");
  const [phone, setPhone] = useState<string>("");
  const [keyword, setKeyword] = useState<string>("");
  const [tier, setTier] = useState<Tier>("Standard");
  const [agreed, setAgreed] = useState(false);
  const [loading, setLoading] = useState(false);
  const [err, setErr] = useState<string | null>(null);

  async function submit() {
    setErr(null);
    if (!year || !month || !day || !email) { setErr("필수 항목을 모두 채워주세요."); return; }
    if (!agreed) { setErr("청약철회 제한 안내에 동의해주세요."); return; }
    setLoading(true);
    try {
      const res = await fetch("/api/saju", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          year: Number(year), month: Number(month), day: Number(day),
          hour: Number(hour), gender: "F",
          email, phone, tier, userKeyword: keyword || undefined
        })
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || "입력 오류");
      router.push(`/payment?orderId=${data.orderId}&amount=${data.amount}&tier=${data.tier}`);
    } catch (e: any) {
      setErr(e.message);
      setLoading(false);
    }
  }

  return (
    <div className="pt-6 pb-12 space-y-6">
      <header className="text-center">
        <div className="serif text-3xl font-bold text-wine">心부름연구소</div>
        <p className="text-xs text-ink-muted mt-1">사주 8자를 입력해주세요</p>
      </header>

      <div className="space-y-4">
        <Field label="태어난 해 (양력)">
          <input value={year} onChange={e=>setYear(e.target.value)} type="number" min="1900" max="2100"
            placeholder="예: 1987"
            className="w-full px-4 py-3 rounded-xl border border-hanji-deep bg-white/90 focus:border-wine outline-none" />
        </Field>
        <div className="grid grid-cols-2 gap-3">
          <Field label="월">
            <input value={month} onChange={e=>setMonth(e.target.value)} type="number" min="1" max="12"
              className="w-full px-4 py-3 rounded-xl border border-hanji-deep bg-white/90 focus:border-wine outline-none" />
          </Field>
          <Field label="일">
            <input value={day} onChange={e=>setDay(e.target.value)} type="number" min="1" max="31"
              className="w-full px-4 py-3 rounded-xl border border-hanji-deep bg-white/90 focus:border-wine outline-none" />
          </Field>
        </div>
        <Field label="태어난 시 (24시간제, 모르시면 12)">
          <select value={hour} onChange={e=>setHour(e.target.value)}
            className="w-full px-4 py-3 rounded-xl border border-hanji-deep bg-white/90 focus:border-wine outline-none">
            {Array.from({length:24}).map((_,i)=>(<option key={i} value={i}>{String(i).padStart(2,"0")}시</option>))}
          </select>
        </Field>

        <Field label="이메일 (결과지 발송용)">
          <input value={email} onChange={e=>setEmail(e.target.value)} type="email"
            placeholder="ex@example.com"
            className="w-full px-4 py-3 rounded-xl border border-hanji-deep bg-white/90 focus:border-wine outline-none" />
        </Field>

        <Field label="휴대폰 (선택, 카톡 알림용)">
          <input value={phone} onChange={e=>setPhone(e.target.value)} type="tel" placeholder="010-XXXX-XXXX"
            className="w-full px-4 py-3 rounded-xl border border-hanji-deep bg-white/90 focus:border-wine outline-none" />
        </Field>

        <Field label="요즘 자주 떠오르는 단어 (선택, 한 단어)">
          <input value={keyword} onChange={e=>setKeyword(e.target.value)} type="text" maxLength={20}
            placeholder="예: 이직 / 엄마 / 잠"
            className="w-full px-4 py-3 rounded-xl border border-hanji-deep bg-white/90 focus:border-wine outline-none" />
        </Field>
      </div>

      <div>
        <div className="text-xs text-ink-muted mb-2">티어 선택</div>
        <div className="space-y-2">
          {(["Light","Standard","Premium"] as const).map(t => (
            <button key={t} onClick={()=>setTier(t)}
              className={`w-full text-left px-4 py-3 rounded-xl border ${tier===t ? "border-wine bg-hanji-soft" : "border-hanji-deep bg-white/70"}`}>
              <div className="flex justify-between items-baseline">
                <span className="serif font-bold">{t}</span>
                <span className="serif text-wine font-bold">
                  {t==="Light"?"4,900":t==="Standard"?"12,900":"24,900"}<span className="text-xs ml-1">원</span>
                </span>
              </div>
              <div className="text-[11px] text-ink-soft mt-1">
                {t==="Light"?"오늘의 이성운 1축":t==="Standard"?"3개월 흐름 3축 + 카톡 7일":"1년 캘린더 5축 + 부적 키링"}
              </div>
            </button>
          ))}
        </div>
      </div>

      <div className="rounded-xl bg-hanji-soft p-4 border border-gold/40 text-xs leading-relaxed">
        <div className="serif font-bold text-wine mb-2">[ 청약철회 제한 안내 ]</div>
        <ul className="space-y-1 text-ink">
          <li>· 결과지 발급 클릭 전 7일 이내: 100% 환불 가능</li>
          <li>· 결과지 발급 후: 청약철회 불가 (만족도 ★★ 이하 시 50% 환불 안내)</li>
          <li>· Premium 부적 키링: 배송 시작 전 100% / 후 굿즈 단가 차감</li>
        </ul>
        <label className="flex items-center gap-2 mt-3 cursor-pointer">
          <input type="checkbox" checked={agreed} onChange={e=>setAgreed(e.target.checked)} />
          <span className="text-wine font-medium">위 내용에 동의합니다</span>
        </label>
      </div>

      {err && <p className="text-sm text-wine">{err}</p>}

      <button disabled={loading} onClick={submit}
        className="w-full wine-grad text-white font-medium py-4 rounded-xl shadow-lg disabled:opacity-50">
        {loading ? "사주 풀이 준비 중…" : "결제로 →"}
      </button>
    </div>
  );
}

function Field({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <div>
      <div className="text-xs text-ink-muted mb-1">{label}</div>
      {children}
    </div>
  );
}
