<script>
    import ProjectDocPage from "../../../../components/ProjectDocPage.svelte";
    import { calendarContent, calendarMeta } from "$lib/calendar-content";
</script>

<ProjectDocPage content={calendarContent} lang="en" meta={calendarMeta} />
