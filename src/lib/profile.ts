// 메인페이지에서 쓰는 프로필 데이터 (한국어/영문은 Localized 로 함께 관리).
// 공개 사이트이므로 휴대폰·주소·나이·희망연봉 같은 개인정보는 넣지 않는다.

import type { Localized } from "$lib/i18n";

export const profile = {
    name: { ko: "이영일", en: "Youngil Lee" } as Localized,
    handle: "kreme201",
    about: {
        ko: "부산에서 일하는 웹 백엔드 개발자 <strong>이영일</strong>입니다. PHP, WordPress, Laravel을 중심으로 웹 서비스를 만들고 운영합니다.",
        en: "I'm <strong>Youngil Lee</strong>, a web backend developer based in Busan, Korea. I build and run web services, mainly with PHP, WordPress, and Laravel.",
    } as Localized,
    email: "kreme201@gmail.com",
    github: "https://github.com/kreme201",
    skills: [
        "PHP",
        "Laravel",
        "WordPress",
        "MySQL",
        "MariaDB",
        "JavaScript",
        "TypeScript",
        "Vue.js",
        "React",
        "Next.js",
        "Svelte",
        "Claude Code",
        "Google Antigravity",
    ],
};

export interface Project {
    title: Localized;
    date: string;
    stack?: Localized;
    role?: Localized;
    description?: Localized;
    /** 카드 썸네일 (static 기준 경로) */
    thumbnail?: string;
    /** 상세 페이지 (내부 경로, studio-jt.co.kr 프로젝트 소개 또는 GitHub 저장소) */
    url: string;
}

// 개인 프로젝트 (GitHub)
export const personalProjects: Project[] = [
    {
        title: { ko: "매일 체크 달력 (Calendar App)", en: "Daily Check Calendar" },
        date: "2026.12",
        stack: "Svelte 5, Vite 6, HTML5 Canvas, PDF Export",
        description: {
            ko: "아이 이름과 할 일, 요일별 일정을 입력하면 A4 가로 인쇄용(300 DPI) 체크 달력을 실시간으로 만들어 주는 웹 앱. 다중 탭, 색상 커스터마이징, 대한민국 공휴일 자동 표시와 인쇄·PDF·PNG 저장을 지원합니다.",
            en: "A web app that generates printable A4 landscape (300 DPI) daily check calendars in real time from tasks and weekday schedules. Supports multi-tab management, custom color themes, Korean public holidays, and print/PDF/PNG export.",
        },
        url: "/projects/calendar",
    },
    {
        title: "kreme-md-editor",
        date: "2026.12",
        stack: "TypeScript, Tiptap, Web Components, React, Vue, Svelte",
        description: {
            ko: "Tiptap 기반의 노션 스타일 Markdown 에디터. 슬래시 커맨드, 플로팅 툴바, 이미지 업로드를 지원하며 Web Component·React·Vue·Svelte 어댑터를 단일 패키지로 제공합니다.",
            en: "A Notion-style Markdown editor built on Tiptap. Features slash commands, a floating bubble menu, and image uploads, shipping Web Component, React, Vue, and Svelte adapters in a single package.",
        },
        url: "/projects/kreme-md-editor",
    },
    {
        title: "File Based Router",
        date: "2024.02",
        stack: "PHP 8.3, Composer, PSR-7, PSR-11",
        description: {
            ko: "pages 폴더의 파일 구조를 그대로 URL로 매핑하는 PHP 라우팅 라이브러리. [id], [...path] 형태의 동적 경로와 PSR-11 컨테이너 기반 의존성 주입을 지원합니다.",
            en: "A PHP routing library that maps the file structure of a pages directory straight to URLs. Supports dynamic segments like [id] and [...path], and dependency injection through a PSR-11 container.",
        },
        url: "/projects/file-base-router",
    },
];

