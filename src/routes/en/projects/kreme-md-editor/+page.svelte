<script>
    import ProjectDocPage from "../../../../components/ProjectDocPage.svelte";
    import { kremeMdEditorContent, kremeMdEditorMeta } from "$lib/kreme-md-editor-content";
</script>

<ProjectDocPage content={kremeMdEditorContent} lang="en" meta={kremeMdEditorMeta} />
