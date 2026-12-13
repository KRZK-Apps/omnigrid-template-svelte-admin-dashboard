# OmniGrid Svelte Admin Dashboard

A SvelteKit admin application starter featuring the `@omnigrid/svelte` adapter and MIT-licensed OmniGrid plugins.

For local testing in the OmniGrid workspace, `package.json` links the adapter to `../../omnigrid/adapters/svelte`. Before using this template outside the workspace, switch that dependency back to the published package version and regenerate `package-lock.json`.

- [Template repository](https://github.com/KRZK-Apps/omnigrid-template-svelte-admin-dashboard)
- [OmniGrid repository](https://github.com/KRZK-Apps/omnigrid)
- [OmniGrid website](https://omnigrid.cc)

![OmniGrid admin dashboard template UI](docs/images/omnigrid-admin-dashboard.png)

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
