# Learning Hub: source tree

Three study tracks in one hub: Mainframe career, SQL mastery and DevOps engineering.
Everything is plain HTML, CSS and JavaScript. There is no build step.

## Run it
- Quickest: double-click `index.html` (works in Chrome and Edge).
- Best for debugging: run `./serve.sh` (or `serve.bat` on Windows) and open http://localhost:8000.
- One-file copy for sharing: `dist/Learning_Hub.html`.

## Folder map
```
index.html              hub page (home, tabs, search)
css/hub.css             hub styles
js/                     hub code, one file per job (cards, search, frames, import/export, start-up)
data/hub/               search index, lesson counts, cross-track link table
assets/                 icons
tracks/
  mf/                   Mainframe career      index.html, config.js, data/
  devops/               DevOps engineering    index.html, config.js, data/
  sql/                  SQL mastery           index.html, config.js, css/, js/, data/
  shared/               code and styles used by mf and devops (css/, js/)
```
Each track's `data/` folder holds the content:
```
data/00-init.js         creates the empty data object D
data/phases.js topics.js weeks.js exercises.js interview.js glossary.js resources.js
data/lessons/<ID>.js    one file per lesson (text, code samples and its 3 quiz questions)
data/cheats/<id>.js     one file per cheat sheet
data/manifest.js        the list of data files, loaded in order
```
The SQL track also has `data/db-*.js` (practice database tables and the seed script).

## How a track page loads
`tracks/<name>/index.html` loads `config.js` (names, texts, colours for that track), then
`loader.js`, then `data/manifest.js`. `loadScripts()` writes one script tag per data file and then per
app file, in order, so every file appears separately in the browser's Sources tab.

## Common edits
| Want to change | Edit this file |
|---|---|
| A lesson | `tracks/<track>/data/lessons/<ID>.js` |
| A track's intro texts, colours, progress key, practice-lab links | `tracks/<track>/config.js` |
| Dashboard layout (mf and devops) | `tracks/shared/js/view-dashboard.js` |
| Dashboard layout (SQL) | `tracks/sql/js/view-dashboard.js` |
| Colours, fonts, spacing | `tracks/shared/css/base.css` (SQL: `tracks/sql/css/base.css`) |
| Search results or home cards | `js/hub-search.js`, `js/hub-cards.js` |
| Add a lesson | create `data/lessons/<ID>.js`, add it to `data/phases`/`topics.js` and to `data/manifest.js`, add a search entry in `data/hub/index-<track>.js` |

Note: the mainframe and DevOps tracks share one code base (`tracks/shared`) and differ only by `config.js`
and data. Progress is saved in the browser's localStorage under `mf-roadmap-v1`, `sql-hub-v1`, `devops-hub-v1`.
When opened from `file://`, some browsers keep each file's storage separate; use `serve.sh` if the home
cards do not show progress.

## Debugging tips
- Open dev tools, Sources tab: each file above appears on its own; set breakpoints there.
- The track pages run inside iframes. In the Console, use the frame selector at the top to switch into one.
- A blank track usually means a data file failed to load: check the Network tab for a red 404 and the Console for the first error.
- Every file is under 250 lines.
