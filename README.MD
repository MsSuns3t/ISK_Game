# Educational game scaffold

Vanilla HTML, CSS and JavaScript. No dependencies or build step.

## Run
Open the project folder using VS Code Live Server, or run `python -m http.server 8000` from this folder and visit http://localhost:8000. ES modules require an HTTP server rather than opening index.html directly.

## Screen contract
Each screen exports a factory accepting `{ canvas, navigate }` and returning an object with `render(ctx)` and optional `enter(data)`, `exit()`, `update(dt)` and `handleClick(x, y)` methods. `dt` is seconds; coordinates are in canvas pixels. `navigate('game', { levelId: 1 })` passes the selected level to `enter`.

## Collaboration
Developer A owns menu.js and map.js. Developer B owns game.js and any future gameplay modules. Agree on changes to main.js, button.js and the navigation contract before editing shared files. Use separate Git branches. Keep map-specific and game-specific assets in separate subfolders as needed.

## Smoke test
1. Open the page: two centered buttons appear.
2. Click Taal: nothing happens.
3. Click Rekenen: the placeholder map appears.
4. Click Level 1: the empty game screen displays Level 1.
5. Click Terug twice: return to the menu.

The single level is a navigation placeholder, not actual game content. Canvas input currently supports pointer clicks only; keyboard accessibility, gameplay, persistence and art are not implemented.
