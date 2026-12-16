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
| Subtitle | `Draw panels, tell your story` | 28/30 |
| Keywords | `storyboard,webtoon,creator,cartoon,sketch,layout,graphic,novel,strip,art,frame,tracing,toon,drawing` | 99/100 |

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

## Spanish (Mexico) 현지화 (영어 키워드에 못 넣은 단어)

초안, 제출 전에 원어민 확인 필요. 이름/부제는 영어와 같은 의미로 번역.

| 필드 | 제안 |
|---|---|
| Name | `Craftoon: Cómic y Storyboard` (28/30) |
| Subtitle | `Dibuja webtoons y viñetas` (25/30) |
| Keywords | `historieta,dibujo,boceto,caricatura,creador,diseño,páginas,ilustración,tira,arte` (80/100) |

## 한국어 (Korean) 현지화 (2026-12-16 한국 시장 포함으로 결정)

초안, 제출 전에 한국어 원어민 확인 필요. 글자 수는 계산한 값이다.

| 필드 | 제안 | 글자 수 |
|---|---|---|
| Name | `Craftoon: 웹툰 만화 콘티 그리기` | 22/30 |
| Subtitle | `컷 나누기, 스케치, 스토리보드` | 17/30 |
| Keywords | `그림,일러스트,애플펜슬,템플릿,드로잉,작가,습작,캐릭터,카툰,레이아웃,아이패드,펜슬,스토리,칸,작화,트레이싱,웹툰작가,만화가` | 69/100 |

- 이름과 부제에 쓴 단어(웹툰, 만화, 콘티, 그리기, 컷, 스케치, 스토리보드)는 키워드에서 뺐다.
- `만화` 검색은 "만화 그리기", `콘티`는 스토리보드를 찾는 한국어 검색어를 노린 것이다. 검색 인기도 확인은 아직 하지 않았다.
- 프로모션 텍스트: `아이패드에서 컷을 나누고 애플펜슬로 그려 만화와 콘티를 만드세요. 웹툰처럼 한 장으로 길게 내보낼 수도 있어요.` (62자)
- What's New: 영어판과 같은 5개 항목을 번역한다(스토리보드 템플릿, 빈 캔버스에서 템플릿 선택, 이미지 공유, 프로의 웹툰 긴 이미지와 문구 끄기, 별점 요청).
- **주의**: 앱 화면과 퀵 가이드는 영어뿐이다. 한국어 스토어 설명만 한국어이면 설치 후 영어 화면에 실망할 수 있으니, 설명문에 "앱 화면은 영어"임을 밝히거나 앱 현지화(한국어 화면)를 후속 버전 과제로 둔다.
- 한국어 설명문과 스크린샷 캡션도 같은 요지로 번역한다(제출 직전에 작성).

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
