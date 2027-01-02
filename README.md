# URU SOLUTIONS | 우르 — 공식 홈페이지

GitHub Pages용 정적 홈페이지입니다. 빌드 도구 없이 HTML·CSS·최소 JS만으로 동작합니다.
2027-01-02에 상위 브랜드를 **URU SOLUTIONS**로 올리고, 3개 분야(`URU DESIGN` · `URU AI · EDU` · `URU ART`) 구조로 개편했습니다.

- **배포 주소(확정)**: https://urudesign.github.io/
- **저장소**: `urudesign/urudesign.github.io` (public, `main` 브랜치 루트 `/` 배포)
- **브랜드 체계**: `URU SOLUTIONS` / `We Make Solutions.` / `필요한 곳에, 필요한 해결책을.`
  - `URU DESIGN` — 상가·아파트 인테리어 시공 · **“공간의 본질을 단단하게 짓다”** (대표 문구)
- **소재지(2027-01-02 보스 지시)**: `대전 유성구 구암동 593-21번지 1F 101호` — 히어로 소재지·Facts AREA·문의·푸터·JSON-LD에만 게재. 지역 범위를 넓힌 표기는 쓰지 않으며, 자택 주소는 넣지 않습니다.
  - `URU AI · EDU` — 실무 AI 마케팅 · 특강 · 컨설팅
  - `URU ART` — 문화예술 기획 · 전시 · 행사
- **유지한 것**: 기존 아이디·주소(`urudesign.github.io`, `urudesign.tistory.com`, `@urudesign`, `@urudesign_`, `urudesign@naver.com`), 2027 크림슨·웜 아이보리·골드 색 체계, 시공 아카이브 11선(업종 필터·라이트박스), 4채널 상호 링크, 문의 5칸, 기울어진 사진(특강 라이브 시연용 — 보정 금지).

## 폴더 구조

```
uru_homepage/
├── index.html            메인 페이지 (SEO 메타·OG·JSON-LD 포함)
├── 404.html              GitHub Pages 404 페이지
├── robots.txt            검색 로봇 허용 + sitemap 위치
├── sitemap.xml           사이트맵
├── .nojekyll             Jekyll 변환 없이 정적 파일 그대로 배포
├── css/style.css         스타일 (2027 정미년 크림슨 + URU SOLUTIONS 개편 추가분)
├── js/main.js            헤더 스크롤 상태 · 모바일 메뉴 · 등장 애니메이션 · 아카이브 필터/라이트박스
└── assets/
    ├── logo-uru-cream.png              헤더용 'uru' 마크 (밝은 색)
    ├── logo-solutions-cream.png        푸터용 `uru` + `SOLUTIONS` 락업 (투명 PNG, 640×548)
    ├── hero-emblem-solutions-2027.png  2027 URU SOLUTIONS 원형 엠블럼 — 정미년 양 실루엣 포함 (히어로 우측 · 1024×1024)
    ├── hero-emblem-2027.png            (이전 URU DESIGN 엠블럼 — 현재 미사용)
    ├── logo-full-cream.png / logo-full-deepgreen.png / logo-uru-deepgreen.png  (이전 로고 — 미사용)
    ├── sheep-silhouette-dark.png / -gold.png  2027 양 실루엣 (404 페이지·푸터 장식)
    ├── favicon.ico / favicon-32.png / favicon.png / apple-touch-icon.png  (2027 크림슨 양 아이콘)
    ├── og-image.jpg            1200×630 Open Graph 이미지 (URU SOLUTIONS · We Make Solutions.)
    ├── pattern-crimson-sky.svg 배경 패턴 (골드 라인 원 · 별 · 십자)
    └── photos/
        ├── tanbang-*.jpg · cafe-*.jpg  대표 시공 2곳 사진
        ├── archive/archive_{번호}_{업종}_{순번}.jpg  시공 아카이브 11선 (상호 없는 내부 컷 · 긴 변 1280px)
        └── art/art_01_dream.jpg … art_06_pinkforest.jpg  URU ART 「주간드로잉」 6부작 아카이브 카드 (900×1125, 4:5)
```

## 페이지 섹션 구성 (index.html)

