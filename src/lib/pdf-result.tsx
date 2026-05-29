/**
 * 心부름연구소 결과지 A4 PDF — 정해 원장(井海) 인장 결과지
 *
 * v4 발주서 §5 직계:
 *   - A4 (210 × 297 mm), 여백 상하 20 / 좌우 18
 *   - 300dpi 환산 2480 × 3508
 *   - Light 1p / Standard 3p / Premium 5p + 캘린더 1p
 *   - 자색 #4A2C5A 헤딩·인장
 *   - Noto Serif KR (한자·한글 동시 지원)
 *
 * 사용: const buffer = await renderToBuffer(<PaljagoResultPDF order={...} />);
 */

import React from "react";
import { Document, Page, Text, View, StyleSheet, Font } from "@react-pdf/renderer";
import type { OrderRecord } from "./db";

// ── 폰트 등록 (모듈 최상위 1회) ──
Font.register({
  family: "NotoSerifKR",
  fonts: [
    { src: "https://cdn.jsdelivr.net/gh/notofonts/noto-cjk@main/Serif/SubsetOTF/KR/NotoSerifKR-Regular.otf", fontWeight: 400 },
    { src: "https://cdn.jsdelivr.net/gh/notofonts/noto-cjk@main/Serif/SubsetOTF/KR/NotoSerifKR-Bold.otf", fontWeight: 700 }
  ]
});

// ── 색상 토큰 (v4 §5.1·§9.3) ──
const COLOR = {
  jaun: "#4A2C5A",      // 자운 자색
  gold: "#D4A574",      // 한지 금
  hanjiBg: "#FCF6E9",   // 한지 크림
  hanjiLine: "#E8DEC5",
  walnut: "#6B4423",
  ink: "#1A1318",
  inkSoft: "#555055",
  inkMuted: "#8A8275"
} as const;

