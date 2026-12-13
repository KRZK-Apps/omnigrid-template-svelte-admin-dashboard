<script lang="ts">
    import type { CellRenderParams } from "@omnigrid/svelte";
    import type { UserRow, UserRole } from "../data/users";

    interface RoleBadgeRendererProps {
        params: CellRenderParams<UserRow>;
    }

    const STYLES: Record<UserRole, string> = {
        Admin: "bg-violet-100 text-violet-700 dark:bg-violet-900/30 dark:text-violet-300",
        Manager: "bg-blue-100 text-blue-700 dark:bg-blue-900/30 dark:text-blue-300",
        Developer: "bg-indigo-100 text-indigo-700 dark:bg-indigo-900/30 dark:text-indigo-300",
        Editor: "bg-cyan-100 text-cyan-700 dark:bg-cyan-900/30 dark:text-cyan-300",
        Viewer: "bg-slate-100 text-slate-600 dark:bg-slate-800 dark:text-slate-400",
    };

    const FALLBACK_STYLE: string = STYLES.Viewer;

    let { params }: RoleBadgeRendererProps = $props();

    const role: UserRole = $derived(params.value as UserRole);
    const style: string = $derived(STYLES[role] ?? FALLBACK_STYLE);
</script>

<span class="inline-flex items-center rounded-full px-2 py-0.5 text-xs font-medium {style}">{role}</span>
