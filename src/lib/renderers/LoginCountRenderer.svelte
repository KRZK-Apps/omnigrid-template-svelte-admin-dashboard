<script lang="ts">
    import type { CellRenderParams } from "@omnigrid/svelte";
    import type { UserRow } from "../data/users";

    interface LoginCountRendererProps {
        params: CellRenderParams<UserRow>;
    }

    let { params }: LoginCountRendererProps = $props();

    const count: number = $derived(params.value as number);
</script>

{#if count === 0}
    <span class="text-slate-400 dark:text-slate-500">Never</span>
{:else if count < 10}
    <span class="text-amber-600 dark:text-amber-400">{count}</span>
{:else if count < 100}
    <span class="text-blue-600 dark:text-blue-400">{count}</span>
{:else}
    <span class="font-medium text-emerald-600 dark:text-emerald-400">{count.toLocaleString()}</span>
{/if}