const styles = StyleSheet.create({
  page: {
    backgroundColor: COLOR.hanjiBg,
    fontFamily: "NotoSerifKR",
    paddingTop: 56,    // 20mm @ 72dpi 환산
    paddingBottom: 56,
    paddingHorizontal: 50, // 18mm
    fontSize: 10,
    color: COLOR.ink,
    lineHeight: 1.6
  },
  // 표지
  coverWrap: { flex: 1, alignItems: "center", justifyContent: "center" },
  coverBrandSmall: { fontSize: 12, color: COLOR.jaun, letterSpacing: 4, marginBottom: 8 },
  coverTitle: { fontSize: 40, fontWeight: 700, color: COLOR.jaun, marginBottom: 16 },
  coverSub: { fontSize: 14, color: COLOR.inkSoft, marginBottom: 40, fontWeight: 400 },
  coverHeadline: { fontSize: 22, fontWeight: 700, color: COLOR.ink, textAlign: "center", marginBottom: 40, paddingHorizontal: 40, lineHeight: 1.5 },
  coverInfoBox: { width: "70%", borderTop: `1px solid ${COLOR.gold}`, borderBottom: `1px solid ${COLOR.gold}`, paddingVertical: 16, marginTop: 20 },
  coverInfoRow: { flexDirection: "row", justifyContent: "space-between", paddingHorizontal: 16, marginBottom: 6 },
  coverInfoLabel: { fontSize: 9, color: COLOR.inkMuted, letterSpacing: 2 },
  coverInfoValue: { fontSize: 10, color: COLOR.ink, fontWeight: 700 },
  coverIssuer: { fontSize: 11, color: COLOR.jaun, marginTop: 36, letterSpacing: 2, fontWeight: 400 },
  // J-8 정통 IP 출처 박스 (2026-05-27)
  coverSources: { fontSize: 9, color: COLOR.inkSoft, marginTop: 14, letterSpacing: 1.5, paddingHorizontal: 16, paddingVertical: 8, borderWidth: 1, borderColor: COLOR.gold, borderRadius: 4, textAlign: "center" },
  // J-5 AI 표기 (2026-05-27)
  coverAiNote: { fontSize: 8, color: COLOR.inkMuted, marginTop: 10, paddingHorizontal: 40, lineHeight: 1.5, textAlign: "center" },
  coverSeal: { marginTop: 16, width: 60, height: 60, borderWidth: 2, borderColor: COLOR.jaun, borderRadius: 30, alignItems: "center", justifyContent: "center", transform: "rotate(6deg)" },
  coverSealText: { fontSize: 16, color: COLOR.jaun, fontWeight: 700 },

  // 일반 페이지 헤더
  pageHeader: { flexDirection: "row", justifyContent: "space-between", alignItems: "baseline", marginBottom: 16, paddingBottom: 8, borderBottom: `1px solid ${COLOR.hanjiLine}` },
  pageHeaderBrand: { fontSize: 9, color: COLOR.jaun, letterSpacing: 2 },
  pageHeaderInfo: { fontSize: 8, color: COLOR.inkMuted },

  // 사주 8자 표
  pillarRow: { flexDirection: "row", marginVertical: 12, gap: 6 },
  pillarCell: { flex: 1, padding: 10, borderRadius: 6, alignItems: "center", backgroundColor: "#FFFFFF80", border: `1px solid ${COLOR.hanjiLine}` },
  pillarCellDay: { backgroundColor: COLOR.jaun, borderColor: COLOR.jaun },
  pillarLabel: { fontSize: 8, color: COLOR.inkMuted, marginBottom: 4 },
  pillarLabelDay: { fontSize: 8, color: COLOR.hanjiBg, marginBottom: 4 },
  pillarHanja: { fontSize: 22, fontWeight: 700, color: COLOR.ink },
  pillarHanjaDay: { fontSize: 22, fontWeight: 700, color: COLOR.hanjiBg },
  pillarKo: { fontSize: 9, marginTop: 2, color: COLOR.inkSoft },
  pillarKoDay: { fontSize: 9, marginTop: 2, color: COLOR.hanjiBg },

  // 오행 분포
  elementsRow: { flexDirection: "row", justifyContent: "space-around", marginVertical: 12, paddingVertical: 8, backgroundColor: "#FFFFFF60", borderRadius: 6 },
  elementCell: { alignItems: "center" },
  elementPercent: { fontSize: 14, fontWeight: 700, color: COLOR.jaun },
  elementLabel: { fontSize: 8, color: COLOR.inkSoft, marginTop: 2 },

  // 축 섹션
  axisSection: { marginBottom: 18 },
  axisTitle: { fontSize: 14, fontWeight: 700, color: COLOR.jaun, marginBottom: 8, paddingLeft: 8, borderLeft: `3px solid ${COLOR.jaun}` },
  axisLine: { fontSize: 10, color: COLOR.ink, marginBottom: 6, lineHeight: 1.7 },
  axisActionItem: { fontSize: 9, color: COLOR.ink, marginBottom: 4, paddingLeft: 8 },

  // 캘린더
  calendarGrid: { flexDirection: "row", flexWrap: "wrap", gap: 6, marginTop: 8 },
  calendarCell: { width: "30%", padding: 8, borderRadius: 4, border: `1px solid ${COLOR.hanjiLine}`, backgroundColor: "#FFFFFF60" },
  calendarCellStar: { borderColor: COLOR.jaun, backgroundColor: "#F1E8F5" },
  calendarMonth: { fontSize: 11, fontWeight: 700, color: COLOR.jaun, marginBottom: 2 },
  calendarKeyword: { fontSize: 9, color: COLOR.ink, marginBottom: 2 },
  calendarComment: { fontSize: 7, color: COLOR.inkSoft, lineHeight: 1.4 },

  // 자살예방 박스
  safetyBox: { marginTop: 12, padding: 10, border: `1px solid ${COLOR.jaun}`, borderRadius: 6, backgroundColor: "#F1E8F580" },
  safetyTitle: { fontSize: 10, fontWeight: 700, color: COLOR.jaun, marginBottom: 4 },
  safetyText: { fontSize: 8, color: COLOR.inkSoft, lineHeight: 1.5 },

  // 발급 마무리 페이지 (v4.1 §4 권장 — 모든 티어 마지막 페이지 권위 강화)
  issuanceWrap: { flex: 1, alignItems: "center", justifyContent: "center", paddingVertical: 40 },
  issuanceTitle: { fontSize: 16, color: COLOR.jaun, letterSpacing: 4, marginBottom: 24, fontWeight: 700 },
  issuanceSealBig: { width: 80, height: 80, borderWidth: 2.5, borderColor: COLOR.jaun, borderRadius: 40, alignItems: "center", justifyContent: "center", transform: "rotate(6deg)", backgroundColor: "#F1E8F540" },
  issuanceSealBigText: { fontSize: 22, color: COLOR.jaun, fontWeight: 700 },
  issuanceSign: { marginTop: 32, alignItems: "center" },
  issuanceSignBox: { width: 240, height: 80, borderBottom: `1px solid ${COLOR.gold}`, alignItems: "center", justifyContent: "flex-end", paddingBottom: 6 },
  // ★ 2026-05-26 italic 제거 — NotoSerifKR italic 미지원 (테무진 라운드 4 학습 사전 차단). letterSpacing 1로 미세 강조.
  issuanceSignPlaceholder: { fontSize: 9, color: COLOR.inkMuted, letterSpacing: 1 },
  issuanceSignLabel: { fontSize: 10, color: COLOR.ink, marginTop: 8, letterSpacing: 2 },
  issuanceIssuer: { fontSize: 14, fontWeight: 700, color: COLOR.jaun, marginTop: 24, letterSpacing: 3 },
  issuanceBackground: { fontSize: 10, color: COLOR.inkSoft, marginTop: 6 },
  issuanceLegal: { marginTop: 36, padding: 14, borderTop: `1px solid ${COLOR.hanjiLine}`, borderBottom: `1px solid ${COLOR.hanjiLine}`, width: "85%" },
  issuanceLegalTitle: { fontSize: 9, fontWeight: 700, color: COLOR.jaun, marginBottom: 6, letterSpacing: 2 },
  issuanceLegalText: { fontSize: 8, color: COLOR.inkSoft, lineHeight: 1.6 },

  // 푸터
  footer: { position: "absolute", bottom: 24, left: 50, right: 50, flexDirection: "row", justifyContent: "space-between", fontSize: 7, color: COLOR.inkMuted },
  footerSeal: { fontSize: 8, color: COLOR.jaun, fontWeight: 700, letterSpacing: 1 }
});

