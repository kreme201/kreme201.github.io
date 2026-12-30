import type { Lang } from "$lib/i18n";
import { ui } from "$lib/i18n";
import type { ProjectDocMeta } from "$lib/project-doc";

export const calendarMeta: ProjectDocMeta = {
    name: {
        ko: "매일 체크 달력 (Calendar App)",
        en: "Daily Check Calendar (Calendar App)",
    },
    date: "2026.12",
    stack: "Svelte 5, Vite 6, HTML5 Canvas, PDF Export",
    path: "/projects/calendar",
    links: [
        { label: ui.liveDemo, href: "https://kreme201.github.io/calendar-app/" },
        { label: ui.githubRepo, href: "https://github.com/kreme201/calendar-app" },
    ],
    title: {
        ko: "매일 체크 달력 (Calendar App) · kreme201",
        en: "Daily Check Calendar · kreme201",
    },
    description: {
        ko: "아이 이름과 할 일, 요일별 일정을 입력하면 A4 가로 인쇄용(300 DPI) 체크 달력을 실시간으로 만들어 주는 웹 앱입니다.",
        en: "A web app that generates printable A4 landscape (300 DPI) daily check calendars in real time from tasks and weekday schedules.",
    },
    placeholder: {
        ko: "'/'를 입력해 블록을 삽입하거나 내용을 작성해 보세요...",
        en: "Type '/' for commands or start writing...",
    },
};

export const calendarContent: Record<Lang, string> = {
    ko: `아이 이름과 할 일, 요일별 일정을 입력하면 **A4 가로 인쇄용(300 DPI) 체크 달력**을 실시간으로 만들어 주는 웹 앱입니다.

> GitHub Pages에 정적 앱으로 배포되어 있어 별도 설치 없이 [매일 체크 달력 바로 사용하기](https://kreme201.github.io/calendar-app/)에서 바로 이용해 보실 수 있습니다.

## 주요 기능

- **다중 탭 관리**: 상단 탭 바에서 아이별·용도별(예: 학기중/방학) 달력을 최대 12개까지 독립적으로 관리할 수 있습니다. 탭 이름 더블클릭이나 편집 버튼으로 이름을 직접 지정할 수 있으며, 미지정 시 아이 이름이 자동으로 표시됩니다.
- **달력 색상 커스터마이징**: 추천 색상 팔레트(8종), 시스템 컬러 피커, \`#HEX\` 코드 직접 입력을 지원합니다. 선택한 색상에 맞춰 달력 제목·요일 헤더·요약 영역 배경이 조화롭게 바뀌며, 밝은 색상을 고르면 요일 글자색이 자동으로 어둡게 조정됩니다.
- **월요일 시작 & 대한민국 공휴일 자동 표시**: 달력과 요일 선택 버튼 모두 **월·화·수·목·금·토·일** 순서로 구성되어 있습니다. \`holidays-kr\` 정적 JSON 데이터를 연도별로 최초 1회만 조회해 로컬에 캐싱하며, 법정 공휴일과 대체공휴일이 일요일과 같은 빨간색으로 표시됩니다.
- **A4 가로 고해상도 출력 (300 DPI)**: \`3508 × 2480\` 해상도의 캔버스로 렌더링되어 **인쇄하기**, **PDF 저장**, **사진(PNG) 저장** 시 선명하게 출력됩니다. 좌측 패널 접기/열기와 **크게 보기**(화면 맞춤 ~ 250% 확대, 드래그 이동) 미리보기를 지원합니다.
- **데이터 저장 및 JSON 백업·복원**: **저장** 버튼(\`Ctrl/Cmd + S\`)으로 전체 탭 데이터를 저장합니다. GitHub Pages에서는 브라우저 \`localStorage\`에, 로컬 실행 시에는 프로젝트 내 \`data/calendar-data.json\` 파일에 영구 저장되며 JSON 내보내기·가져오기로 다른 기기나 브라우저로 손쉽게 옮길 수 있습니다.

## 기술 스택

- **Frontend**: Svelte 5 (Runes), Vite 6
- **Rendering & Export**: HTML5 Canvas (\`3508 × 2480\`, 300 DPI), 순수 JavaScript PDF 생성기 (\`src/lib/pdfExport.js\`)
- **Holiday Data**: \`hyunbinseo/holidays-kr\` (연도별 로컬 캐싱)
- **Deploy**: GitHub Actions → GitHub Pages

## 로컬 실행

\`\`\`bash
npm install
npm run dev
\`\`\`

개발 서버는 \`http://127.0.0.1:5173\`에서 실행되며, 로컬 실행 시 데이터는 \`data/calendar-data.json\`에, 공휴일 캐시는 \`data/holidays/{연도}.json\`에 저장됩니다.

\`\`\`bash
npm run build
npm run preview
\`\`\`
`,
    en: `A web app that generates **printable A4 landscape (300 DPI) daily check calendars** in real time from a child's name, tasks, and weekday schedules.

> Deployed as a static app on GitHub Pages—try it directly at [Daily Check Calendar](https://kreme201.github.io/calendar-app/) with no installation required.

## Key Features

- **Multi-Tab Management**: Manage up to 12 independent calendars across tabs (for example, per child or for school term vs. vacation). Double-click a tab or use the edit button to set a custom label, or let it fall back to the child's name.
- **Color Customization**: Choose from an 8-color curated palette, the system color picker, or direct \`#HEX\` input. Title, weekday header, and summary backgrounds harmonize automatically, and weekday text switches to dark ink when a light color is picked.
- **Monday-First Layout & Korean Public Holidays**: Both the calendar grid and weekday selectors run **Monday through Sunday**. Static JSON data from \`holidays-kr\` is fetched once per year and cached locally, highlighting statutory and substitute holidays in red.
- **High-Resolution A4 Landscape Output (300 DPI)**: Renders onto a \`3508 × 2480\` canvas for crisp **Print**, **PDF export**, and **PNG download**. Includes a collapsible sidebar and a **Zoom View** (fit-to-screen up to 250% with drag panning).
- **Persistence & JSON Import / Export**: Save all tabs with the **Save** button (\`Ctrl/Cmd + S\`)—stored in browser \`localStorage\` on GitHub Pages, or persisted to \`data/calendar-data.json\` when running locally. Export and import JSON to back up or transfer setups across devices.

## Tech Stack

- **Frontend**: Svelte 5 (Runes), Vite 6
- **Rendering & Export**: HTML5 Canvas (\`3508 × 2480\`, 300 DPI), pure JavaScript PDF generator (\`src/lib/pdfExport.js\`)
- **Holiday Data**: \`hyunbinseo/holidays-kr\` (cached locally per year)
- **Deploy**: GitHub Actions → GitHub Pages

## Local Development

\`\`\`bash
npm install
npm run dev
\`\`\`

The dev server starts at \`http://127.0.0.1:5173\`, persisting workspace data to \`data/calendar-data.json\` and yearly holiday caches to \`data/holidays/{year}.json\`.

\`\`\`bash
npm run build
npm run preview
\`\`\`
`,
};
