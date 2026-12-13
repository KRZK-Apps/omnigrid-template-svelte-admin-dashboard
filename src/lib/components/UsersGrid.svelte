<script lang="ts">
    import { onMount, tick } from "svelte";
    import { OmniGrid, type CellRenderParams, type SvelteCellTooltipParams, type SvelteGridOptions } from "@omnigrid/svelte";
    import { ColumnFilterPlugin } from "@omnigrid/column-filter-plugin";
    import { ColumnReorderPlugin } from "@omnigrid/column-reorder-plugin";
    import { QuickFilterPlugin } from "@omnigrid/quick-filter-plugin";
    import { ResizePlugin } from "@omnigrid/resize-plugin";
    import { SelectionPlugin, type SelectionState } from "@omnigrid/selection-plugin";
    import { SortingPlugin } from "@omnigrid/sorting-plugin";
    import { createUserColumns, defaultColumnDef } from "../columns";
    import { downloadSelectedUsersCsv } from "../data/exportUsersCsv";
    import {
        AvatarRenderer,
        DateRenderer,
        DepartmentRenderer,
        LoginCountRenderer,
        RoleBadgeRenderer,
        StatusBadgeRenderer,
        StorageBarRenderer,
        TwoFactorRenderer,
        UserTooltipRenderer,
    } from "../renderers";
    import { calculateStats, generateUsers, type UserRow } from "../data/users";

    type UserRowAction = "view" | "edit";

    interface ActiveRowMenu {
        user: UserRow;
        trigger: HTMLButtonElement;
        left: number;
        top: number;
    }

    const selectionPlugin: SelectionPlugin<UserRow> = new SelectionPlugin<UserRow>({
        mode: "multiple",
        showRowCheckboxes: true,
        showHeaderCheckbox: true,
        onSelectionChange: (selection: SelectionState<UserRow>): void => {
            selectedRows = selection.selectedRows;
        },
    });

    const plugins = [
        selectionPlugin,
        new SortingPlugin<UserRow>(),
        new QuickFilterPlugin<UserRow>({ placeholder: "Search users...", debounceMs: 150 }),
        new ColumnFilterPlugin<UserRow>(),
        new ColumnReorderPlugin<UserRow>(),
        new ResizePlugin<UserRow>(),
    ];

    let data: UserRow[] = $state([]);
    let selectedRows: UserRow[] = $state([]);
    let isLoading: boolean = $state(true);
    let loadError: string | null = $state(null);
    let activeMenu: ActiveRowMenu | null = $state(null);
    let activeActionUser: UserRow | null = $state(null);
    let options: SvelteGridOptions<UserRow> = $state({
        data: [],
        loading: true,
        rowHeight: 48,
        getRowId: (row: UserRow): number => row.id,
        animateRows: true,
        plugins,
    });
    let activeAction: "view" | "edit" | null = $state(null);
    let dialogElement: HTMLDialogElement;
    let menuElement: HTMLDivElement | undefined = $state();
    let viewMenuItem: HTMLButtonElement | undefined = $state();
    let editMenuItem: HTMLButtonElement | undefined = $state();

    const stats = $derived(calculateStats(data));

    onMount(async () => {
        try {
            data = await generateUsers(100_000);
            options = { ...options, data, loading: false };
        } catch (error: unknown) {
            loadError = "Unable to load the demo user directory. Check the browser console for details.";
            console.error("Unable to load demo user data.", error);
        } finally {
            isLoading = false;
        }
    });

    onMount(() => {
        function handlePointerDown(event: PointerEvent): void {
            if (!activeMenu) return;
            const target: EventTarget | null = event.target;
            if (target instanceof Node && (menuElement?.contains(target) || activeMenu.trigger.contains(target))) {
                return;
            }
            activeMenu = null;
        }

        function handleKeyDown(event: KeyboardEvent): void {
            if (event.key === "Escape" && activeMenu) {
                const trigger: HTMLButtonElement = activeMenu.trigger;
                activeMenu = null;
                trigger.focus();
            }
        }

        function closeMenu(): void {
            activeMenu = null;
        }

        window.addEventListener("pointerdown", handlePointerDown);
        window.addEventListener("keydown", handleKeyDown);
        window.addEventListener("resize", closeMenu);
        window.addEventListener("scroll", closeMenu, true);

        return () => {
            window.removeEventListener("pointerdown", handlePointerDown);
            window.removeEventListener("keydown", handleKeyDown);
            window.removeEventListener("resize", closeMenu);
            window.removeEventListener("scroll", closeMenu, true);
        };
    });

    $effect(() => {
        if (activeAction !== null && !dialogElement.open) {
            dialogElement.showModal();
        }
    });

    function closeDialog(): void {
        dialogElement.close();
    }

    function handleDialogClose(): void {
        activeAction = null;
        activeActionUser = null;
    }

    function portal(node: HTMLElement): { destroy: () => void } {
        document.body.appendChild(node);
        return {
            destroy: (): void => {
                node.remove();
            },
        };
    }

    function openRowActions(event: MouseEvent, user: UserRow): void {
        event.stopPropagation();
        const trigger: EventTarget | null = event.currentTarget;
        if (!(trigger instanceof HTMLButtonElement)) return;
        if (activeMenu?.trigger === trigger) {
            activeMenu = null;
            return;
        }

        const rect: DOMRect = trigger.getBoundingClientRect();
        const menuWidth: number = 160;
        const menuHeight: number = 88;
        const top: number = rect.bottom + menuHeight <= window.innerHeight - 8 ? rect.bottom : rect.top - menuHeight;
        const left: number = Math.max(8, Math.min(rect.right - menuWidth, window.innerWidth - menuWidth - 8));
        activeMenu = { user, trigger, top: Math.max(8, top), left };
        void tick().then(() => viewMenuItem?.focus());
    }

    function handleMenuKeyDown(event: KeyboardEvent): void {
        if (event.key !== "ArrowDown" && event.key !== "ArrowUp" && event.key !== "Home" && event.key !== "End") return;
        event.preventDefault();

        const menuItems: Array<HTMLButtonElement | undefined> = [viewMenuItem, editMenuItem];
        const currentIndex: number = menuItems.findIndex((item: HTMLButtonElement | undefined) => item === document.activeElement);
        const nextIndex: number =
            event.key === "Home"
                ? 0
                : event.key === "End"
                  ? menuItems.length - 1
                  : (currentIndex + (event.key === "ArrowDown" ? 1 : -1) + menuItems.length) % menuItems.length;
        menuItems[nextIndex]?.focus();
    }

    function handleRowAction(action: UserRowAction): void {
        if (!activeMenu) return;
        activeActionUser = activeMenu.user;
        activeAction = action;
        activeMenu.trigger.focus();
        activeMenu = null;
    }
