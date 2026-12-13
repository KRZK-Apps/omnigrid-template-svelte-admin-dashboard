<script lang="ts">
    import type { CellRenderParams } from "@omnigrid/svelte";
    import type { UserRow } from "../data/users";

    interface AvatarRendererProps {
        params: CellRenderParams<UserRow>;
    }

    let { params }: AvatarRendererProps = $props();

    const user: UserRow = $derived(params.data);
    const avatarUrl: string = $derived(user.avatarUrl);
    const initials: string = $derived(`${user.firstName.charAt(0)}${user.lastName.charAt(0)}`);
</script>

<div class="flex min-w-0 items-center gap-3">
    {#if avatarUrl}
        <img class="h-8 w-8 shrink-0 rounded-full bg-slate-100 object-cover dark:bg-slate-800" src={avatarUrl} alt="" />
    {:else}
        <div class="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-emerald-600 text-sm font-medium text-white">{initials}</div>
    {/if}
    <div class="min-w-0">
        <div class="truncate font-medium">{user.firstName} {user.lastName}</div>
        {"\n"}
        <div class="truncate text-xs text-slate-500 dark:text-slate-400 omnigrid-cell-truncated">{user.email}</div>
    </div>
</div>
