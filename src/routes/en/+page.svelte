<script>
    import HomePage from "../../components/HomePage.svelte";

    /** @type {import("./$types").PageData} */
    export let data;
</script>

<HomePage lang={data.lang} />
