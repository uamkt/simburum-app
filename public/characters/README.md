# 캐릭터 이미지 자리

Canva Magic Media로 생성한 캐릭터 일러스트를 여기 두세요 (사장님 W1 결정사항).

## 필요한 파일

| 파일명 | 캐릭터 | 사이즈 | 비고 |
|---|---|---|---|
| `unni.png` | 언니 (UNNI) | 1024×1024 | 단발머리, 따뜻한 미소, 베이지 니트 |
| `halmae.png` | 할매 (HALMAE) | 1024×1024 | 회색 누비저고리, 잿빛 머리 |
| `saebyeok.png` | 새벽 (SAEBYEOK) | 1024×1024 | 짧은 머리/묶음, 후드티, 다이어리 |
| `unni-9x16.png` | 언니 인스타 스토리 | 1080×1920 | 결과지 카드용 |
| `halmae-9x16.png` | 할매 인스타 스토리 | 1080×1920 | |
| `saebyeok-9x16.png` | 새벽 인스타 스토리 | 1080×1920 | |

## Canva Magic Media 프롬프트 (영문)

### 언니 (UNNI)
> "Korean woman in her late 30s, soft warm smile, short bob hair, wearing beige knit and black slacks, holding a notebook and tea cup, dark wine and gold color palette, webtoon style illustration, hanji paper background, 1024x1024"

### 할매 (HALMAE)
> "Korean grandmother in her late 60s, gentle wise face, gray hair tied back, wearing gray nubi jeogori traditional jacket, holding a small paper amulet, magnolia purple and pine green palette, webtoon style illustration, hanji paper background, 1024x1024"

### 새벽 (SAEBYEOK)
> "Korean woman in her late 20s, dreamy expression, short or tied-back hair, wearing hoodie and jeans, holding a diary, dawn blue and gold accent, small star accessory, webtoon style illustration, dawn sky background, 1024x1024"

---

## 현재 상태 (Phase 7-B · 2026-05-18)

| 자산 | 상태 |
|---|---|
| `unni.png` / `halmae.png` / `saebyeok.png` | ✅ **Canva Magic Design 생성 완료** (1024×1280, 운영 중) |
| `unni.svg` / `halmae.svg` / `saebyeok.svg` | 🟡 fallback placeholder (HAS_CANVAS_PNG 토글 시 자동 분기) |
| `*-9x16.png` (인스타 스토리 1080×1920) | ✅ **W3 광고 자산 생성 완료** |

### Canva 디자인 ID (편집 시 참조)
**1024×1280 (1:1 메인 자산)**
- 언니(UNNI): `DAHJ8Ptq0kE` · https://www.canva.com/d/9ZVeyuhOphwV5j-
- 할매(HALMAE): `DAHJ8CBzmRs` · https://www.canva.com/d/9gWJwcOQtLIHvjw
- 새벽(SAEBYEOK): `DAHJ8MutwiU` · https://www.canva.com/d/eTBHmkW3_YM_XfL

**1080×1920 (9:16 인스타 스토리 / 릴 / 틱톡)**
- 언니(UNNI): `DAHJ8MkFKI8` · https://www.canva.com/d/ry2IS1nHgXgawhW
- 할매(HALMAE): `DAHJ8LmT7qA` · https://www.canva.com/d/b3Vst_OR0s2iDK1
- 새벽(SAEBYEOK): `DAHJ8DCaVoo` · https://www.canva.com/d/yFM4sszWe7dz30h

## Canva PNG 드롭인 방법

1. Canva Magic Media에서 위 영문 프롬프트로 1024×1024 생성
2. 파일명을 `unni.png` (또는 `halmae.png` / `saebyeok.png`)으로 저장
3. 본 폴더(`public/characters/`)에 그대로 복사
4. `src/lib/character-assets.ts`의 `HAS_CANVAS_PNG[id]`를 `true`로 토글
5. 빌드·배포 — SVG placeholder가 자동으로 PNG로 교체됨

## 인스타 스토리 사이즈

`{id}-9x16.png` (1080×1920) — Phase 9 광고 운영 시 인스타 릴·스토리·틱톡 사용. 동일 프롬프트에 `"vertical 9:16 composition, full body, instagram story optimized"` 추가.
