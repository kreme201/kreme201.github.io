<script lang="ts">
    import { onMount } from "svelte";
    import { markdownToHtml } from "kreme-md-editor";
    import { kremeEditor } from "kreme-md-editor/svelte";
    import "kreme-md-editor/styles.css";

    import Link from "./Link.svelte";
    import { homePath, langs, localizePath, t, ui, type Lang } from "$lib/i18n";
    import type { ProjectDocMeta } from "$lib/project-doc";

    export let lang: Lang;
    export let meta: ProjectDocMeta;
    export let content: Record<Lang, string>;

    let mounted = false;
    let showSource = false;
    let resetVersion = 0;
    let loadedKey = `${meta.path}:${lang}`;
    let markdown = content[lang];

    // 페이지 또는 언어 전환(ko <-> en) 시 해당 본문으로 동기화
    $: currentKey = `${meta.path}:${lang}`;
    $: if (currentKey !== loadedKey) {
        loadedKey = currentKey;
        markdown = content[lang];
        showSource = false;
    }

    $: projectsHref = `${homePath(lang) === "/" ? "" : homePath(lang)}/#projects`;
    $: isDirty = markdown.trim() !== content[lang].trim();
    $: ssrHtml = markdownToHtml(markdown);

    function reset() {
        markdown = content[lang];
        resetVersion += 1;
    }

    onMount(() => {
        mounted = true;
    });
</script>

<svelte:head>
    <title>{t(meta.title, lang)}</title>
    <meta content={t(meta.description, lang)} name="description" />
    <meta content={t(meta.title, lang)} property="og:title" />
    <meta content={t(meta.description, lang)} property="og:description" />
    <meta content="article" property="og:type" />
    <meta content={lang === "en" ? "en_US" : "ko_KR"} property="og:locale" />
    {#each langs as l}
        <link href="https://kreme201.github.io{localizePath(meta.path, l)}" hreflang={l} rel="alternate" />
    {/each}
    <link href="https://kreme201.github.io{meta.path}" hreflang="x-default" rel="alternate" />
</svelte:head>

<article class="mb-6 pb-6">
    <header class="mb-6">
        <p class="mb-3 text-[12px] leading-[1.846]">
            <a class="inline-flex items-center gap-1 text-tt-muted hover:text-tt-link" href={projectsHref}>
                <span aria-hidden="true">&larr;</span>
                <span>{t(ui.backToProjects, lang)}</span>
            </a>
        </p>

        <div class="flex flex-wrap items-baseline justify-between gap-2">
            <h1 class="text-[22px] font-bold leading-[1.3] text-tt-title">{t(meta.name, lang)}</h1>
            {#if meta.links.length > 0}
                <div class="flex items-center gap-4 text-[13px] leading-[1.846]">
                    {#each meta.links as item}
                        <Link class="text-tt-link underline hover:text-tt-link-hover" href={item.href}>
                            {t(item.label, lang)}
                        </Link>
                    {/each}
                </div>
            {/if}
        </div>

        <p class="mt-2 text-[13px] leading-[1.846] text-tt-muted">
            {meta.date} · {meta.stack}
        </p>
    </header>

    <!-- 에디터 라이브 체험 안내 및 Markdown 원문 보기/초기화 바 -->
    <div class="mb-5 flex flex-wrap items-center justify-between gap-2 border-y border-tt-line py-2.5 text-[12px] leading-[1.6] text-tt-muted">
        <p>{t(ui.editorNotice, lang)}</p>
        <div class="flex items-center gap-2">
            {#if isDirty}
                <button
                    class="rounded-sm border border-tt-line bg-white px-2.5 py-1 text-[12px] text-tt-nav transition hover:border-tt-link hover:text-tt-link"
                    on:click={reset}
                    type="button"
                >
                    {t(ui.resetContent, lang)}
                </button>
            {/if}
            <button
                aria-pressed={showSource}
                class="rounded-sm border border-tt-line bg-white px-2.5 py-1 text-[12px] text-tt-link transition hover:border-tt-link hover:text-tt-link-hover"
                on:click={() => (showSource = !showSource)}
                type="button"
            >
                {showSource ? t(ui.viewEditor, lang) : t(ui.viewMarkdown, lang)}
            </button>
        </div>
    </div>

    {#if showSource}
        <pre class="overflow-x-auto whitespace-pre-wrap rounded-sm border border-tt-line bg-[#f7f6f3] p-5 font-mono text-[13px] leading-[1.65] text-tt-text">{markdown}</pre>
    {:else if mounted}
        {#key `${currentKey}:${resetVersion}`}
            <div
                class="kreme-doc-surface"
                use:kremeEditor={{
                    value: markdown,
                    theme: "light",
                    placeholder: t(meta.placeholder, lang),
                    minHeight: "420px",
                    onChange: (next) => {
                        markdown = next;
                    },
                }}
            ></div>
        {/key}
    {:else}
        <!-- SSR/프리렌더링 시 정적 HTML로 본문을 미리 출력해 SEO와 초기 페인트를 유지 -->
        <div class="kreme-doc-surface">
            <div class="kreme-editor" data-theme="light">
                <div class="kreme-editor-content">
                    <div class="ProseMirror">{@html ssrHtml}</div>
                </div>
            </div>
        </div>
    {/if}
</article>

<style>
    /* kreme-md-editor 를 Twenty Twelve 디자인 토큰에 자연스럽게 맞춤 */
    .kreme-doc-surface :global(.kreme-editor) {
        --kreme-font-sans: "Open Sans", "Noto Sans KR", -apple-system, BlinkMacSystemFont, sans-serif;
        --kreme-bg: #ffffff;
        --kreme-text: #444444;
        --kreme-text-muted: #757575;
        --kreme-border: #ededed;
        --kreme-accent: #21759b;
        --kreme-quote-border: #21759b;
        --kreme-radius: 2px;
        --kreme-padding-x: 0px;
        --kreme-padding-y: 4px;
        font-size: 14px;
        line-height: 1.714;
    }

    /* Tailwind Preflight 가 리셋한 리스트 마커를 에디터 내부에서만 복원 */
    .kreme-doc-surface :global(.kreme-editor-content .ProseMirror ul:not([data-type="taskList"])) {
        list-style-type: disc;
    }

    .kreme-doc-surface :global(.kreme-editor-content .ProseMirror ol) {
        list-style-type: decimal;
    }

    .kreme-doc-surface :global(.kreme-editor-content .ProseMirror ul[data-type="taskList"] > li > label) {
        margin-top: 0.25em;
    }

    .kreme-doc-surface :global(.kreme-editor-content .ProseMirror p) {
        margin: 0.45em 0;
    }

    .kreme-doc-surface :global(.kreme-editor-content .ProseMirror h2) {
        color: #515151;
        font-size: 18px;
        font-weight: 700;
        margin: 1.5em 0 0.5em;
    }

    .kreme-doc-surface :global(.kreme-editor-content .ProseMirror h3) {
        color: #515151;
        font-size: 15px;
        font-weight: 700;
        margin: 1.2em 0 0.4em;
    }
</style>
