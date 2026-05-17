#!/usr/bin/env node
/**
 * Phase 8 배포 사전 점검 — 운영 ENV 완비도 + 빌드 무결성 검증
 *
 * 사용: node scripts/preflight.mjs [--env production|preview|local]
 * 종료 코드: 0 = 통과, 1 = 미흡 (vercel --prod 차단 권장)
 */

import { readFileSync, existsSync } from "fs";
import { execSync } from "child_process";
import path from "path";
import { fileURLToPath } from "url";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const root = path.resolve(__dirname, "..");

const target = (process.argv.find(a => a.startsWith("--env="))?.split("=")[1]) || "production";

const REQUIRED = {
  production: [
    "NEXT_PUBLIC_SITE_URL",
    "NEXT_PUBLIC_TOSS_CLIENT_KEY",
    "TOSS_SECRET_KEY",
    "ANTHROPIC_API_KEY",
    "ANTHROPIC_MODEL",
    "KV_REST_API_URL",
    "KV_REST_API_TOKEN"
  ],
  preview: [
    "NEXT_PUBLIC_TOSS_CLIENT_KEY",
    "TOSS_SECRET_KEY",
    "ANTHROPIC_API_KEY",
    "KV_REST_API_URL",
    "KV_REST_API_TOKEN"
  ],
  local: [
    "NEXT_PUBLIC_TOSS_CLIENT_KEY",
    "TOSS_SECRET_KEY",
    "ANTHROPIC_API_KEY",
    "KV_REST_API_URL",
    "KV_REST_API_TOKEN"
  ]
};

const OPTIONAL = ["TOSS_WEBHOOK_SECRET", "NEXT_PUBLIC_GA_ID", "NEXT_PUBLIC_CLARITY_ID", "KAKAO_API_KEY"];

let pass = 0, fail = 0, warn = 0;
const ok = (m) => { console.log("  ✅", m); pass++; };
const no = (m) => { console.log("  ❌", m); fail++; };
const wn = (m) => { console.log("  ⚠️ ", m); warn++; };

console.log(`\n=== 팔자고 Phase 8 Preflight (target: ${target}) ===\n`);

// 1) ENV 파일 로딩
console.log("[1] ENV 파일");
const envFile = target === "local" ? ".env.local" : `.env.${target}`;
const envPath = path.join(root, envFile);
let env = {};
if (existsSync(envPath)) {
  const lines = readFileSync(envPath, "utf-8").split("\n");
  for (const ln of lines) {
    const m = ln.match(/^([A-Z_][A-Z0-9_]*)=(.*)$/);
    if (m) env[m[1]] = m[2].replace(/^["']|["']$/g, "");
  }
  ok(`${envFile} 로드 (${Object.keys(env).length}개 키)`);
} else {
  no(`${envFile} 없음 — 'vercel env pull ${envFile} --environment=${target}' 권장`);
}

// 2) 필수 ENV 검증
console.log("\n[2] 필수 ENV");
for (const key of REQUIRED[target] || []) {
  const v = env[key];
  if (!v || v.trim() === "" || /placeholder|xxxxx/i.test(v)) {
    no(`${key} 미설정 또는 placeholder`);
  } else if (target === "production" && key.includes("TOSS") && v.startsWith("test_")) {
    wn(`${key} 가 test 키로 설정됨 — 운영은 live 키 권장`);
  } else {
    ok(`${key} = ${v.slice(0, 8)}…`);
  }
}

// 3) 선택 ENV
console.log("\n[3] 선택 ENV");
for (const key of OPTIONAL) {
  if (env[key] && env[key].trim() && !/placeholder|xxxxx/i.test(env[key])) {
    ok(`${key} 등록됨`);
  } else {
    wn(`${key} 미등록 (Phase 9에서 추가 권장)`);
  }
}

// 4) 보안 검증
console.log("\n[4] 보안");
if (env.TOSS_SECRET_KEY && env.TOSS_SECRET_KEY === env.NEXT_PUBLIC_TOSS_CLIENT_KEY) {
  no("TOSS_SECRET_KEY 와 NEXT_PUBLIC_TOSS_CLIENT_KEY 가 동일 — 즉시 분리!");
} else {
  ok("토스 secret/client 키 분리됨");
}
if (env.TOSS_SECRET_KEY && env.TOSS_SECRET_KEY.includes("test")) {
  wn("토스 키가 test 모드 — 운영 결제는 live 키 필수");
}

// 5) 빌드 무결성
console.log("\n[5] 빌드 무결성");
try {
  execSync("npm run typecheck", { cwd: root, stdio: "pipe" });
  ok("npm run typecheck 통과");
} catch (e) {
  no("npm run typecheck 실패");
}

if (existsSync(path.join(root, ".next/BUILD_ID"))) {
  ok(".next/BUILD_ID 존재 — 빌드 캐시 OK");
} else {
  wn(".next/BUILD_ID 없음 — 'npm run build' 먼저 실행 권장");
}

// 6) Vercel 연결
console.log("\n[6] Vercel 프로젝트");
if (existsSync(path.join(root, ".vercel/project.json"))) {
  ok(".vercel/project.json — Vercel 프로젝트 연결됨");
} else {
  wn(".vercel/project.json 없음 — 'npx vercel link' 먼저 실행");
}

// 7) 자산 검증
console.log("\n[7] 자산");
const assets = [
  "public/og-image.png",
  "public/characters/unni.svg",
  "public/characters/halmae.svg",
  "public/characters/saebyeok.svg"
];
for (const a of assets) {
  if (existsSync(path.join(root, a))) ok(a);
  else no(`${a} 누락`);
}

// 결과
console.log(`\n━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━`);
console.log(`  결과: ✅ ${pass} pass  ⚠️ ${warn} warn  ❌ ${fail} fail`);
console.log(`━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━`);

if (fail > 0) {
  console.log(`\n🚫 운영 배포 차단 권장. 위 ❌ 항목 해결 후 재실행.\n`);
  process.exit(1);
} else if (warn > 3) {
  console.log(`\n⚠️  경고 ${warn}건 — 검토 후 배포 진행.\n`);
  process.exit(0);
} else {
  console.log(`\n🎯 Phase 8 배포 진행 가능. 'npx vercel --prod' 다음 단계.\n`);
  process.exit(0);
}