</script>

<div class="flex min-h-0 flex-1 flex-col">
    <div class="mb-4 flex flex-wrap items-center justify-between gap-4 rounded-lg border border-slate-200 bg-white p-4 dark:border-slate-700 dark:bg-slate-800">
        <div class="flex flex-wrap items-center gap-4 text-sm text-slate-600 dark:text-slate-400" aria-label="User statistics">
            <span><i class="mr-1.5 inline-block h-2 w-2 rounded-full bg-emerald-500"></i>{stats.activeUsers.toLocaleString()} Active</span>
            <span><i class="mr-1.5 inline-block h-2 w-2 rounded-full bg-slate-400"></i>{stats.inactiveUsers.toLocaleString()} Inactive</span>
            <span><i class="mr-1.5 inline-block h-2 w-2 rounded-full bg-amber-500"></i>{stats.pendingUsers.toLocaleString()} Pending</span>
            <span><strong>{stats.totalStorageUsedGB.toLocaleString()} GB</strong> used</span>
        </div>
        <div class="flex flex-wrap items-center gap-4 text-sm text-slate-600 dark:text-slate-400">
            <span><strong>{selectedRows.length}</strong> selected</span>
            <button
                type="button"
                class="inline-flex h-9 w-9 min-h-9 cursor-pointer items-center justify-center rounded-md border border-slate-200 p-0 text-slate-600 transition-colors hover:bg-slate-100 disabled:cursor-not-allowed disabled:opacity-40 dark:border-slate-700 dark:text-slate-300 dark:hover:bg-slate-700"
                disabled={selectedRows.length === 0}
                aria-label="Export selected users as CSV"
                title="Export selected users as CSV"
                onclick={() => downloadSelectedUsersCsv(selectedRows)}
            >
                <svg class="h-5 w-5" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 3v12m0 0l-4-4m4 4l4-4M5 17v4h14v-4" />
                </svg>
            </button>
        </div>
    </div>

    {#if loadError}
        <p class="mb-3 text-red-700 dark:text-red-400" role="alert">{loadError}</p>
    {/if}

    <div class="grid-scrollbars min-h-80 flex-1 overflow-hidden rounded-lg border border-slate-200 bg-white dark:border-slate-700 dark:bg-slate-800">
        <OmniGrid
            options={{
                ...options,
                defaultColumnDef,
                columns: createUserColumns({
                    avatarCell,
                    roleBadgeCell,
                    departmentCell,
                    dateCell,
                    loginCountCell,
                    twoFactorCell,
                    storageCell,
                    statusBadgeCell,
                    rowActionsCell: rowActions,
                    userTooltip,
                }),
            }}
            height="100%"
            ariaLabel="Users"
            className="grid-scrollbars"
            style="width: 100%;"
        />
    </div>

    {#if activeMenu}
        <div
            bind:this={menuElement}
            use:portal
            id={`row-actions-menu-${activeMenu.user.id}`}
            class="fixed z-[1200] min-w-40 overflow-hidden rounded-md border border-slate-200 bg-white p-1 shadow-lg dark:border-slate-700 dark:bg-slate-800"
            role="menu"
            tabindex="-1"
            aria-label={`Actions for ${activeMenu.user.firstName} ${activeMenu.user.lastName}`}
            style={`top: ${activeMenu.top}px; left: ${activeMenu.left}px;`}
            onkeydown={handleMenuKeyDown}
            onclick={(event) => event.stopPropagation()}
        >
            <button
                bind:this={viewMenuItem}
                type="button"
                role="menuitem"
                class="block w-full cursor-pointer rounded px-3 py-2 text-left text-sm text-slate-700 hover:bg-slate-100 focus:bg-slate-100 focus:outline-none dark:text-slate-200 dark:hover:bg-slate-700 dark:focus:bg-slate-700"
                onclick={() => handleRowAction("view")}
            >
                View profile
            </button>
            <button
                bind:this={editMenuItem}
                type="button"
                role="menuitem"
                class="block w-full cursor-pointer rounded px-3 py-2 text-left text-sm text-slate-700 hover:bg-slate-100 focus:bg-slate-100 focus:outline-none dark:text-slate-200 dark:hover:bg-slate-700 dark:focus:bg-slate-700"
                onclick={() => handleRowAction("edit")}
            >
                Edit user
            </button>
        </div>
    {/if}

    <dialog
        bind:this={dialogElement}
        class="m-auto max-h-full max-w-lg overflow-auto rounded-xl border border-slate-200 bg-white p-0 text-slate-800 shadow-2xl backdrop:bg-slate-950/50 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-100"
        style="width: min(32rem, calc(100vw - 2rem));"
        onclose={handleDialogClose}
    >
        {#if activeAction && activeActionUser}
            <div class="space-y-5 p-6">
                <div>
                    <h2 class="text-xl font-semibold">{activeAction === "view" ? "Profile preview" : "Edit user"}</h2>
                    <p class="mt-1 text-sm text-slate-600 dark:text-slate-300">
                        {activeAction === "view" ? "This profile view is a demo placeholder." : "This edit form is a demo placeholder."}
                    </p>
                </div>
                <dl class="space-y-2 rounded-lg bg-slate-50 p-4 text-sm dark:bg-slate-900">
                    <div class="flex justify-between gap-4">
                        <dt class="text-slate-500 dark:text-slate-400">Name</dt>
                        <dd class="text-right font-medium">{activeActionUser.firstName} {activeActionUser.lastName}</dd>
                    </div>
                    <div class="flex justify-between gap-4">
                        <dt class="text-slate-500 dark:text-slate-400">Email</dt>
                        <dd class="break-all text-right font-medium">{activeActionUser.email}</dd>
                    </div>
                </dl>
                <div class="flex justify-end">
                    <button
                        type="button"
                        class="cursor-pointer rounded-md bg-blue-600 px-4 py-2 text-sm font-medium text-white transition-colors hover:bg-blue-700 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-500"
                        onclick={closeDialog}
                    >
                        Close
                    </button>
                </div>
            </div>
        {/if}
    </dialog>

    {#if isLoading}
        <span class="sr-only" aria-live="polite">Loading user records</span>
    {/if}
</div>

{#snippet avatarCell(params: CellRenderParams<UserRow>)}
    <AvatarRenderer {params} />
{/snippet}

{#snippet roleBadgeCell(params: CellRenderParams<UserRow>)}
    <RoleBadgeRenderer {params} />
{/snippet}

{#snippet departmentCell(params: CellRenderParams<UserRow>)}
    <DepartmentRenderer {params} />
{/snippet}

{#snippet dateCell(params: CellRenderParams<UserRow>)}
    <DateRenderer {params} />
{/snippet}

{#snippet loginCountCell(params: CellRenderParams<UserRow>)}
    <LoginCountRenderer {params} />
{/snippet}

{#snippet twoFactorCell(params: CellRenderParams<UserRow>)}
    <TwoFactorRenderer {params} />
{/snippet}

{#snippet storageCell(params: CellRenderParams<UserRow>)}
    <StorageBarRenderer {params} />
{/snippet}

{#snippet statusBadgeCell(params: CellRenderParams<UserRow>)}
    <StatusBadgeRenderer {params} />
{/snippet}

{#snippet userTooltip(params: SvelteCellTooltipParams)}
    <UserTooltipRenderer text={params.text} />
{/snippet}

{#snippet rowActions(params: CellRenderParams<UserRow>)}
    <button
        type="button"
        class="inline-flex h-6 w-6 items-center justify-center rounded-md text-slate-500 transition-colors hover:bg-slate-100 hover:text-slate-800 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-500 dark:text-slate-300 dark:hover:bg-slate-700 dark:hover:text-white"
        aria-label={`Actions for ${params.data.firstName} ${params.data.lastName}`}
        aria-haspopup="menu"
        aria-expanded={activeMenu?.user.id === params.data.id}
        aria-controls={`row-actions-menu-${params.data.id}`}
        title={`Actions for ${params.data.firstName} ${params.data.lastName}`}
        onclick={(event) => openRowActions(event, params.data)}
    >
        <svg class="h-4 w-4" fill="currentColor" viewBox="0 0 20 20" aria-hidden="true">
            <circle cx="4" cy="10" r="1.5" />
            <circle cx="10" cy="10" r="1.5" />
            <circle cx="16" cy="10" r="1.5" />
        </svg>
    </button>
{/snippet}
