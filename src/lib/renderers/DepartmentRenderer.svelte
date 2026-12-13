<script lang="ts">
    import type { CellRenderParams } from "@omnigrid/svelte";
    import type { UserRow } from "../data/users";

    interface DepartmentRendererProps {
        params: CellRenderParams<UserRow>;
    }

    const STYLES: Record<string, string> = {
        Engineering: "bg-blue-100 text-blue-700 dark:bg-blue-900/30 dark:text-blue-300",
        Marketing: "bg-pink-100 text-pink-700 dark:bg-pink-900/30 dark:text-pink-300",
        Sales: "bg-orange-100 text-orange-700 dark:bg-orange-900/30 dark:text-orange-300",
        HR: "bg-green-100 text-green-700 dark:bg-green-900/30 dark:text-green-300",
        Finance: "bg-yellow-100 text-yellow-700 dark:bg-yellow-900/30 dark:text-yellow-300",
        Operations: "bg-purple-100 text-purple-700 dark:bg-purple-900/30 dark:text-purple-300",
        Design: "bg-fuchsia-100 text-fuchsia-700 dark:bg-fuchsia-900/30 dark:text-fuchsia-300",
    };

    const FALLBACK_STYLE: string = "bg-slate-100 text-slate-700 dark:bg-slate-800 dark:text-slate-300";

    let { params }: DepartmentRendererProps = $props();

    const department: string = $derived(params.value as string);
    const style: string = $derived(STYLES[department] ?? FALLBACK_STYLE);
</script>

<span class="inline-flex rounded px-2 py-0.5 text-xs font-medium {style}">{department}</span>
