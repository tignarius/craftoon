# Craftoon 1.1 스토어 메타데이터 초안

작성: 2026-12-16. **제출은 2026-12-21 이후.** 현재 라이브(1.0) 값은 `docs/app-store/en-US/*.txt`에 있고, 이 문서는 1.1 제출 때 넣을 안이다.
근거: `docs/release-1.1-plan.md`, `docs/craftoon-aso-handoff.md`. 글자 수는 계산한 값이다.

## 기능과 단어의 일치

| 단어 | 앱에 있는 기능 | 사용 |
|---|---|---|
| comic, panels, layout | 칸 나누기, 템플릿 | 사용 |
| storyboard | 스토리보드 템플릿(왼쪽 16:9 그림 칸, 오른쪽 줄 메모 칸) | 사용 |
| webtoon | 전체 만화를 세로 한 장으로 내보내기(프로) | 사용(설명에 프로 전용임을 밝힌다) |
| manga | 오른쪽→왼쪽 읽기, 톤 기능 없음 | **뺀다**(기능이 없는데 쓰면 나쁜 리뷰 위험) |

## English (U.S.) 현지화 제안

| 필드 | 제안 | 글자 수 |
|---|---|---|
| Name | `Craftoon: Comic Maker` | 21/30 |
| Subtitle | `Design layouts. Draw comics.` | 28/30 (1.0 그대로 유지, 2026-12-16 결정) |
| Keywords | `storyboard,webtoon,creator,cartoon,sketch,panels,graphic,novel,strip,art,frame,tracing,toon,pencil,doodle` | 105/100 |

- 부제에 `layouts`, `Draw`, `comics`가 있으므로 키워드에서 `layout`, `drawing`을 빼고 `panels`, `pencil`, `doodle`을 넣었다.
- 2026-12-16 수정: 앱의 중심은 **만화 그리기**이고 스토리보드와 웹툰 내보내기는 부가 기능이다. 그래서 이름과 부제는 만화(comic, panels)를 앞세우고, `storyboard`, `webtoon`은 키워드로만 넣는다(검색에는 잡히되 광고 문구로는 강조하지 않는다).
- 이름, 부제, 키워드에 같은 단어가 겹치지 않게 했다(comic/comics, storyboard, webtoon(s), panels, draw/drawing 계열은 한 곳에만).
  - `drawing`은 부제의 `Draw`와 어근이 같다. 겹치는 게 신경 쓰이면 `drawing`을 빼고 `pencil`을 넣는다.
- 검색 인기도는 아직 확인하지 않았다(Apple Ads, 미국, 1~5). 확인 후 `maker`, `creator`, `strip` 쪽을 조정한다.
- English (Canada) 기본 언어 값도 같은 안으로 맞출지는 제출 때 결정한다.

## 프로모션 텍스트 (170자 이하, 언제든 변경 가능)

```
Draw your comic panel by panel on iPad. Sketch with Apple Pencil, trace a photo into any panel, and try storyboard or webtoon-style layouts too.
```
(144자)

## What's New (1.1)

```
- New Storyboard template: a 16:9 frame beside ruled lines for notes, on every row.
- Choose a template right from the empty canvas.
- Share any page as an image from the new share button. Craftoon Pro can turn the "Made with Craftoon" label off.
- Craftoon Pro: share your whole comic as one long webtoon-style image.
- A rating request now appears after you save a few times.
```

## 설명문 변경점 (`docs/app-store/en-US/description.txt` 기준)

- `BUILD YOUR PAGE` 끝에 추가: "Pick a template from the empty canvas, including a Storyboard layout with ruled note lines beside each frame."
- 새 단락 `SHARE YOUR WORK` 추가:
  "Share any page as an image. Free shares include a small “Made with Craftoon” label; Craftoon Pro can turn it off and share the whole comic as one long webtoon-style image."
- `UNLOCK CRAFTOON PRO` 문장에 "share a whole-comic long image, remove the share label"을 넣는다.
- `START FREE`에 "share a page as an image"를 넣는다.

## 심사 노트 추가 (`review-notes.txt` 기준)

```
Changes in version 1.1:
- Added a share button that opens the iOS share sheet with the current page as a PNG. Free shares always include a small "Made with Craftoon" label and hide Print in the sheet. Craftoon Pro can turn the label off.
- Added a Storyboard template and a template chooser on the empty canvas.
- Craftoon Pro can share the whole comic as one long vertical image.
- Added a one-time App Store rating request after the third manual save.
To test Pro features, purchase or restore the existing In-App Purchase (com.craftoon.pro.unlock).
```

## Spanish (Mexico) / Korean 현지화 (2026-12-16 수정)

만화 그리기를 중심에 두고 스토리보드·웹툰은 키워드로만 넣었다. 번역은 초안이라 원어민 확인이 필요하다. 한국어는 한국 시장 포함으로 결정(앱 화면은 영어라 설명 끝에 밝혔다).

| 언어 | Name | Subtitle |
|---|---|---|
| es-MX | `Craftoon: Creador de Cómics` (27) | `Dibuja viñetas y tu historia` (28) |
| ko | `Craftoon: 만화 그리기` (16) | `컷을 나누고 이야기를 그려요` (15) |

키워드, 프로모션 텍스트, What's New, 설명문의 전체 문구는 **`docs/app-store/release-1.1-copy.html`**(항목마다 Copy 버튼)에 있다. 이 파일이 입력용 최종 원본이다.

## 스크린샷 (13인치, 2064×2752)

완성본(2026-12-16): 영어 `screencapture/app-store/ipad-13-en-v11/final/`, 한국어 `final-ko/`(캡션만 한국어, 앱 화면은 영어).

1. Start from a template: 빈 캔버스의 템플릿 버튼
2. Pick any layout: 2×2 선택 화면
3. Plan with a Storyboard: 스토리보드 템플릿
4. Share your way: 공유 창(프로)
5. Keep your stories together: 라이브러리
6. Webtoon-ready long image: 긴 이미지 결과(프로)

- 원본 캡처(`ipad-13-en-v11/` 바로 아래)는 시뮬레이터 iPad Pro 13-inch (M5)에서 찍었다.
- 6번과 스토어 시험용 만화 "Jack and Friend"는 시뮬레이터에서만 합친 샘플이라 실제 사용자 데이터가 아니다.

## 기타

- Copyright → `2026 Yonggyu Park`.
- 제출 전에 실제 iPad에서 Pro 문구 끄기와 공유 시트의 Print 노출을 확인한다.
