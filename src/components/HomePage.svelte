<script lang="ts">
    import Entry from "./Entry.svelte";
    import ProjectList from "./ProjectList.svelte";
    import { homePath, langs, t, ui, type Lang } from "$lib/i18n";
    import { personalProjects, profile, studioProjects } from "$lib/profile";

    /** 한국어(/)와 영문(/en) 메인페이지가 같이 쓰는 본문 */
    export let lang: Lang;
</script>

<svelte:head>
    <title>{t(ui.title, lang)}</title>
    <meta content={t(ui.description, lang)} name="description" />
    <meta content={t(ui.title, lang)} property="og:title" />
    <meta content={t(ui.description, lang)} property="og:description" />
    <meta content="website" property="og:type" />
    <meta content={lang === "en" ? "en_US" : "ko_KR"} property="og:locale" />
    <!-- 검색엔진에 언어별 페이지를 알려줌 -->
    {#each langs as l}
        <link href="https://kreme201.github.io{homePath(l)}" hreflang={l} rel="alternate" />
    {/each}
    <link href="https://kreme201.github.io/" hreflang="x-default" rel="alternate" />
</svelte:head>

<h1 class="sr-only">{t(ui.pageHeading, lang)}</h1>

<!-- 본문 상단 프로필: 프로젝트와 같은 Entry 타이포그래피, 소개문 아래에 기술 스택 태그 -->
<Entry id="about" title="About">
    <!-- about 문구는 profile.ts 의 고정 데이터(이름 강조용 <strong>만 포함) -->
    <p class="!mb-3">{@html t(profile.about, lang)}</p>
    <ul aria-label={t(ui.techStack, lang)} class="!mb-0 !ml-0 flex !list-none flex-wrap gap-1.5">
        {#each profile.skills as skill}
            <li class="rounded-sm bg-tt-line px-2 text-[12px] text-tt-text">{skill}</li>
        {/each}
    </ul>
</Entry>

<!-- 프로젝트 한 섹션 안에서 개인 / 회사(스튜디오 제이티) 영역만 나눔 -->
<Entry id="projects" title="Projects">
    <section aria-label={t(ui.personalProjects, lang)} id="personal">
        <ProjectList {lang} projects={personalProjects} />
    </section>

    <section aria-label={t(ui.studioProjects, lang)} class="mt-10 border-t border-tt-line pt-10" id="studio-jt">
        <ProjectList {lang} projects={studioProjects} />
    </section>
</Entry>