1. **Hero** (`#top`) — 2027 양 실루엣 엠블럼(골드 일출 위 양 1마리) + `We Make Solutions.` + `필요한 곳에, 필요한 해결책을.` + 3개 분야 정체성 밴드(URU DESIGN “공간의 본질을 단단하게 짓다”)
2. **Ticker** — URU SOLUTIONS · URU DESIGN · URU AI · EDU · URU ART
3. **Brand Story** (`#story`) — ‘우르’ 이름의 세 가지 뜻 + URU SOLUTIONS
4. **Our Divisions** (`#divisions`) — 3개 분야 카드(URU DESIGN / URU AI · EDU / URU ART) + URU DESIGN 업종별 6가지 서비스
5. **URU DESIGN Portfolio** (`#work`) — 대표 시공 2곳 + 시공 아카이브 11선(`#site-archive`, 업종 필터·라이트박스)
6. **URU ART Archive** (`#art`) — 「주간드로잉(project uru weekly drawing)」 6부작 카드 (각 카드 → 2022년 인스타그램 릴스)
7. **Channel Archive** (`#archive`) — 유튜브 4부작 〈우르 이야기〉 · 티스토리 〈공간 아카이브〉
8. **Contact** (`#contact`) — 문의 5칸 (전화 · 이메일 · 인스타그램 · 유튜브 · 티스토리)
9. **Footer** — URU SOLUTIONS 락업 로고 · We Make Solutions. · 3개 분야

## 수정·업데이트 방법

### 이미 배포된 뒤 수정할 때

1. `documents/uru_homepage/` 의 파일을 고친 뒤 `urudesign.github.io` 저장소로 복사합니다.
   ```bash
   cp -r documents/uru_homepage/. urudesign.github.io/
   cd urudesign.github.io && git add -A && git commit -m "Update homepage" && git push
   ```
2. 푸시 후 1~2분 안에 GitHub Pages가 자동으로 다시 배포합니다 (`Actions` 또는 `Settings → Pages`에서 상태 확인).

## 주소(URL) 관련

모든 절대 주소는 `https://urudesign.github.io/` 기준으로 맞춰져 있습니다.
주소가 바뀌면 아래 파일에서 `https://urudesign.github.io/` 를 찾아 새 주소로 바꿉니다.

- `index.html` — canonical, og:url, og:image, twitter:image, JSON-LD
- `robots.txt`, `sitemap.xml`

## 사진·콘텐츠 교체 시 주의

