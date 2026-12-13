<script lang="ts">
    import type { CellRenderParams } from "@omnigrid/svelte";
    import type { UserRow } from "../data/users";

    interface StorageBarRendererProps {
        params: CellRenderParams<UserRow>;
    }

    let { params }: StorageBarRendererProps = $props();

    const usedMB: number = $derived(params.data.storageUsedMB);
    const limitMB: number = $derived(params.data.storageLimitMB || 1);
    const percent: number = $derived(Math.min(100, Math.round((usedMB / limitMB) * 100)));
    const usedGB: string = $derived((usedMB / 1024).toFixed(2));
    const limitGB: string = $derived((limitMB / 1024).toFixed(2));
    const fillClass: string = $derived(percent >= 90 ? "bg-rose-500" : percent >= 75 ? "bg-amber-500" : percent >= 50 ? "bg-blue-500" : "bg-emerald-500");
</script>

<div class="w-full min-w-30">
    <div class="mb-1 flex items-center justify-between text-xs">
        <span class="text-slate-600 dark:text-slate-400">{usedGB} / {limitGB} GB</span>
        <span class="font-medium">{percent}%</span>
    </div>
    <div class="h-2 overflow-hidden rounded-full bg-slate-100 dark:bg-slate-800">
        <div class="h-full rounded-full transition-all {fillClass}" style="width: {percent}%"></div>
    </div>
</div>
