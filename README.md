# OmniGrid Svelte Admin Dashboard

[![Svelte 5](https://img.shields.io/badge/Svelte-5-FF3E00?logo=svelte&logoColor=white)](https://svelte.dev)
[![SvelteKit](https://img.shields.io/badge/SvelteKit-Latest-FF3E00?logo=svelte&logoColor=white)](https://kit.svelte.dev)
[![Powered by OmniGrid](https://img.shields.io/badge/Powered%20by-OmniGrid-10b981)](https://omnigrid.cc)
[![License: MIT](https://img.shields.io/badge/License-MIT-blue.svg)](LICENSE)
[![TypeScript](https://img.shields.io/badge/TypeScript-Ready-3178C6?logo=typescript&logoColor=white)](https://www.typescriptlang.org/)


A SvelteKit admin application starter featuring the `@omnigrid/svelte` adapter and MIT-licensed OmniGrid plugins.

- [Template repository](https://github.com/KRZK-Apps/omnigrid-template-svelte-admin-dashboard)
- [OmniGrid repository](https://github.com/KRZK-Apps/omnigrid)
- [OmniGrid website](https://omnigrid.cc)

![OmniGrid admin dashboard template UI](docs/images/omnigrid-admin-dashboard.png)

---

## ✨ Key Highlights

- **Lightning Fast at 100,000 Rows:** Built-in 2D DOM virtualization renders only the cells visible in the viewport. Consistent 60 FPS scrolling with negligible memory footprint.
- **Svelte 5 Runes Architecture:** Built with modern Svelte 5 reactivity (`$state`, clean props), avoiding the boilerplate of legacy state managers.
- **Full Plugin Suite (100% Free MIT):** Out-of-the-box support for Sorting, Column Filtering, Global Quick Filter, Resizing, Reordering, and Row Selection.
- **Rich Custom Cell Renderers:** Pre-configured components for user avatars, colored status/role badges, date formatters, and interactive actions.
- **Enterprise Capabilities Without Enterprise Fees:** Zero commercial license fees for core capabilities. A direct, lightweight (~33 kB gzip total) alternative to AG Grid Enterprise.
- **Polished UI & Themes:** Dark/Light theme switching, sticky sidebar navigation, responsive layout, and one-click CSV export for selected rows.

---

## 🧩 Grid Capabilities Demonstrated

| Feature | Plugin / Implementation | Description |
|---|---|---|
| **High Load Demo** | Built-in 2D Virtualization | Handles 100,000 generated user records without pagination lags |
| **Multi-Column Sorting** | `SortingPlugin` | Fast tri-state column sorting with visual direction indicators |
| **Quick Filter** | `QuickFilterPlugin` | Instant global search across all columns simultaneously |
| **Per-Column Filters** | `ColumnFilterPlugin` | Granular filtering by role, status, or custom value match |
| **Column Resizing** | `ResizePlugin` | Smooth interactive column boundary resizing |
| **Column Reordering** | `ColumnReorderPlugin` | Drag-and-drop column positioning |
| **Row Selection** | `SelectionPlugin` | Checkbox multi-select with batch operations toolbar |
| **CSV Export** | `exportUsersCsv.ts` | Clean client-side export for selected or all filtered records |

---


## Getting started

```bash
npm install
npm run dev
```

Open the local URL printed by Vite. Use `npm run build` for a production build and `npm run check` to check Svelte and TypeScript.

## Routes

| Route        | Purpose                                                                                             |
| ------------ | --------------------------------------------------------------------------------------------------- |
| `/`          | Dashboard overview with statistics and quick actions                                                |
| `/users`     | User directory with sorting, selection, quick filtering, column filtering, resizing, and reordering |
| `/analytics` | Placeholder for analytics features                                                                  |
| `/billing`   | Placeholder for billing features                                                                    |
| `/settings`  | Placeholder for application settings                                                                |

Routes live in `src/routes/(admin)/`. The shared route-group layout keeps the sidebar in place while navigating. Add new sections by creating a `+page.svelte` in a folder under `src/routes/(admin)/` and adding its link to `src/lib/components/Sidebar.svelte`.

## Project structure

- `src/routes/` — SvelteKit routes and shared layouts
- `src/lib/components/` — sidebar, theme toggle, and grid components
- `src/lib/users.ts` — typed user data generation and dashboard statistics
- `src/lib/exportUsersCsv.ts` — selected-user CSV export
- `src/app.css` — application and OmniGrid theme styles

The users page loads 100,000 deterministic demo records. Replace `generateUsers` in `src/lib/users.ts` with your own API or persistence layer when building your application.

The grid example uses the Svelte adapter with the MIT-licensed selection, sorting, quick-filter, column-filter, column-reorder, and resize plugins.

## Scripts

```bash
npm run dev
npm run check
npm run format
npm run build
```

## License

MIT © KRZK Apps
