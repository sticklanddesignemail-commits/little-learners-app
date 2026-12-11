<!-- LOVABLE:BEGIN -->
> [!IMPORTANT]
> This project is connected to [Lovable](https://lovable.dev). Avoid rewriting
> published git history — force pushing, or rebasing/amending/squashing commits
> that are already pushed — as it rewrites history on Lovable's side and the
> user will likely lose their project history.
>
> Commits you push to the connected branch sync back to Lovable and show up in
> the editor, so keep the branch in a working state.

## What Lovable manages

Rules outside this block are the project's own. Change the pieces below in
Lovable, not by hand. With the [Lovable MCP](https://mcp.lovable.dev)
connected, `send_message` asks Lovable to do it; otherwise ask the user to
use the editor.

- **Database.** Do not add or edit `supabase/migrations/` or `drizzle/`.
  Ask Lovable to change the schema.
- **Generated files.** Do not edit a file whose header says it is automatically
  generated.
- **AI gateway.** Keep model calls on Lovable's gateway, and keep
  `LOVABLE_API_KEY` out of browser code.
- **Connectors.** Lovable provides native connectors. `list_connectors` shows
  which are enabled; `get_connector_setup_url` only returns the dashboard link. When a
  connector is enabled, calls go through the connector gateway and need
  `LOVABLE_API_KEY`. When Lovable does not provide one, users can bring their
  own key and store it in Secrets.
- **Secrets.** Lovable manages them. Do not put secret values in the repo.
<!-- LOVABLE:END -->

## Land of Stick game
- The game is a vanilla JS app in `public/game/` (`index.html`, `game.css`, `game.js`, `assets/`), shown by a full-screen same-origin iframe in `src/routes/index.tsx`. Why: imported from a single-file app; a React rewrite would risk breaking finished games.
- Edit `game.js`/`game.css` with targeted replacements (lines are long, some hold inline data); never re-inline binary assets as base64 — add files under `public/game/assets/` and reference them in the `IMG` map.
- Player progress stays in localStorage (`stick*`, `twMemory` keys); do not rename keys.
- No service worker is registered. Offline support, if added, goes through the `pwa` skill (vite-plugin-pwa), not a hand-written `sw.js`.
- Book source material is by Tom Drews (stickland.com); keep character names and story facts consistent with the book.
