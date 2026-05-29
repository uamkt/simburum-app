/**
 * Solapi SMS 발신 클라이언트 (J-11, 2026-05-27)
 *
 * 사용 시점:
 *   1. 발급 완료 안내 SMS
 *   2. 만족도 수집 SMS (발급 24시간 후)
 *   3. 환불 접수·완료 SMS (24시간 약속)
 *
 * 발신번호 KISA 인증 필요 — 박 대표가 SOLAPI 콘솔에서 신청 후 발신번호 등록.
 * 등록 전에는 process.env.SOLAPI_FROM_PHONE 미설정 → 안전한 no-op 반환.
 *
 * ENV:
 *   SOLAPI_API_KEY
 *   SOLAPI_API_SECRET
 *   SOLAPI_FROM_PHONE   (E.164 형식 권장: +82-10-XXXX-XXXX)
 */

const SOLAPI_ENDPOINT = "https://api.solapi.com/messages/v4/send-many";

export interface SmsResult {
  ok: boolean;
  skipped?: boolean;
  reason?: string;
  groupId?: string;
}

interface SendArgs {
  to: string;      // 수신자 휴대전화 (010-XXXX-XXXX 또는 E.164)
  text: string;    // 본문 (최대 90바이트 SMS, 90+ LMS)
}

function isConfigured(): boolean {
  return Boolean(
    process.env.SOLAPI_API_KEY &&
    process.env.SOLAPI_API_SECRET &&
    process.env.SOLAPI_FROM_PHONE
  );
}

function hmacSignature(date: string, salt: string): string {
  // 동적 require — Edge 런타임 호환을 피하고 Node 런타임에서만 동작
  // (라우트에서 export const runtime = "nodejs" 설정 필요)
  // eslint-disable-next-line @typescript-eslint/no-require-imports
  const crypto = require("node:crypto") as typeof import("node:crypto");
  const data = date + salt;
  return crypto
    .createHmac("sha256", process.env.SOLAPI_API_SECRET!)
    .update(data)
    .digest("hex");
}

function buildAuthHeader(): string {
  const date = new Date().toISOString();
  const salt = Math.random().toString(36).slice(2, 14);
  const signature = hmacSignature(date, salt);
  return `HMAC-SHA256 ApiKey=${process.env.SOLAPI_API_KEY}, Date=${date}, Salt=${salt}, Signature=${signature}`;
}

async function send(args: SendArgs): Promise<SmsResult> {
  if (!isConfigured()) {
    return { ok: false, skipped: true, reason: "Solapi 미설정 — 발신번호 KISA 인증 대기" };
  }

  const body = {
    messages: [{
      to: args.to.replace(/[^0-9+]/g, ""),
      from: process.env.SOLAPI_FROM_PHONE!.replace(/[^0-9+]/g, ""),
      text: args.text
    }]
  };

  const resp = await fetch(SOLAPI_ENDPOINT, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      Authorization: buildAuthHeader()
    },
    body: JSON.stringify(body)
  });

  if (!resp.ok) {
    const errText = await resp.text().catch(() => "");
    return { ok: false, reason: `Solapi ${resp.status} — ${errText.slice(0, 200)}` };
  }

  const data = await resp.json().catch(() => ({} as any));
  return { ok: true, groupId: data?.groupId };
}

// ─────────────────────────────────────────────────────────────
// J-11 SMS 템플릿 — 환불 24시간 약속 + 발급 안내 + 만족도 수집
// ─────────────────────────────────────────────────────────────

export function smsIssued(args: { to: string; orderId: string; resultUrl: string }) {
  return send({
    to: args.to,
    text:
      `[心부름연구소] 정해 원장 결과지 발급 완료\n` +
      `발급번호: ${args.orderId}\n` +
      `결과지 보기: ${args.resultUrl}\n` +
      `만족도 3.5점 미만 자동 환불 — 환불 24시간 약속.`
  });
}

export function smsRefundReceived(args: { to: string; orderId: string }) {
  return send({
    to: args.to,
    text:
      `[心부름연구소] 환불 신청이 접수되었습니다.\n` +
      `발급번호: ${args.orderId}\n` +
      `정해 원장 환불 24시간 약속에 따라 24시간 이내 처리 결과를 안내드립니다.\n` +
      `문의: 카카오톡 @paljago`
  });
}

export function smsRefundCompleted(args: { to: string; orderId: string; amount: number }) {
  return send({
    to: args.to,
    text:
      `[心부름연구소] 환불 처리 완료\n` +
      `발급번호: ${args.orderId}\n` +
      `환불 금액: ${args.amount.toLocaleString("ko-KR")}원\n` +
      `카드사·PG사 정산 일정에 따라 1~5영업일 내 입금됩니다.`
  });
}

export function smsSatisfactionRequest(args: { to: string; orderId: string; formUrl: string }) {
  return send({
    to: args.to,
    text:
      `[心부름연구소] 정해 원장 결과지는 어떠셨습니까?\n` +
      `1분 만족도 평가에 참여해 주십시오: ${args.formUrl}\n` +
      `3.5점 미만은 정해 원장 직접 검토 후 자동 환불 안내드립니다.`
  });
}
