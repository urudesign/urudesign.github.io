# URU DESIGN | 우르 — 공식 홈페이지

GitHub Pages용 정적 홈페이지입니다. 빌드 도구 없이 HTML·CSS·최소 JS만으로 동작합니다.

- **배포 주소(확정)**: https://urudesign.github.io/
- **저장소**: `urudesign/urudesign.github.io` (public, `main` 브랜치 루트 `/` 배포)

## 폴더 구조

```
uru_homepage/
├── index.html            메인 페이지 (SEO 메타·JSON-LD 포함)
├── 404.html              GitHub Pages 404 페이지
├── robots.txt            검색 로봇 허용 + sitemap 위치
├── sitemap.xml           사이트맵
├── .nojekyll             Jekyll 변환 없이 정적 파일 그대로 배포
├── css/style.css         스타일 (2027 정미년 크림슨 — 딥 와인 · 크림 · 선라이즈 골드 · 골드 라인)
├── js/main.js            헤더 스크롤 상태 · 모바일 메뉴 · 등장 애니메이션
└── assets/
    ├── logo-uru-cream.png      헤더용 'uru' 마크 (밝은 색)
    ├── logo-full-cream.png     푸터·소셜 이미지용 전체 로고
    ├── logo-full-deepgreen.png (이전 테마 예비 로고 · 현재 미사용)
    ├── hero-emblem-2027.png    2027 정미년 크림슨·골드 원형 엠블럼 (히어로 우측 · 640×640)
    ├── sheep-silhouette-dark.png / -gold.png  2027 양 실루엣 (404 페이지·푸터 장식)
    ├── favicon.ico / favicon-32.png / favicon.png / apple-touch-icon.png  (2027 크림슨 양 아이콘)
    ├── og-image.jpg            1200×630 Open Graph 이미지 (2027 크림슨)
    ├── pattern-crimson-sky.svg 배경 패턴 (골드 라인 원 · 별 · 십자)
    └── photos/
        ├── tanbang-lobby.jpg · tanbang-partition.jpg · tanbang-group-studio.jpg
        ├── tanbang-group-room.jpg · tanbang-private-room.jpg   (탄방동 필라테스)
        ├── cafe-main.jpg · cafe-night.jpg · cafe-wall.jpg      (관평동 브런치 카페)
        └── archive/archive_{번호}_{업종}_{순번}.jpg  시공 아카이브 11선 (상호 없는 내부 컷 · 긴 변 1280px)
```

## 수정·업데이트 방법

### 처음 배포할 때 (저장소가 아직 없을 때)

1. GitHub에서 `urudesign` 계정으로 로그인 → **+ → New repository** → 이름 **`urudesign.github.io`**, **Public** → **Create repository**
2. 이 폴더의 파일을 그 저장소에 푸시합니다.
   ```bash
   git clone https://github.com/urudesign/urudesign.github.io.git
   cp -r documents/uru_homepage/. urudesign.github.io/
   cd urudesign.github.io && git add -A && git commit -m "URU DESIGN | 우르 공식 홈페이지" && git push -u origin main
   ```
3. **Settings → Pages → Build and deployment**: Source `Deploy from a branch`, Branch `main` / `/ (root)` → **Save**
   (사용자 사이트 `<계정>.github.io`는 첫 푸시 후 자동으로 설정되는 경우도 있습니다.)
4. 1~2분 뒤 https://urudesign.github.io/ 접속 확인

### 이미 배포된 뒤 수정할 때

