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
| Name | `Craftoon: Comic & Storyboard` | 28/30 |
| Subtitle | `Draw webtoons, panels, strips` | 29/30 |
| Keywords | `maker,creator,cartoon,sketch,layout,graphic,novel,art,frame,story,tracing,toon,drawing,doodle` | 93/100 |

- 이름, 부제, 키워드에 같은 단어가 겹치지 않게 했다(comic/comics, storyboard, webtoon(s), panels, draw/drawing 계열은 한 곳에만).
  - `drawing`은 부제의 `Draw`와 어근이 같다. 겹치는 게 신경 쓰이면 `drawing`을 빼고 `pencil`을 넣는다.
- 검색 인기도는 아직 확인하지 않았다(Apple Ads, 미국, 1~5). 확인 후 `maker`, `creator`, `strip` 쪽을 조정한다.
- English (Canada) 기본 언어 값도 같은 안으로 맞출지는 제출 때 결정한다.

## 프로모션 텍스트 (170자 이하, 언제든 변경 가능)

```
Plan a storyboard or draw a comic panel by panel on iPad. Sketch with Apple Pencil, then share it as a webtoon-style long strip.
```
(128자)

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

## 한국어 현지화 (검토 중)

한국어 사용자가 대상이면 이름/부제/키워드에 웹툰, 콘티, 만화, 컷, 그리기를 넣는다. 한국 시장을 포함할지 먼저 결정해야 한다.

## 스크린샷 캡션

- 스토리보드 템플릿, 웹툰 긴 이미지, 빈 캔버스의 템플릿 선택 화면을 새로 찍어 넣는다.
- 캡션은 장면별 핵심 단어 하나씩: Storyboard / Webtoon / Panels / Tracing.

## 기타

- Copyright → `2026 Yonggyu Park`.
- 제출 전에 실제 iPad에서 Pro 문구 끄기와 공유 시트의 Print 노출을 확인한다.
