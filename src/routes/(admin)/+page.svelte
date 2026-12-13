<script lang="ts">
    interface DashboardMetric {
        label: string;
        value: string;
        description: string;
    }

    interface QuickAction {
        label: string;
        href: string;
        description: string;
    }

    const metrics: DashboardMetric[] = [
        { label: "Demo user records", value: "100,000", description: "Seeded records in the user directory" },
        { label: "MIT plugins", value: "5", description: "Selection, sorting, quick filter, reorder, and resize" },
        { label: "Application routes", value: "5", description: "Dashboard, users, analytics, billing, and settings" },
    ];

    const quickActions: QuickAction[] = [
        { label: "Open user directory", href: "/users", description: "Explore the OmniGrid-powered user table" },
        { label: "View analytics", href: "/analytics", description: "Start building reports and insights" },
        { label: "Manage billing", href: "/billing", description: "Add plans and invoice workflows" },
        { label: "Configure settings", href: "/settings", description: "Customize your application" },
    ];
</script>

<header>
    <h1 class="text-2xl font-bold text-slate-800 dark:text-slate-100">Dashboard</h1>
    <p class="mt-1 text-slate-600 dark:text-slate-400">Your admin workspace overview and quick actions.</p>
</header>

<section class="grid gap-4 sm:grid-cols-2 xl:grid-cols-3" aria-label="Application overview">
    {#each metrics as metric (metric.label)}
        <article class="rounded-lg border border-slate-200 bg-white p-5 dark:border-slate-700 dark:bg-slate-800">
            <h2 class="text-sm font-medium text-slate-500 dark:text-slate-400">{metric.label}</h2>
            <p class="mt-3 text-3xl font-semibold text-slate-800 dark:text-slate-100">{metric.value}</p>
            <p class="mt-2 text-sm text-slate-600 dark:text-slate-400">{metric.description}</p>
        </article>
    {/each}
</section>

<section aria-labelledby="quick-actions-heading">
    <h2 id="quick-actions-heading" class="text-lg font-semibold text-slate-800 dark:text-slate-100">Quick actions</h2>
    <div class="mt-3 grid gap-3 sm:grid-cols-2">
        {#each quickActions as action (action.href)}
            <a
                class="rounded-lg border border-slate-200 bg-white p-5 transition-colors hover:border-blue-300 hover:bg-slate-50 dark:border-slate-700 dark:bg-slate-800 dark:hover:border-blue-700 dark:hover:bg-slate-700"
                href={action.href}
            >
                <span class="font-medium text-slate-800 dark:text-slate-100">{action.label}</span>
                <span class="mt-1 block text-sm text-slate-600 dark:text-slate-400">{action.description}</span>
            </a>
        {/each}
    </div>
</section>
