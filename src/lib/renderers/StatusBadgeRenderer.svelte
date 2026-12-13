<script lang="ts">
    import type { CellRenderParams } from "@omnigrid/svelte";
    import type { UserRow, UserStatus } from "../data/users";

    interface StatusBadgeRendererProps {
        params: CellRenderParams<UserRow>;
    }

    interface BadgeStyle {
        badgeClass: string;
        dotClass: string;
    }

    const STYLES: Record<UserStatus, BadgeStyle> = {
        Active: { badgeClass: "bg-emerald-100 text-emerald-700 dark:bg-emerald-900/30 dark:text-emerald-300", dotClass: "bg-emerald-500" },
        Inactive: { badgeClass: "bg-slate-100 text-slate-600 dark:bg-slate-800 dark:text-slate-400", dotClass: "bg-slate-400" },
        Pending: { badgeClass: "bg-amber-100 text-amber-700 dark:bg-amber-900/30 dark:text-amber-300", dotClass: "bg-amber-500" },
        Suspended: { badgeClass: "bg-rose-100 text-rose-700 dark:bg-rose-900/30 dark:text-rose-300", dotClass: "bg-rose-500" },
    };

    const FALLBACK_STYLE: BadgeStyle = STYLES.Inactive;

    let { params }: StatusBadgeRendererProps = $props();

    const status: UserStatus = $derived(params.value as UserStatus);
    const style: BadgeStyle = $derived(STYLES[status] ?? FALLBACK_STYLE);
</script>

<span class="inline-flex items-center gap-1.5 rounded-full px-2 py-0.5 text-xs font-medium {style.badgeClass}">
    <span class="h-1.5 w-1.5 flex-none rounded-full {style.dotClass}"></span>
    {status}
</span>