const FOOTER_LEGAL = "본 콘텐츠는 오락·자기성찰·정서지지 목적이며, 의학·법률·결혼/이혼 결정의 근거가 아닙니다.";

function PageFooter({ orderId }: { orderId: string }) {
  return (
    <View style={styles.footer} fixed>
      <Text>{FOOTER_LEGAL}</Text>
      <Text style={styles.footerSeal}>井海 · No. {orderId}</Text>
    </View>
  );
}

export function PaljagoResultPDF({ order }: { order: OrderRecord }) {
  const i = order.interpretation!;
  const s = order.saju;
  const issuedDate = new Date(order.issuedAt!).toLocaleDateString("ko-KR");
  const ax: any = i.axes || {};
  const calendar = i.calendar12 || [];
  const isStar = (m: string) => m.startsWith("6월") || m.startsWith("12월");

  return (
    <Document title={`心부름연구소 결과지 ${order.orderId}`} author="정해 원장 (井海)">
      {/* ───── 1p: 표지 ───── */}
      <Page size="A4" style={styles.page}>
        <View style={styles.coverWrap}>
          <Text style={styles.coverBrandSmall}>八字考 · PAL-JA-GO</Text>
          <Text style={styles.coverTitle}>心부름연구소 명리상담 결과지</Text>
          <Text style={styles.coverSub}>&ldquo;환속한 승려의 시선으로 사주를 봅니다.&rdquo;</Text>
          <Text style={styles.coverHeadline}>{i.headline}</Text>
          <View style={styles.coverInfoBox}>
            <View style={styles.coverInfoRow}><Text style={styles.coverInfoLabel}>발 급 번 호</Text><Text style={styles.coverInfoValue}>{order.orderId}</Text></View>
            <View style={styles.coverInfoRow}><Text style={styles.coverInfoLabel}>발 급 일</Text><Text style={styles.coverInfoValue}>{issuedDate}</Text></View>
            <View style={styles.coverInfoRow}><Text style={styles.coverInfoLabel}>티     어</Text><Text style={styles.coverInfoValue}>{order.tier}</Text></View>
            <View style={styles.coverInfoRow}><Text style={styles.coverInfoLabel}>발 급 자</Text><Text style={styles.coverInfoValue}>정해 원장 (井海)</Text></View>
          </View>
          <Text style={styles.coverIssuer}>정해(井海) — 동국대 불교학과 · 환속 후 명리상담</Text>
          {/* J-8 정통 IP 출처 박스 (2026-05-27) */}
          <Text style={styles.coverSources}>IP 출처: 자평진전(子平眞詮) · 적천수(滴天髓) · 궁통보감(窮通寶鑑)</Text>
          {/* J-5 AI 표기 (2026-05-27) */}
          <Text style={styles.coverAiNote}>본 결과지는 정해 원장의 자평진전 분석 모델을 AI 도구로 정리한 것이며, 최종 풀이는 정해 원장이 직접 검수합니다.</Text>
          <View style={styles.coverSeal}>
            <Text style={styles.coverSealText}>井海</Text>
          </View>
        </View>
        <PageFooter orderId={order.orderId} />
      </Page>

      {/* ───── 2p: 사주 8자 + 오행 + 1축 ───── */}
      <Page size="A4" style={styles.page}>
        <View style={styles.pageHeader}>
          <Text style={styles.pageHeaderBrand}>心부름연구소 · 八字考</Text>
          <Text style={styles.pageHeaderInfo}>{order.tier} · {issuedDate}</Text>
        </View>

        <Text style={styles.axisTitle}>사주 8자 (四柱八字)</Text>
        <View style={styles.pillarRow}>
          {[s.year, s.month, s.day, s.hour].map((p, idx) => {
            const isDay = idx === 2;
            return (
              <View key={idx} style={[styles.pillarCell, isDay ? styles.pillarCellDay : {}]}>
                <Text style={isDay ? styles.pillarLabelDay : styles.pillarLabel}>{["年柱", "月柱", "日柱(나)", "時柱"][idx]}</Text>
                <Text style={isDay ? styles.pillarHanjaDay : styles.pillarHanja}>{p.hanja}</Text>
                <Text style={isDay ? styles.pillarKoDay : styles.pillarKo}>{p.ko}</Text>
              </View>
            );
          })}
        </View>

        <Text style={styles.axisTitle}>오행 분포 (五行)</Text>
        <View style={styles.elementsRow}>
          {(["목", "화", "토", "금", "수"] as const).map(k => (
            <View key={k} style={styles.elementCell}>
              <Text style={styles.elementPercent}>{s.elementPercent[k]}%</Text>
              <Text style={styles.elementLabel}>{k}</Text>
            </View>
          ))}
        </View>

        {ax.axis1_attraction && (
          <View style={styles.axisSection}>
            <Text style={styles.axisTitle}>1. {ax.axis1_attraction.title}</Text>
            {ax.axis1_attraction.lines.map((ln: string, idx: number) => (
              <Text key={idx} style={styles.axisLine}>{ln}</Text>
            ))}
          </View>
        )}
        <PageFooter orderId={order.orderId} />
      </Page>

      {/* ───── 3p+: 나머지 축 (Std/Prem) ───── */}
      {(ax.axis2_current || ax.axis3_new || ax.axis4_action || ax.axis5_closing) && (
        <Page size="A4" style={styles.page}>
          <View style={styles.pageHeader}>
            <Text style={styles.pageHeaderBrand}>心부름연구소 · 八字考</Text>
            <Text style={styles.pageHeaderInfo}>{order.tier} · {issuedDate}</Text>
          </View>

          {ax.axis2_current && (
            <View style={styles.axisSection}>
              <Text style={styles.axisTitle}>2. {ax.axis2_current.title}</Text>
              {ax.axis2_current.lines.map((ln: string, idx: number) => (
                <Text key={idx} style={styles.axisLine}>{ln}</Text>
              ))}
            </View>
          )}
          {ax.axis3_new && (
            <View style={styles.axisSection} wrap>
              <Text style={styles.axisTitle}>3. {ax.axis3_new.title}</Text>
              {ax.axis3_new.lines.map((ln: string, idx: number) => (
                <Text key={idx} style={styles.axisLine}>{ln}</Text>
              ))}
            </View>
          )}
          {ax.axis4_action && (
            <View style={styles.axisSection} wrap>
              <Text style={styles.axisTitle}>4. {ax.axis4_action.title} — 7일 액션</Text>
              {ax.axis4_action.days7.map((d: string, idx: number) => (
                <Text key={idx} style={styles.axisActionItem}>{d}</Text>
              ))}
              {order.tier === "Premium" && ax.axis4_action.days30 && (
                <>
                  <Text style={[styles.axisTitle, { marginTop: 12 }]}>4-B. 30일 액션 (Premium)</Text>
                  {ax.axis4_action.days30.map((d: string, idx: number) => (
                    <Text key={idx} style={styles.axisActionItem}>{d}</Text>
                  ))}
                </>
              )}
            </View>
          )}
          {ax.axis5_closing && (
            <View style={styles.axisSection} wrap>
              <Text style={styles.axisTitle}>5. {ax.axis5_closing.title}</Text>
              <Text style={styles.axisLine}>{ax.axis5_closing.text}</Text>
              <View style={styles.safetyBox}>
                <Text style={styles.safetyTitle}>잠시만요</Text>
                <Text style={styles.safetyText}>
                  마음이 많이 힘드실 때는 사주는 잠시 접어두시고, 24시간 무료인{" "}
                  1393 자살예방상담전화에 한 번만 전화해 주십시오. 전문 상담사가 옆에서 함께 들어드립니다.
                </Text>
              </View>
            </View>
          )}
          <PageFooter orderId={order.orderId} />
        </Page>
      )}

      {/* ───── 마지막: 12개월 캘린더 (Prem) ───── */}
      {calendar.length > 0 && (
        <Page size="A4" style={styles.page}>
          <View style={styles.pageHeader}>
            <Text style={styles.pageHeaderBrand}>心부름연구소 · 八字考</Text>
            <Text style={styles.pageHeaderInfo}>{order.tier} · {issuedDate}</Text>
          </View>
          <Text style={styles.axisTitle}>1년 인연 캘린더 (Premium)</Text>
          <View style={styles.calendarGrid}>
            {calendar.map((m, idx) => (
              <View key={idx} style={[styles.calendarCell, isStar(m.month) ? styles.calendarCellStar : {}]}>
                <Text style={styles.calendarMonth}>{m.month}{isStar(m.month) && " ★"}</Text>
                <Text style={styles.calendarKeyword}>{m.keyword}</Text>
                <Text style={styles.calendarComment}>{m.comment}</Text>
              </View>
            ))}
          </View>
          <PageFooter orderId={order.orderId} />
        </Page>
      )}

      {/* ───── 최종: 발급 마무리 페이지 (v4.1 §4 — 모든 티어 공통 권위 페이지) ───── */}
      <Page size="A4" style={styles.page}>
        <View style={styles.pageHeader}>
          <Text style={styles.pageHeaderBrand}>心부름연구소 · 八字考</Text>
          <Text style={styles.pageHeaderInfo}>{order.tier} · {issuedDate}</Text>
        </View>

        <View style={styles.issuanceWrap}>
          <Text style={styles.issuanceTitle}>발 급 마 무 리</Text>

          {/* 큰 인장 80×80 */}
          <View style={styles.issuanceSealBig}>
            <Text style={styles.issuanceSealBigText}>井海</Text>
          </View>

          {/* 친필 사인 자리 */}
          <View style={styles.issuanceSign}>
            <View style={styles.issuanceSignBox}>
              <Text style={styles.issuanceSignPlaceholder}>정해 원장 친필 인장 자리</Text>
            </View>
            <Text style={styles.issuanceSignLabel}>발 급 자 (印)</Text>
          </View>

          {/* 발급자명 */}
          <Text style={styles.issuanceIssuer}>정해 원장 (井海)</Text>
          <Text style={styles.issuanceBackground}>동국대학교 불교학과 · 환속 후 명리상담 전문</Text>

          {/* 법무 푸터 강화 */}
          <View style={styles.issuanceLegal}>
            <Text style={styles.issuanceLegalTitle}>법 무 안 내</Text>
            <Text style={styles.issuanceLegalText}>
              본 결과지는 사주명리상담을 통한 오락·자기성찰·정서지지 목적의 디지털 콘텐츠입니다.
              의학·법률·결혼·이혼에 관한 단정적 진단을 포함하지 않으며, 결과는 참고용입니다.
              {"\n"}
              발급 후 7일 이내 결과지 발급 클릭 전 100% 환불, 만족도 3.5점 미만 시 자동 50% 환불 안내가 제공됩니다.
              {"\n"}
              마음이 많이 힘드실 때는 1393 자살예방상담전화(24시간 무료)로 전화해 주시기 바랍니다.
            </Text>
          </View>
        </View>

        <PageFooter orderId={order.orderId} />
      </Page>
    </Document>
  );
}