- 사진은 `assets/photos/` 에 같은 파일명으로 덮어쓰면 바로 반영됩니다. 교체한 사진은 `width`/`height` 도 함께 맞춰 주세요.
- **사업장 소재지 `대전 유성구 구암동 593-21번지 1F 101호`** 는 2027-01-02 보스 지시로 히어로 소재지·Facts AREA·문의 하단·푸터·JSON-LD 에 게재합니다. 자택 주소·생년월일·사업자등록번호는 넣지 않습니다. (범위 표기 금지 — 전화번호 010-3626-7334 는 대표 승인으로 문의하기 카드와 JSON-LD 에만 게재합니다.)
- 문의 경로는 전화(010-3626-7334 · tel:01036267334), 이메일(urudesign@naver.com), 인스타그램 DM(@urudesign_ · https://www.instagram.com/urudesign_/), 유튜브(@urudesign · https://www.youtube.com/@urudesign), 티스토리 방명록·댓글입니다.
- 관평동 브런치 카페는 운영을 마친 매장이라 본문에서 상호를 쓰지 않고 〈관평동 브런치 카페〉 시공 아카이브로 소개합니다.
- **URU AI · EDU 소개 문구**에는 개인사(부상·재활·매출·로또 등)를 넣지 않고, 특정 서비스의 공식 제휴를 암시하는 표현을 쓰지 않습니다.

## 3개 분야 카드 수정 방법

- 위치: `index.html` 의 `#divisions` → `.div-grid` 안 `article.division` 3개.
- 각 카드는 번호(`.division-num`), 아이콘(`.division-icon`), 이름(`h3`), 한 줄 설명(`.division-sub`), 본문(`.division-desc`), 태그(`.division-tags`), 링크(`.division-links`)로 되어 있습니다.
- 이름·설명 문구를 바꿀 때는 2027 명함(`downloads/uru_solutions_2027/`)의 사업부 표기와 맞춥니다.
  - `URU DESIGN` — 상가·아파트 인테리어 시공
  - `URU AI · EDU` — 실무 AI 마케팅 · 특강 · 컨설팅
  - `URU ART` — 문화예술 기획 · 전시 · 행사

## 시공 아카이브 11선 (업종 필터 · 라이트박스) 수정 방법

- 위치: `index.html` 의 `#site-archive` 블록. 카드 1개 = `<li class="arc-cell" data-archive>` 1개입니다.
- 카드 제목·설명·업종은 `data-title` / `data-cat-label` / `data-cat` 속성과 본문만 바꾸면 됩니다.
- `data-cat` 코드: `cafe`(카페·베이커리) · `fitness`(피트니스·필라테스) · `beauty`(뷰티·미용실) · `office`(학원·오피스·쇼룸)
- 카드를 지우거나 더하면 필터 탭의 `(개수)` 는 `js/main.js` 가 자동으로 다시 셉니다.
- 사진을 더하려면 카드 안 `<template class="arc-more">` 에 `<img>` 한 줄을 추가하세요. 첫 사진은 카드 대표 이미지, 나머지는 라이트박스에서 넘겨 봅니다.
- 사진 파일 규칙: `assets/photos/archive/archive_{현장번호}_{업종코드}_{순번}.jpg` · 긴 변 1280px · 품질 82 · EXIF 제거 · 파일명에 상호 금지.
- 제목·설명·alt·캡션·파일명에는 상호를 넣지 않습니다. (사진 속 간판·로고는 사용 가능 — 2026-12-29 보스 확인)
- 인물 얼굴·차량번호·공사 잔재가 보이는 사진은 사용하지 않습니다.
- **기울어진 사진은 1/9 특강 라이브 시연용이므로 보정·교체하지 않고 그대로 둡니다.**

## URU ART 「주간드로잉」 6부작 카드

- 위치: `index.html` 의 `#art` → `.art-grid` 안 `li.art-cell` 6개.
- 카드 이미지: `assets/photos/art/art_0{1..6}_*.jpg` (900×1125, 4:5).
- 카드 생성 스크립트: `work/solutions2027/build_art_cards.py` (원본 기록은 `downloads/ig_art_archive/README.md`, 인스타그램 `@urudesign_` 릴스).
- 각 카드는 2022년 당시 공개한 릴스로 연결됩니다. 참여자 개인 이름·핸들은 카드 문구에 쓰지 않습니다.

## 2027-01-02 단장 기록 (양 복원 · 슬로건 복원)

- **양 실루엣 복원**: 원본 2027 램(`work_uru/make_2027_sheep.py` → `work/solutions2027/ram_art.py`)을 `build_emblem.py`·`build_channels.py` 에 넣어 엠블럼·프로필·유튜브 배너·티스토리 대문 4종과 홈페이지 히어로에 되살렸습니다. 히어로 우하단 일출 위 양(`.hero-sheep`)도 복원했습니다.
- **대표 슬로건**: `URU DESIGN — “공간의 본질을 단단하게 짓다”` 를 히어로 정체성 밴드, `URU DESIGN` 분야 카드(`.division-slogan`), URU DESIGN 업종 블록 헤더(`.design-title`), 시공 섹션 헤더(`.section-slogan`), 푸터·OG·JSON-LD 에 배치했습니다.
- **단장 CSS**: `style.css` 맨 아래 `2027 단장` 블록 — 히어로 깊이·엠블럼 골드 림라이트·섹션 골드 헤어라인·카드 호버·푸터 골드 라인. 히어로는 1440×900 한 화면에 메타까지 들어오도록 간격을 조였습니다.
- **양은 디자인당 딱 1마리 (2027-01-02 2차 수정)**: 홈페이지 히어로는 엠블럼 안 골드 일출 위 양 1마리만 남기고 우하단 일출 위 양(`.hero-sheep`, 404 전용으로만 유지)은 제거했습니다. 유튜브 배너·티스토리 대문도 좌우 2마리 → 중앙 하단 태그라인·디비전 아래 골드 일출 위 1마리로 재생성했습니다(프로필·엠블럼도 1마리).
- **헤더 `uru` 중복 제거 (2차 수정)**: 상단 헤더 브랜드는 `uru` 마크 옆에 `SOLUTIONS` 한 단어만 + 작은 `We Make Solutions.` — 엠블럼 캡션도 `SOLUTIONS · 2027 — We Make Solutions.` 로 정리했습니다.

## 히어로 원형 엠블럼

- 위치: `index.html` 의 `.hero-visual > .hero-emblem` — `assets/hero-emblem-solutions-2027.png` (1024×1024)을 원형 마스크로 띄우고, 바깥에 얇은 골드 링(`.hero-emblem::after`)과 일출 글로우(`.hero-emblem::before`)를 둡니다.
- 이미지를 바꿀 때는 정사각형 PNG를 같은 파일명으로 덮어쓰고 `width`/`height` 를 맞춥니다.
- 원본 엠블럼은 `downloads/uru_solutions_2027/emblem_solutions_2027.png`, 채널 공용 에셋은 `downloads/uru_solutions_2027/channels/` 입니다.

## SEO 체크리스트 (배포 후)

- [ ] Google Search Console에 `https://urudesign.github.io/` 속성 추가 → 소유 확인 → `sitemap.xml` 제출
- [ ] 네이버 서치어드바이저에 사이트 추가 → 소유 확인 → `sitemap.xml` 제출
- [ ] 카카오톡·인스타그램 링크 미리보기(OG 이미지) 확인