1. 저장소를 클론하거나 이 폴더의 파일을 그대로 `urudesign/urudesign.github.io` 저장소에 푸시합니다.
   ```bash
   git clone https://github.com/urudesign/urudesign.github.io.git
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
- 개인정보(집 주소, 생년월일, 사업자등록번호)는 페이지에 넣지 않습니다. (전화번호 010-3626-7334 는 대표 승인으로 문의하기 카드와 JSON-LD 에만 게재합니다.)
- 문의 경로는 전화(010-3626-7334 · tel:01036267334), 이메일(urudesign@naver.com), 인스타그램 DM(@urudesign_ · https://www.instagram.com/urudesign_/), 유튜브(@urudesign · https://www.youtube.com/@urudesign), 티스토리 방명록·댓글입니다.
- 관평동 브런치 카페는 운영을 마친 매장이라 본문에서 상호를 쓰지 않고 〈관평동 브런치 카페〉 시공 아카이브로 소개합니다.

## 시공 아카이브 11선 (업종 필터 · 라이트박스) 수정 방법

- 위치: `index.html` 의 `#site-archive` 블록. 카드 1개 = `<li class="arc-cell" data-archive>` 1개입니다.
- 카드 제목·설명·업종은 `data-title` / `data-cat-label` / `data-cat` 속성과 본문만 바꾸면 됩니다.
- `data-cat` 코드: `cafe`(카페·베이커리) · `fitness`(피트니스·필라테스) · `beauty`(뷰티·미용실) · `office`(학원·오피스·쇼룸)
- 카드를 지우거나 더하면 필터 탭의 `(개수)` 는 `js/main.js` 가 자동으로 다시 셉니다.
- 사진을 더하려면 카드 안 `<template class="arc-more">` 에 `<img>` 한 줄을 추가하세요. 첫 사진은 카드 대표 이미지, 나머지는 라이트박스에서 넘겨 봅니다.
- 사진 파일 규칙: `assets/photos/archive/archive_{현장번호}_{업종코드}_{순번}.jpg` · 긴 변 1280px · 품질 82 · EXIF 제거 · 파일명에 상호 금지.
- 제목·설명·alt·캡션·파일명에는 상호를 넣지 않습니다. (사진 속 간판·로고는 사용 가능 — 2026-12-29 보스 확인)
- 인물 얼굴·차량번호·공사 잔재가 보이는 사진은 사용하지 않습니다.
- 04·06·07·10번 카드는 2026-12-30에 사진을 더했습니다 — 04 `archive_04_salon_01~03.jpg`(3컷, 03 딥블루 웨인스코팅 양개도어 입구) · 06 `archive_06_showroom_01~04.jpg`(4컷, 04 화이트 아치 게이트·템바보드 카운터) · 07 `archive_07_pilates_01~06.jpg`(6컷, 04 곡선 리셉션 카운터 · 05 리포머 존·곡면 세면대 · 06 버블 펜던트 라운지) · 10 `archive_10_kids_01~03.jpg`(3컷, 03 원목 격자 책장·별빛 천장). 사진 속 간판·로고는 그대로 두고 글(제목·설명·alt·파일명)에는 상호를 쓰지 않습니다.
- 11번 카드(대전 관평동 브런치 카페, `archive_11_cafe_01~06.jpg`)는 카드 비율(4:5)에 맞춰 크롭한 6컷입니다 — 01 스타코 벽부등·자작나무 조명 나이트 컷(대표), 02 낮 홀, 03 밤 무드, 04 천장 라인 LED·웨인스코팅, 05 영업 종료 후 공간 대여 세팅(빔프로젝터·스크린·긴 테이블), 06 벽등·라운드 테이블 무드. (공간 대여 표기는 '영업 종료 후 공간 대여'로 통일)

## 히어로 우측 원형 엠블럼

- 위치: `index.html` 의 `.hero-visual > .hero-emblem` — `assets/hero-emblem-2027.png` (640×640)을 원형 마스크로 띄우고, 바깥에 얇은 골드 링(`.hero-emblem::after`)과 일출 글로우(`.hero-emblem::before`)를 둡니다.
- 이미지를 바꿀 때는 정사각형 PNG를 같은 파일명으로 덮어쓰고 `width`/`height` 를 맞춥니다.

## SEO 체크리스트 (배포 후)

- [ ] Google Search Console에 `https://urudesign.github.io/` 속성 추가 → 소유 확인 → `sitemap.xml` 제출
- [ ] 네이버 서치어드바이저에 사이트 추가 → 소유 확인 → `sitemap.xml` 제출
- [ ] 카카오톡·인스타그램 링크 미리보기(OG 이미지) 확인
