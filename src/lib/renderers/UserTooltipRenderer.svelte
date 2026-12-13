<script lang="ts">
    interface UserTooltipRendererProps {
        text: string;
    }

    let { text }: UserTooltipRendererProps = $props();

    const lines: string[] = $derived(
        text
            .split(/\r?\n/)
            .map((line: string): string => line.trim())
            .filter((line: string): boolean => line.length > 0),
    );
</script>

<div class="space-y-1">
    {#each lines as line, index (index)}
        <div class={index === 0 ? "font-medium" : "text-xs text-slate-500 dark:text-slate-400"}>{line}</div>
    {/each}
</div>