// studio-jt.co.kr 프로젝트 중 '만든사람들'에 이영일이 기재된 프로젝트 (2026-11 기준)
// thumbnail은 각 상세 페이지의 대표 이미지(og:image)를 640px로 줄여 static/assets/images/projects/ 에 저장한 것
export const studioProjects: Project[] = [
    { title: { ko: "나노에이치투오 (NanoH2O)", en: "NanoH2O" }, date: "2026.06", stack: "WordPress", role: { ko: "백엔드", en: "Backend" },
      url: "https://www.studio-jt.co.kr/projects/nanoh2o/",
      thumbnail: "/assets/images/projects/nanoh2o.jpg" },
    { title: "NOBLESSE", date: "2026.01", stack: "WordPress", role: { ko: "백엔드", en: "Backend" },
      url: "https://www.studio-jt.co.kr/projects/noblesse/",
      thumbnail: "/assets/images/projects/noblesse.jpg" },
    { title: "MEDIWHALE", date: "2025.09", stack: "WordPress", role: { ko: "개발", en: "Development" },
      url: "https://www.studio-jt.co.kr/projects/mediwhale/",
      thumbnail: "/assets/images/projects/mediwhale.jpg" },
    { title: { ko: "SANC 기업 대표 홈페이지", en: "SANC Corporate Website" }, date: "2025.06", stack: "WordPress", role: { ko: "백엔드", en: "Backend" },
      url: "https://www.studio-jt.co.kr/projects/sanc-brand/",
      thumbnail: "/assets/images/projects/sanc-brand.jpg" },
    { title: { ko: "메덩골 정원 (MEDONGAULE)", en: "Medongaule Garden" }, date: "2024.11", stack: "Laravel", role: { ko: "백엔드 PL", en: "Backend PL" },
      url: "https://www.studio-jt.co.kr/projects/medongaule/",
      thumbnail: "/assets/images/projects/medongaule.jpg" },
    { title: { ko: "퓨리토 서울", en: "Purito Seoul" }, date: "2024.04", stack: "WordPress", role: { ko: "백엔드 PA", en: "Backend PA" },
      url: "https://www.studio-jt.co.kr/projects/%ed%93%a8%eb%a6%ac%ed%86%a0/",
      thumbnail: "/assets/images/projects/purito.jpg" },
    { title: "Klaytn", date: "2023.04", stack: "WordPress", role: { ko: "백엔드 PA", en: "Backend PA" },
      url: "https://www.studio-jt.co.kr/projects/klaytn/",
      thumbnail: "/assets/images/projects/klaytn.jpg" },
    { title: "WE DISPLAY", date: "2023.03", stack: "CodeIgniter", role: { ko: "백엔드 PL", en: "Backend PL" },
      url: "https://www.studio-jt.co.kr/projects/we-display/",
      thumbnail: "/assets/images/projects/we-display.jpg" },
    { title: { ko: "카카오엔터프라이즈", en: "Kakao Enterprise" }, date: "2022.08", stack: "WordPress", role: { ko: "개발 PA", en: "Development PA" },
      url: "https://www.studio-jt.co.kr/projects/%ec%b9%b4%ec%b9%b4%ec%98%a4%ec%97%94%ed%84%b0%ed%94%84%eb%9d%bc%ec%9d%b4%ec%a6%88/",
      thumbnail: "/assets/images/projects/kakao-enterprise.jpg" },
    { title: { ko: "만나교회", en: "Manna Church" }, date: "2020.06", stack: "WordPress", role: { ko: "백엔드", en: "Backend" },
      url: "https://www.studio-jt.co.kr/projects/%eb%a7%8c%eb%82%98%ea%b5%90%ed%9a%8c-%eb%b0%98%ec%9d%91%ed%98%95-%ec%9b%b9-%ec%82%ac%ec%9d%b4%ed%8a%b8-%ec%98%a8%eb%9d%bc%ec%9d%b8%ec%98%88%eb%b0%b0-%ec%8b%9c%ec%8a%a4%ed%85%9c-%ea%b5%ac%ec%b6%95/",
      thumbnail: "/assets/images/projects/manna.jpg" },
    { title: { ko: "나스미디어", en: "Nasmedia" }, date: "2020.03", stack: "WordPress", role: { ko: "개발 PA", en: "Development PA" },
      url: "https://www.studio-jt.co.kr/projects/%eb%82%98%ec%8a%a4%eb%af%b8%eb%94%94%ec%96%b4-%ec%9b%b9%ec%82%ac%ec%9d%b4%ed%8a%b8-%ec%a0%9c%ec%9e%91/",
      thumbnail: "/assets/images/projects/nasmedia.jpg" },
    { title: { ko: "필보이드 브랜드 웹사이트", en: "Fillvoid Brand Website" }, date: "2019.12", role: { ko: "개발 PL", en: "Development PL" },
      url: "https://www.studio-jt.co.kr/projects/%ed%95%84%eb%b3%b4%ec%9d%b4%eb%93%9c-%eb%b8%8c%eb%9e%9c%eb%93%9c-%ec%9b%b9%ec%82%ac%ec%9d%b4%ed%8a%b8-%ec%a0%9c%ec%9e%91/",
      thumbnail: "/assets/images/projects/fillvoid.jpg" },
    { title: { ko: "KLC그룹 웹사이트 리뉴얼", en: "KLC Group Website Renewal" }, date: "2019.09", stack: "WordPress", role: { ko: "백엔드 PA", en: "Backend PA" },
      url: "https://www.studio-jt.co.kr/projects/klc%ea%b7%b8%eb%a3%b9-%ec%9b%b9%ec%82%ac%ec%9d%b4%ed%8a%b8-%eb%a6%ac%eb%89%b4%ec%96%bc/",
      thumbnail: "/assets/images/projects/klc.jpg" },
    { title: { ko: "비레디 브랜드 웹사이트", en: "B.READY Brand Website" }, date: "2019.09", stack: "WordPress", role: { ko: "개발 PL", en: "Development PL" },
      url: "https://www.studio-jt.co.kr/projects/%eb%b9%84%eb%a0%88%eb%94%94-%eb%b8%8c%eb%9e%9c%eb%93%9c-%ec%9b%b9%ec%82%ac%ec%9d%b4%ed%8a%b8-%ec%a0%9c%ec%9e%91/",
      thumbnail: "/assets/images/projects/beready.jpg" },
    { title: { ko: "랑벨 글로벌 원스토어 리뉴얼", en: "Lanbelle Global Online Store Renewal" }, date: "2019.06", stack: "WordPress, WooCommerce", role: { ko: "개발 PA", en: "Development PA" },
      url: "https://www.studio-jt.co.kr/projects/%eb%9e%91%eb%b2%a8-%ea%b8%80%eb%a1%9c%eb%b2%8c-%ec%9b%90%ec%8a%a4%ed%86%a0%ec%96%b4-%ec%9b%8c%eb%93%9c%ed%94%84%eb%a0%88%ec%8a%a4-%ec%87%bc%ed%95%91%eb%aa%b0-%ec%a0%9c%ec%9e%91-%ec%82%ac%eb%a1%80/",
      thumbnail: "/assets/images/projects/lanbelle-global.jpg" },
    { title: { ko: "디캐이 아이웨어그룹", en: "DK Eyewear Group" }, date: "2019.02", stack: "WordPress", role: { ko: "개발 PA", en: "Development PA" },
      url: "https://www.studio-jt.co.kr/projects/%eb%94%94%ec%ba%90%ec%9d%b4-%ec%95%84%ec%9d%b4%ec%9b%a8%ec%96%b4%ea%b7%b8%eb%a3%b9-%eb%b0%98%ec%9d%91%ed%98%95%ec%9b%b9-%ec%a0%9c%ec%9e%91-%ec%82%ac%eb%a1%80/",
      thumbnail: "/assets/images/projects/dk-eyewear.jpg" },
    { title: { ko: "삼진어묵 공식 쇼핑몰", en: "Samjin Eomuk Official Store" }, date: "2018.10", stack: { ko: "고도몰", en: "Godomall" }, role: { ko: "개발", en: "Development" },
      url: "https://www.studio-jt.co.kr/projects/%ec%82%bc%ec%a7%84%ec%96%b4%eb%ac%b5-%ec%87%bc%ed%95%91%eb%aa%b0-%ea%b5%ac%ec%b6%95-%ec%82%ac%eb%a1%80/",
      thumbnail: "/assets/images/projects/samjin.jpg" },
    { title: { ko: "천부교", en: "Cheonbugyo" }, date: "2018.05", stack: "WordPress", role: { ko: "개발 PL", en: "Development PL" },
      url: "https://www.studio-jt.co.kr/projects/%ec%b2%9c%eb%b6%80%ea%b5%90-%eb%b0%98%ec%9d%91%ed%98%95%ec%9b%b9-%ec%a0%9c%ec%9e%91-%ec%82%ac%eb%a1%80/",
      thumbnail: "/assets/images/projects/chunbukyo.jpg" },
    { title: { ko: "이엔에프테크놀로지", en: "ENF Technology" }, date: "2018.01", stack: "WordPress", role: { ko: "개발", en: "Development" },
      url: "https://www.studio-jt.co.kr/projects/%ec%9d%b4%ec%97%94%ec%97%90%ed%94%84%ed%85%8c%ed%81%ac%eb%86%80%eb%a1%9c%ec%a7%80-%eb%b0%98%ec%9d%91%ed%98%95%ec%9b%b9-%ea%b5%ac%ec%b6%95-%ec%82%ac%eb%a1%80/",
      thumbnail: "/assets/images/projects/enf.jpg" },
    { title: { ko: "한국알콜산업", en: "Korea Alcohol Industrial" }, date: "2018.01", stack: "WordPress", role: { ko: "개발 PA", en: "Development PA" },
      url: "https://www.studio-jt.co.kr/projects/%ed%95%9c%ea%b5%ad%ec%95%8c%ec%bd%9c%ec%82%b0%ec%97%85-%eb%b0%98%ec%9d%91%ed%98%95%ec%9b%b9-%ea%b5%ac%ec%b6%95-%ec%82%ac%eb%a1%80/",
      thumbnail: "/assets/images/projects/korea-alcohol.jpg" },
    { title: { ko: "워시엔조이", en: "WashEnjoy" }, date: "2018", stack: "WordPress", role: { ko: "개발", en: "Development" },
      url: "https://www.studio-jt.co.kr/projects/%ec%9b%8c%ec%8b%9c%ec%97%94%ec%a1%b0%ec%9d%b4-%eb%b0%98%ec%9d%91%ed%98%95%ec%9b%b9-%ea%b5%ac%ec%b6%95%ec%82%ac%eb%a1%80/",
      thumbnail: "/assets/images/projects/washenjoy.jpg" },
    { title: { ko: "랑벨", en: "Lanbelle" }, date: "2017.10", stack: "WordPress", role: { ko: "개발", en: "Development" },
      url: "https://www.studio-jt.co.kr/projects/%eb%9e%91%eb%b2%a8-%eb%b0%98%ec%9d%91%ed%98%95%ec%9b%b9-%ea%b5%ac%ec%b6%95-%ec%82%ac%eb%a1%80/",
      thumbnail: "/assets/images/projects/lanbelle.jpg" },
    { title: { ko: "KVRF 2017 공식 홈페이지", en: "KVRF 2017 Official Website" }, date: "2017.08", stack: "WordPress", role: { ko: "개발", en: "Development" },
      url: "https://www.studio-jt.co.kr/projects/kvrf-2017-%ea%b3%b5%ec%8b%9d-%ed%99%88%ed%8e%98%ec%9d%b4%ec%a7%80-%eb%b0%98%ec%9d%91%ed%98%95%ec%9b%b9-%ec%a0%9c%ec%9e%91-%ec%82%ac%eb%a1%80/",
      thumbnail: "/assets/images/projects/kvrf-2017.jpg" },
    { title: { ko: "LOCUS 대표 홈페이지", en: "LOCUS Corporate Website" }, date: "2017.08", stack: "WordPress", role: { ko: "개발", en: "Development" },
      url: "https://www.studio-jt.co.kr/projects/locus-%eb%8c%80%ed%91%9c-%ed%99%88%ed%8e%98%ec%9d%b4%ec%a7%80-%eb%b0%98%ec%9d%91%ed%98%95%ec%9b%b9-%ec%a0%9c%ec%9e%91-%ec%82%ac%eb%a1%80/",
      thumbnail: "/assets/images/projects/locus.jpg" },
];
