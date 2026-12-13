<script lang="ts">
    import type { Snippet } from "svelte";
    import Sidebar from "$lib/components/Sidebar.svelte";

    let { children }: { children: Snippet } = $props();
</script>

<div class="flex h-screen min-w-80 overflow-hidden bg-slate-50 text-slate-800 dark:bg-slate-900 dark:text-slate-200">
    <Sidebar />
    <main class="flex min-h-0 min-w-0 flex-1 flex-col overflow-hidden bg-slate-50 dark:bg-slate-900">
        <div class="flex min-h-0 flex-1 flex-col gap-4 overflow-auto p-6 max-mobile:p-4">
            {@render children()}
        </div>
        <footer class="shrink-0 border-t border-slate-200 px-6 py-2 text-right text-xs text-slate-500 dark:border-slate-700 dark:text-slate-400">
            <a
                class="transition-colors hover:text-slate-700 hover:underline dark:hover:text-slate-200"
                href="https://omnigrid.cc"
                target="_blank"
                rel="noopener noreferrer"
            >
                Powered by <span class="font-medium">OmniGrid</span>
            </a>
        </footer>
    </main>
</div>
