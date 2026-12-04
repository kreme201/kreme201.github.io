// 다국어(한국어/영문) 지원.
// 한국어는 "/", 영문은 "/en" 아래에 같은 페이지를 만든다.

export type Lang = "ko" | "en";

/** 언어별 문자열. 두 언어가 같으면 그냥 string 으로 둔다. */
export type Localized = string | { ko: string; en: string };

export const langs: Lang[] = ["ko", "en"];

/** Localized 값을 해당 언어 문자열로 */
export function t(value: Localized, lang: Lang): string;
export function t(value: Localized | undefined, lang: Lang): string | undefined;
export function t(value: Localized | undefined, lang: Lang): string | undefined {
    if (value === undefined || typeof value === "string") return value;
    return value[lang];
}

/** 경로(또는 SvelteKit route id)에서 언어 판별: /en, /en.html, /en/... 이면 영문 */
export function langFromPath(pathname: string | null | undefined): Lang {
    return pathname && /^\/en(\.html)?(\/|$)/.test(pathname) ? "en" : "ko";
}

/** 해당 언어의 홈 경로 */
export function homePath(lang: Lang): string {
    return lang === "en" ? "/en" : "/";
}

// 화면 고정 문구
export const ui = {
    tagline: { ko: "웹 백엔드 개발자", en: "Web Backend Developer" },
    mainMenu: { ko: "주요 메뉴", en: "Main menu" },
    links: { ko: "링크", en: "Links" },
    techStack: { ko: "기술 스택", en: "Tech stack" },
    personalProjects: { ko: "개인 프로젝트", en: "Personal projects" },
    studioProjects: { ko: "스튜디오 제이티 프로젝트", en: "Studio JT projects" },
    newWindow: { ko: "새 창", en: "opens in a new tab" },
    // 언어 전환 링크: 모바일 한 줄 메뉴에 들어가도록 짧게 표기하고, 전체 이름은 aria-label 로
    switchLabel: { ko: "EN", en: "한국어" },
    switchName: { ko: "English", en: "한국어" },
    pageHeading: { ko: "kreme201 프로젝트", en: "kreme201 projects" },
    title: { ko: "kreme201 · 웹 백엔드 개발자 이영일", en: "kreme201 · Youngil Lee, Web Backend Developer" },
    description: {
        ko: "부산의 웹 백엔드 개발자 이영일입니다. 개인 프로젝트와 스튜디오 제이티에서 참여한 프로젝트를 소개합니다.",
        en: "Youngil Lee is a web backend developer based in Busan, Korea. Personal projects and projects built at Studio JT.",
    },
} satisfies Record<string, Localized>;
