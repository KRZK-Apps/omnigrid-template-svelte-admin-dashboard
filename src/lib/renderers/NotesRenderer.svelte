<script lang="ts">
    import type { CellRenderParams } from "@omnigrid/svelte";
    import type { UserRow } from "../data/users";

    interface NotesRendererProps {
        params: CellRenderParams<UserRow>;
    }

    let { params }: NotesRendererProps = $props();

    const notes: string = $derived(params.value as string);
</script>

{#if notes}
    <span class="block max-w-50 truncate text-slate-600 dark:text-slate-400" title={notes}>{notes}</span>
{:else}
    <span class="text-slate-400 dark:text-slate-500">—</span>
{/if}
