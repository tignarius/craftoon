# Craftoon 1.1 작업 계획

작성: 2026-12-14. 근거: `docs/craftoon-aso-handoff.md`(ASO 정리), 이후 대화에서의 결정.
현재: 1.0 (3) 승인·출시됨. 1.1은 버전 1.1, 빌드 4부터 시작한다.

## 현재 확인된 사실

- App Store Connect의 실제 키워드(2026-12-14 확인):
  `comics,manga,cartoon,storyboard,drawing,sketch,tracing,layout,panels,illustration,storytelling` (94/100).
  저장소의 `docs/app-store/en-US/keywords.txt`는 오래된 값이라 1.1에서 맞춘다.
- 부제 `Design layouts. Draw comics.`와 `comics`, `layout`이 겹친다.
- 앱 코드 검색 기준: 세로 스크롤 캔버스, 오른쪽→왼쪽 읽기, 컷 메모·장면 번호, `requestReview`, 온보딩 없음. 템플릿 이름에 "Webtoon"만 있다.
- 검색 순위가 낮은 주된 이유는 신규 앱의 다운로드·평점·리뷰 부족으로 판단한다. ASO 업체는 필요 없다.

## 결정 사항

### 내보내기 정책 (홍보 우선, 2026-12-14 결정)

| | 프리 | 프로 |
|---|---|---|
| 사진 앱 저장, 공유 시트 | 가능, "Made with Craftoon" 항상 표시 | 가능, 표시 기본 꺼짐 |
| 표시 끄기 | 없음 | 내보내기 화면의 스위치(마지막 선택 기억) |
| 여러 페이지 PDF 이메일, 인쇄 | 없음 | 가능 |

- 문구는 작고 연하게, 작품을 가리지 않는 위치에 넣는다.
- 공유 시트에 메일이 있어 프로의 이메일 가치는 줄어든다. 프로의 이유는 문구 없는 내보내기, 여러 페이지 PDF, 인쇄, 4페이지 초과, 여러 만화 저장이다. 설명문에 이를 분명히 쓴다.

## 아직 정할 것

1. 한국 시장 포함 여부(한국어 현지화)
2. 웹툰(세로 스크롤), 만화(오른쪽→왼쪽·톤), 콘티(컷 메모·장면 번호) 중 실제로 넣을 기능. 넣지 않으면 해당 단어를 키워드·부제에서 뺀다. 현재 키워드의 `manga`, `storyboard`도 대상이다.
3. 검색 인기도 확인(Apple Ads, 미국, 1~5): comic maker, comic creator, comic book maker, comic strip, comic drawing, manga maker, webtoon, webtoon maker, storyboard, storyboard app, graphic novel, cartoon maker, panel, design layouts

## 앱 코드 (우선순위 순)

1. **리뷰 요청** `requestReview`: 첫 저장 성공 직후 등 만족한 순간에만. 이미 물어봤는지 기록하고 자주 호출하지 않는다. 오류·시작 시에는 호출하지 않는다. 호출 제한 로직에 테스트를 추가한다.
2. **이미지 저장·공유**: 위 정책대로. 사진 앱 저장 권한 문구(Info.plist) 확인, 문구 표시와 프로 스위치 구현.
3. **첫 실행 예시 페이지**: 빈 캔버스 대신 템플릿이 채워진 예시. 프리 한도(4페이지, 저장 만화 1개)를 소모하지 않게 한다.
4. **키워드와 맞는 기능**: 결정 2번에 따라 선택.
5. **크래시·TestFlight 피드백 확인 후 수정.**

## 메타데이터 (새 버전 제출 때)

- English (U.S.) 현지화 추가: 이름, 부제, 키워드. 이름·부제·키워드 단어가 겹치지 않게 한다. 제안안은 `docs/craftoon-aso-handoff.md` 참고. `webtoons`는 기능이 없으면 뺀다.
- Spanish (Mexico) 현지화: 영어 키워드에 못 넣은 단어.
- (검토) 한국어 현지화.
- 스크린샷 캡션: 장면별 핵심 키워드 하나씩.
- Copyright 2026. What's New 작성. 설명문에 이미지 저장·공유, 문구 끄기 추가. 프로모션 텍스트는 언제든 변경 가능.
- 심사 노트: 프리는 문구가 들어간 이미지를 내보낼 수 있고 프로는 끌 수 있음. 변경 내역을 적는다.

## 주의

- Release 빌드에 테스트 화면, 진단 기능, 코드 입력 메뉴를 넣지 않는다(1.0 Guideline 5.6 거절 이력). 코드 입력을 다시 넣으려면 심사 노트와 시험용 코드를 함께 제공한다.
- 기존 Jest 363개와 TypeScript 검사를 통과시킨다.
- 출시 순서: 코드 변경 → 테스트 → Release 아카이브 → 기기 시험(그리기, 저장, 내보내기, 구매 복원) → 업로드 → 메타데이터 입력 → 심사 노트 → 제출.
