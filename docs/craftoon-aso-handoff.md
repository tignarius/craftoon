# Craftoon ASO 키워드 정리 (Claude Code 인계용)

작성: 2026-12-14 (claude.ai 대화 요약)

## 배경

- ASO 업체에서 콜드 메일이 옴: 미국 App Store에서 "design layouts"를 검색하면 Craftoon이 top 200에 없고, 원인은 제목·부제·키워드 필드라는 주장.
- 확인 결과: "design layouts"는 이미 부제에 들어 있음. 그래서 순위가 낮은 이유는 메타데이터보다 다운로드·평점·리뷰 부족(새 앱)일 가능성이 큼. 메타데이터는 직접 고칠 수 있어서 업체는 필요 없다고 판단.
- Apple 공식: 검색 순위 = 텍스트 매칭(이름, 부제, 키워드, 주 카테고리) + 사용자 행동(다운로드, 평점, 리뷰 등). 2025년부터 스크린샷 캡션 텍스트도 일부 반영된다는 보고가 있음. 설명(description)은 검색에 반영 안 됨.

## 현재 메타데이터 (v1.0)

| 항목 | 값 |
|---|---|
| 기본 언어 | English (Canada). English (U.S.) 현지화 없음 |
| Name | `Craftoon` (8/30, 22자 남음) |
| Subtitle | `Design layouts. Draw comics.` (28/30) |
| Keywords | `comics,manga,cartoon,storyboard,drawing,sketch,tracing,layout,panels,illustration,storytelling` (94/100) |
| Category | Graphics & Design (주) / Entertainment (보조) |
| Bundle ID | com.squareplayer.craftoon |
| Apple ID | 6837897754 |
| Copyright | 2025 Yonggyu Park |
| Support URL | https://tignarius.github.io/craftoon/ |

## 문제점

- 이름 필드(가중치가 가장 큼)에 22자가 비어 있음.
- 겹치는 단어: `comics`, `layout`이 부제와 키워드에 모두 있음. 세 필드의 단어는 서로 조합되므로 겹치면 칸 낭비.
- 긴 저효율 단어: `illustration`, `storytelling`(각 12자).
- 검색 의도가 강한 단어가 없음: maker, creator, webtoon, strip 등.
- "Design layouts"는 그래픽 디자인 앱(Canva류)을 찾는 검색어라서, 순위가 올라도 맞는 사용자가 오지 않을 가능성이 높음.

## 제안안 (미확정, 검색 인기도 검증 전)

세 필드에 같은 단어가 겹치지 않게 짠 안.

| 필드 | 제안 | 글자 수 |
|---|---|---|
| Name | `Craftoon: Comic & Storyboard` | 28/30 |
| Subtitle | `Draw manga, webtoons & panels` | 29/30 |
| Keywords | `maker,creator,cartoon,sketch,layout,strip,book,graphic,novel,art,frame,doodle,story,tracing,toon` | 96/100 |

노리는 조합: comic maker, comic strip, graphic novel, storyboard, webtoon creator, manga drawing 등.

주의: webtoon / manga / storyboard는 앱에 해당 기능이 있을 때만 유지할 것. 기대한 기능이 없으면 바로 삭제하고 나쁜 리뷰를 남길 위험이 있음.
- webtoon → 세로 스크롤 형식의 긴 캔버스
- manga → 오른쪽에서 왼쪽 읽기 순서, 톤/효과선
- storyboard → 컷별 메모, 장면 번호

## v1.1 할 일

### App Store Connect (메타데이터, 새 버전 제출 때만 변경 가능)
- [ ] English (U.S.) 현지화 추가, 이름/부제/키워드 적용
- [ ] Spanish (Mexico) 현지화 추가. 미국 스토어 검색에도 반영된다고 알려져 있어서 영어 키워드에 못 넣은 단어를 추가로 넣을 수 있음
- [ ] (검토) 한국어 현지화: 웹툰, 만화, 콘티, 컷, 그리기 등
- [ ] 스크린샷 캡션에 장면별 핵심 키워드 하나씩
- [ ] Copyright → 2026
- [ ] What's New 작성, 프로모션 텍스트 채우기(버전 없이도 언제든 변경 가능)

### 앱 코드
- [ ] 리뷰 요청: 사용자가 만족한 순간(예: 첫 페이지 완성 후)에 `requestReview` 호출. 새 앱에는 키워드 수정보다 효과가 클 수 있음
- [ ] 크래시 리포트 / TestFlight 피드백 확인 후 수정
- [ ] 첫 실행 경험: 빈 캔버스 대신 템플릿이나 샘플 페이지
- [ ] 이미지/PDF 내보내기와 공유. 선택 사항으로 "Made with Craftoon" 표시(끌 수 있게)
- [ ] 위 제안 키워드와 실제 기능이 맞는지 확인하고, 안 맞으면 기능 추가 또는 키워드 제외

## 남은 결정

- 검색 인기도 확인 필요(Apple Ads Advanced → 캠페인 생성 화면의 키워드 추가 단계, 국가 United States, 1~5 표시). 확인할 단어: comic maker, comic creator, comic book maker, comic strip, comic drawing, manga maker, webtoon, webtoon maker, storyboard, storyboard app, graphic novel, cartoon maker, panel, design layouts
- 한국 시장도 타깃으로 할지
- 현재 기능 목록 정리(세로 스크롤, 내보내기 형식, 템플릿 여부 등) → 키워드와 기능 일치 여부 판단
