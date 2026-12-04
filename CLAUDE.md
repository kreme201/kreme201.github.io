# CLAUDE.md

kreme201(이영일)의 개인 홈페이지. WordPress **Twenty Twelve** 테마와 비슷한 디자인을 Tailwind CSS로 구현하고, GitHub Pages(`kreme201.github.io`)에 정적 사이트로 배포한다.

## 기술 스택

- SvelteKit 2 + Svelte 4 (`<slot>`, `export let` 문법 — Svelte 5 runes 사용하지 않음)
- `@sveltejs/adapter-static`, 모든 페이지 prerender (`src/routes/+layout.js`)
- Tailwind CSS 3 + PostCSS/Autoprefixer
- Node.js 26 (`.nvmrc`, `package.json`의 `engines`, `.npmrc`의 `engine-strict=true`)

## 명령어

```bash
nvm use            # .nvmrc 버전 사용
npm run dev        # 개발 서버
npm run build      # build/ 에 정적 사이트 생성
npm run preview    # 빌드 결과 미리보기
npm run check      # svelte-check 타입 검사
npm run gh-pages   # 빌드 후 gh-pages 브랜치로 배포
```

VS Code 설정은 로컬 `.vscode/`에만 있다(`.gitignore`에 포함, 저장소에 올리지 않음). `launch.json`(F5: 개발 서버 + Chrome 디버그 / 브라우저 열기 / 빌드 미리보기)은 `runtimeVersion`으로 nvm의 Node 버전을 지정하므로, `.nvmrc`를 바꾸면 이 값도 같이 바꾼다. `tasks.json`은 dev/build/check/deploy npm 스크립트.

## 구조

- `src/app.html` — HTML 뼈대, Google Fonts 로드, `<body>` 기본 색/폰트
- `src/app.css` — Tailwind 지시문 + `.entry-content` 본문 타이포그래피
- `src/routes/+layout.svelte` — 사이트 박스, 헤더(로고·메뉴), 전체 폭 본문, 푸터 (사이드바 없음)
- `src/routes/+page.svelte`(한국어 `/`), `src/routes/en/+page.svelte`(영문 `/en`) — 둘 다 `HomePage` 컴포넌트를 렌더링. 각 `+page.js`의 `load`가 `{ lang }`을 돌려주고 레이아웃은 `$page.data.lang`으로 헤더·메뉴 언어를 정한다(`/en.html`로 들어와도 정확하도록 URL로 판별하지 않음)
- `src/hooks.server.ts` — prerender 시 `app.html`의 `%lang%`을 바꿔 `<html lang>`을 맞춤
- `src/components/` — `HomePage`(메인페이지 본문: About Entry + 기술 태그 → "Projects" Entry 안에 개인 / 스튜디오 제이티 영역을 소제목 없이 구분선으로만 나눔), `Entry`(글 블록), `ProjectList`(프로젝트 카드 그리드, 카드 전체가 새 창 링크), `Link`(외부 링크면 새 창)
- `src/lib/i18n.ts` — 다국어 유틸(`Lang`, `Localized`, `t()`)과 화면 고정 문구 `ui`
- `src/lib/profile.ts` — 프로필, 기술 스택, 프로젝트 목록 데이터 (`$lib/profile`로 import). 언어마다 다른 값은 `{ ko, en }`(`Localized`), 같으면 그냥 문자열
  - `studioProjects`: studio-jt.co.kr 프로젝트 중 상세 페이지 "만든사람들"에 이영일이 기재된 것만. 최신순, `url`은 studio-jt 상세 페이지
  - `personalProjects`: GitHub 개인 프로젝트, `url`은 저장소
- `static/assets/images/` — 아바타, 파비콘, `projects/`(회사 프로젝트 카드 썸네일, 640px 정사각 JPEG)

## 디자인 규칙 (Twenty Twelve)

새 UI를 만들 때 아래 규칙과 `tailwind.config.js`의 토큰을 따른다. 임의의 색상값 대신 `tt-*` 색을 쓴다.

- **색**: `tt-bg #e6e6e6`(바깥 배경), `tt-text #444`(본문), `tt-title #515151`(사이트 제목), `tt-nav #5e5e5e`(메뉴), `tt-muted #757575`(메타·푸터), `tt-line #ededed`(구분선), `tt-link #21759b` / `tt-link-hover #0f3647`
- **폰트**: Open Sans 한 가지(한글은 Noto Sans KR). 기본 14px, 줄간격 1.714
- **프레임**: 회색 배경 위 `shadow-site` 그림자의 흰 박스, 최대 폭 960px + 좌우 40px(모바일 24px), 600px 이상에서 위아래 48px 여백
- **헤더**: 스티키(흰 배경). 600px 미만은 `top-0`으로 꽉 차게, 600px 이상은 `top-[10px]`이고 위 10px 틈은 고정된 `tt-bg` 띠로 덮음. 헤더 흰 배경은 음수 마진으로 박스 좌우 여백까지 넓혀서, 밑으로 지나가는 카드 그림자가 헤더 양옆에 비치지 않게 함. 헤더 높이는 레이아웃에서 측정해 `scroll-padding-top`으로 앵커 이동 위치를 보정한다. 아바타 + 24px 굵은 사이트 제목 + 13px 설명, 그 아래 위아래 1px 선 사이의 12px 대문자 메뉴(항목 간격 40px). 왼쪽은 페이지 메뉴(Home·Projects), 오른쪽 끝에 GitHub·Email 링크와 언어 전환(한국어 페이지 "EN", 영문 페이지 "한국어"). 모바일(320px)에서도 줄바꿈 없이 한 줄
- **레이아웃**: Twenty Twelve 전체 폭(full-width) 템플릿처럼 사이드바 없이 본문만. 본문의 모든 섹션(About, 프로젝트)은 같은 `Entry` 타이포그래피를 쓴다. About 소개문 바로 아래 기술 스택 태그(별도 소제목 없음), 프로젝트 카드는 `sm` 2열 / `lg` 3열
- **글(Entry)**: 18px 굵은 대문자 제목(`tt-widget` 색, 섹션 제목은 영문: About, Projects) → 본문 → 13px 메타 한 줄, 글 사이는 4px 이중선(`border-double`)
- **인용문**: 테두리 없이 24px 안쪽 여백 + 이탤릭
- 본문 영역의 글은 `.entry-content` 안에 넣으면 p/ul/h3/blockquote/a 스타일이 자동 적용된다
- `Link` 컴포넌트는 스타일 없이 외부 링크 처리만 하므로 `class`로 색을 지정한다

## 콘텐츠 규칙

- 홈페이지 내용은 이력서를 바탕으로 하지만 **공개 사이트이므로 휴대폰 번호, 상세 주소, 나이/생년, 희망연봉은 넣지 않는다.** 공개해도 되는 연락처는 이메일(`kreme201@gmail.com`)과 GitHub뿐이다.
- "총 경력 N년" 같은 시간이 지나면 틀려지는 숫자는 하드코딩하지 않는다(시작 연도로 표현).
- 한국어와 영문 두 버전을 함께 관리한다. 새 문구는 `ui`나 데이터에 `{ ko, en }`로 둘 다 넣는다. 한국어는 존댓말(~합니다), 영문 이름 표기는 "Youngil Lee".
- 회사 프로젝트 링크는 영문 페이지에서도 studio-jt.co.kr 상세 페이지(한국어)로 연결한다.
- 헤더와 푸터의 "with Claude Code" 표기는 유지한다.
