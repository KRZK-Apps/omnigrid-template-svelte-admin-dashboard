<script lang="ts">
    import type { Snippet } from "svelte";
    import "../app.css";

    let { children }: { children: Snippet } = $props();
</script>

<svelte:head>
    <title>OmniGrid Admin Dashboard</title>
    <meta name="description" content="Example Svelte admin dashboard built with the OmniGrid data grid." />
</svelte:head>

{@render children()}
