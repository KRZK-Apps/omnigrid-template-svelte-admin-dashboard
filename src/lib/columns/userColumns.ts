import type { Snippet } from "svelte";
import type { CellRenderParams, SvelteCellTooltipParams, SvelteCellTooltipRenderContext, SvelteColumnDef } from "@omnigrid/svelte";
import type { UserRow } from "../data/users";

export interface UserColumnSnippets {
    userCell: Snippet<[CellRenderParams<UserRow>]>;
    rowActionsCell: Snippet<[CellRenderParams<UserRow>]>;
    userTooltip: Snippet<[SvelteCellTooltipParams]>;
}

export function createUserColumns(snippets: UserColumnSnippets): SvelteColumnDef<UserRow>[] {
    return [
        {
            id: "avatar",
            header: "User",
            field: "avatarUrl",
            width: 280,
            minWidth: 220,
            pinned: "left",
            cellRenderer: () => snippets.userCell,
            cellTooltipRenderer: (_text: string, _context: SvelteCellTooltipRenderContext) => snippets.userTooltip,
        },
        {
            id: "role",
            header: "Role",
            field: "role",
            width: 120,
            minWidth: 100,
            filterType: "set",
            cellRenderer: () => snippets.userCell,
        },
        {
            id: "department",
            header: "Department",
            field: "department",
            width: 140,
            minWidth: 120,
            filterType: "set",
            cellRenderer: () => snippets.userCell,
        },
        {
            id: "hireDate",
            header: "Hire Date",
            field: "hireDate",
            width: 130,
            minWidth: 100,
            align: "center",
            cellRenderer: () => snippets.userCell,
        },
        {
            id: "lastLogin",
            header: "Last Login",
            field: "lastLogin",
            width: 130,
            minWidth: 100,
            align: "center",
            cellRenderer: () => snippets.userCell,
        },
        {
            id: "loginCount",
            header: "Logins",
            field: "loginCount",
            width: 100,
            minWidth: 70,
            align: "center",
            cellRenderer: () => snippets.userCell,
        },
        {
            id: "twoFactor",
            header: "2FA",
            field: "isTwoFactorEnabled",
            width: 100,
            minWidth: 80,
            align: "center",
            dataType: "boolean",
            filterType: "set",
            // Set-filter choices are stringified; numeric booleans remain comparable to this boolean column.
            filterOptions: [
                { label: "Enabled", value: 1 },
                { label: "Disabled", value: 0 },
            ],
            cellRenderer: () => snippets.userCell,
        },
        {
            id: "storage",
            header: "Storage",
            field: "storageUsedMB",
            width: 180,
            minWidth: 150,
            filterable: false,
            cellRenderer: () => snippets.userCell,
        },
        {
            id: "notes",
            header: "Notes",
            field: "notes",
            minWidth: 300,
            sortable: false,
        },
        {
            id: "status",
            header: "Status",
            field: "status",
            width: 110,
            minWidth: 90,
            pinned: "right",
            filterType: "set",
            cellRenderer: () => snippets.userCell,
        },
        {
            id: "actions",
            header: "",
            width: 40,
            minWidth: 40,
            maxWidth: 40,
            pinned: "right",
            movable: false,
            resizable: false,
            sortable: false,
            searchable: false,
            stopRowClick: true,
            filterable: false,
            cellLayout: "flush",
            align: "center",
            cellRenderer: (_params: CellRenderParams<UserRow>) => snippets.rowActionsCell,
        },
    ];
}

export const defaultColumnDef = {
    movable: true,
    resizable: true,
    sortable: true,
} as const;
