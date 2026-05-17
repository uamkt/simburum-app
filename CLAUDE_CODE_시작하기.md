# Claude Code 처음 여는 방법 — 사장님 가이드

> **5분 안에 Claude Code로 팔자고 개발 시작하기.**
> 본 파일은 한 번만 읽으시면 됩니다.

---

## 1단계 — Claude Code 설치 (이미 설치돼 있으면 생략)

터미널(맥: `Terminal.app` 또는 `iTerm`) 열고 한 줄:

```bash
curl -fsSL https://claude.ai/install.sh | bash
```

설치 후 로그인:

```bash
claude login
```

브라우저가 열리면 Anthropic 계정으로 승인하시면 됩니다.

---

## 2단계 — paljago-app 폴더로 이동

`paljago_v3_app.zip`을 압축 해제하셨으면 그 폴더로:

```bash
cd ~/Desktop/paljago-app
# 또는 압축 해제하신 위치
```

폴더 안에 `CLAUDE.md` 파일이 보이면 정상입니다. **Claude Code는 진입 즉시 이 파일을 자동으로 읽어 컨텍스트를 잡습니다.**

```bash
ls
# 보이면 OK: CLAUDE.md  README.md  package.json  src/  public/  ...
```

---

## 3단계 — Claude Code 실행

```bash
claude
```

Claude Code 콘솔이 시작됩니다.

---

## 4단계 — 첫 프롬프트 (그대로 복사·붙여넣기)

콘솔에 아래를 그대로 붙여넣으세요:

```
CLAUDE.md를 읽고 본 프로젝트 컨텍스트를 잡아줘.
그리고 README.md의 Phase 0 ~ Phase 9 일정을 확인한 뒤,
Phase 1부터 시작하자.

추가 자료:
  - 팔자고_v3_컨셉시트.docx (W1 컨셉, 사장님 데스크탑)
  - 팔자고_v3_옵션②_결제법무.docx (W2 법무, 사장님 데스크탑)
  - 팔자고_v3_개발절차정의서_v2.docx (★ 본 발주서, 사장님 데스크탑)

위 3개 문서가 필요하면 알려줘. 사장님이 첨부해 줄 수 있어.
```

Claude Code가 CLAUDE.md를 읽고 컨셉·캐릭터·금기어·기술 스택을 모두 인지한 후 Phase 1 시작 의사를 묻습니다.

---

## 5단계 — Phase별 진행

`팔자고_v3_개발절차정의서_v2.docx` §12에 있는 **Phase 0~9 실행 프롬프트 10개**를 한 번에 하나씩 콘솔에 붙여넣기만 하면 됩니다.

각 Phase 완료 시 git commit 하고 다음 Phase 프롬프트로.

---

## 자주 묻는 것

**Q. Claude Code가 자료 파일을 못 찾는다고 하면?**
A. 사장님 데스크탑의 `팔자고_v3_*.docx` 파일을 paljago-app/ 폴더 안으로 복사하시거나, 또는 Claude Code 콘솔에 파일 경로(`~/Desktop/팔자고_v3_개발절차정의서_v2.docx`)를 알려주세요.

**Q. 중간에 막히면?**
A. CLAUDE.md의 §"자주 발생하는 이슈" 5건을 먼저 확인. 그래도 막히면 사장님이 Cowork(이 채팅)에서 저(Claude)에게 다시 물어봐 주세요. 어디서 막혔는지 상황 1줄 + 에러 메시지면 충분합니다.

**Q. 변호사 검수 전이라 약관 본문이 비어 있는데?**
A. Phase 3에서 `옵션② §4·§5·§6` 내용을 임시로 v1.0 초안으로 채워두면 됩니다. 변호사 검수 완료 후 v1.1로 교체.

**Q. Vercel 배포는 언제?**
A. Phase 8에서 진행. Phase 4 (API e2e), Phase 5 (토스 결제), Phase 6 (Claude 톤 검증) 모두 로컬에서 통과한 후에만.

**Q. 결제 실 운영은 언제?**
A. Phase 8까지 완료 + Phase 9 QA 통과 + 토스페이먼츠 운영 승인 + 변호사 검수 완료 모두 4개 조건이 동시 충족된 후.

---

## 권장 진행 일정 (4주)

| 주차 | 작업 | 사장님 의사결정 필요 |
|---|---|---|
| W1 | Phase 0~2 (컨텍스트·빌드·디자인) | 도메인 가비아 등록 |
| W2 | Phase 3~4 (법무 페이지·API) | 변호사 검수 발주 (30~50만원) |
| W3 | Phase 5~6 (결제·Claude 튜닝) | 토스페이먼츠 가입 (3~7 영업일) · Anthropic 결제 |
| W4 | Phase 7~9 (이미지·배포·런칭) | Canva 캐릭터 3종 · 인스타·틱톡 광고 일 1만원 |

---

**유에이엠코리아텍 · 박무진 대표이사 · Claude Code 시작 가이드 발행 2026-05-18**
