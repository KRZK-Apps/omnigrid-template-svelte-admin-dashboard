<script lang="ts">
    import { page } from "$app/state";
    import ThemeToggle from "./ThemeToggle.svelte";

    interface NavigationItem {
        label: string;
        href: string;
        path: string;
    }

    const navItems: NavigationItem[] = [
        {
            label: "Dashboard",
            href: "/",
            path: "M4 6a2 2 0 0 1 2-2h2a2 2 0 0 1 2 2v2a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V6zM14 6a2 2 0 0 1 2-2h2a2 2 0 0 1 2 2v2a2 2 0 0 1-2 2h-2a2 2 0 0 1-2-2V6zM4 16a2 2 0 0 1 2-2h2a2 2 0 0 1 2 2v2a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2v-2zM14 16a2 2 0 0 1 2-2h2a2 2 0 0 1 2 2v2a2 2 0 0 1-2 2h-2a2 2 0 0 1-2-2v-2z",
        },
        {
            label: "Users",
            href: "/users",
            path: "M12 4.354a4 4 0 1 1 0 5.292M15 21H3v-1a6 6 0 0 1 12 0v1zm0 0h6v-1a6 6 0 0 0-9-5.197M13 7a4 4 0 1 1-8 0 4 4 0 0 1 8 0z",
        },
        {
            label: "Analytics",
            href: "/analytics",
            path: "M9 19v-6a2 2 0 0 0-2-2H5a2 2 0 0 0-2 2v6a2 2 0 0 0 2 2h2a2 2 0 0 0 2-2zm0 0V9a2 2 0 0 1 2-2h2a2 2 0 0 1 2 2v10m-6 0a2 2 0 0 0 2 2h2a2 2 0 0 0 2-2m0 0V5a2 2 0 0 1 2-2h2a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2h-2a2 2 0 0 1-2-2z",
        },
        {
            label: "Billing",
            href: "/billing",
            path: "M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1M21 12a9 9 0 1 1-18 0 9 9 0 0 1 18 0z",
        },
        {
            label: "Settings",
            href: "/settings",
            path: "M10.325 4.317c.426-1.756 2.924-1.756 3.35 0a1.724 1.724 0 0 0 2.573 1.066c1.543-.94 3.31.826 2.37 2.37a1.724 1.724 0 0 0 1.065 2.572c1.756.426 1.756 2.924 0 3.35a1.724 1.724 0 0 0-1.066 2.573c.94 1.543-.826 3.31-2.37 2.37a1.724 1.724 0 0 0-2.572 1.065c-.426 1.756-2.924 1.756-3.35 0a1.724 1.724 0 0 0-2.573-1.066c-1.543.94-3.31-.826-2.37-2.37a1.724 1.724 0 0 0-1.065-2.572c-1.756-.426-1.756-2.924 0-3.35a1.724 1.724 0 0 0 1.066-2.573c-.94-1.543.826-3.31 2.37-2.37.996.608 2.296.07 2.572-1.065zM15 12a3 3 0 1 1-6 0 3 3 0 0 1 6 0z",
        },
    ];

    let collapsed: boolean = $state(false);
    const currentPath: string = $derived(page.url.pathname);
</script>

<aside
    aria-label="Primary navigation"
    class={`relative z-10 flex h-full shrink-0 flex-col border-r border-slate-200 bg-white transition-[width] duration-150 ease-out dark:border-slate-700 dark:bg-slate-900 ${
        collapsed ? "w-16" : "w-64"
    } max-tablet:w-16`}
>
    <div
        class={`flex min-h-16 items-center border-b border-slate-200 px-4 transition-[justify-content] dark:border-slate-700 ${
            collapsed ? "justify-center" : "justify-between"
        } max-tablet:justify-center max-tablet:px-2`}
    >
        {#if !collapsed}
            <span class="overflow-hidden whitespace-nowrap font-semibold text-slate-800 dark:text-slate-100 max-tablet:hidden">Admin</span>
        {/if}
        <button
            type="button"
            class="inline-flex h-8 w-8 shrink-0 cursor-pointer items-center justify-center rounded-lg text-slate-500 transition-colors hover:bg-slate-100 dark:text-slate-400 dark:hover:bg-slate-800"
            aria-label={collapsed ? "Expand sidebar" : "Collapse sidebar"}
            aria-expanded={!collapsed}
            onclick={() => (collapsed = !collapsed)}
        >
            <svg class="h-5 w-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true">
                {#if collapsed}
                    <path stroke-linecap="round" stroke-linejoin="round" d="M9 5l7 7-7 7" />
                {:else}
                    <path stroke-linecap="round" stroke-linejoin="round" d="M15 19l-7-7 7-7" />
                {/if}
            </svg>
        </button>
    </div>

    <nav class="flex-1 space-y-1 overflow-y-auto px-3 py-4">
        {#each navItems as item (item.href)}
            <a
                href={item.href}
                class={`flex items-center gap-3 rounded-lg px-3 py-2.5 font-medium transition-colors ${
                    currentPath === item.href
                        ? "bg-slate-100 text-slate-800 dark:bg-slate-800 dark:text-slate-100"
                        : "text-slate-600 hover:bg-slate-100 dark:text-slate-400 dark:hover:bg-slate-800"
                } ${collapsed ? "justify-center px-2" : ""} max-tablet:justify-center max-tablet:px-2`}
                title={collapsed ? item.label : undefined}
                aria-current={currentPath === item.href ? "page" : undefined}
            >
                <svg class="h-5 w-5 shrink-0" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true">
                    <path d={item.path} />
                </svg>
                {#if !collapsed}
                    <span class="max-tablet:hidden">{item.label}</span>
                {/if}
            </a>
        {/each}
    </nav>

    <div
        class={`flex min-h-16 items-center border-t border-slate-200 p-3 dark:border-slate-700 ${
            collapsed ? "justify-center" : "justify-between"
        } max-tablet:justify-center`}
    >
        {#if !collapsed}
            <span class="px-3 py-2 text-xs text-slate-500 dark:text-slate-400 max-tablet:hidden">v1.0.0</span>
        {/if}
        <ThemeToggle />
    </div>
</aside>
