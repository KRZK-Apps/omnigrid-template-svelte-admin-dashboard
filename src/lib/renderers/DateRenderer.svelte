<script lang="ts">
    import type { CellRenderParams } from "@omnigrid/svelte";
    import type { UserRow } from "../data/users";

    interface DateRendererProps {
        params: CellRenderParams<UserRow>;
    }

    let { params }: DateRendererProps = $props();

    function formatDate(value: unknown): string | null {
        if (typeof value !== "string" && typeof value !== "number" && !(value instanceof Date)) return null;

        const date: Date = value instanceof Date ? value : new Date(value);
        if (Number.isNaN(date.getTime())) return null;
        return date.toLocaleDateString("en-US", { month: "short", day: "numeric", year: "numeric" });
    }

    const formatted: string | null = $derived(formatDate(params.value));
</script>

{#if formatted}
    <span class="text-slate-600 dark:text-slate-400">{formatted}</span>
{:else}
    <span class="text-slate-400 dark:text-slate-500">—</span>
{/if}
