# Portfolio

Plain HTML, CSS and JavaScript. No install and no build step.

## See it on your computer

Run this inside the `portfolio` folder, then open <http://localhost:8000>:

```bash
python3 -m http.server 8000
```

Use the server rather than double-clicking `index.html`: the Sudoku demo does not load from a `file://` address.

## Where to change things

| I want to change | Edit |
|---|---|
| Text, links, projects, skills, education, certificates | `js/content.js` |
| Order of sections, or hide one | `sections` list in `js/content.js` |
| **Which** colour scheme, mode, layout and animations are used | `js/style-settings.js` |
| The colours, fonts and sizes of each scheme and layout | `css/theme.css` |
| The slanted shapes, big italics and card slide | `css/slash.css` |
| How the animations look and how fast they are | `css/effects.css`, `js/effects.js` |
| Words typed after "I build", and project filter buttons | `typingWords` and `filters` in `js/content.js` |
| The "Style" menu | `js/theme-toggle.js` (its look is `.style-menu` in `css/style.css`) |
| Layout (how things are arranged) | `css/style.css` |
| How a section is built, or add a new kind of section | `SECTIONS` in `js/main.js` |
| Browser tab title, search description, tab icon | `index.html` |

Save the file and refresh the browser.

### Add a project

Copy a block inside `projects` in `js/content.js`:

```js
{
  title: "My new project",
  year: "2027",
  tags: ["React"],
  text: "One or two sentences about what it does.",
  code: "https://github.com/BaberSilver/my-repo",
  demo: "https://my-project.example.com",   // optional
},
```

### Show your email

Set `links.email` in `js/content.js`. It becomes visible to everyone, including spam bots.

### Offer your resume for download

Anything in this folder becomes public once deployed, so first make a copy of the PDF without your phone number.

1. Save it as `portfolio/resume.pdf`.
2. In `js/main.js`, under the LinkedIn button, add `link("resume.pdf", "Resume", "button secondary"),`.

### If the page goes blank

It is almost always a missing comma, quote or bracket in `content.js`. Press F12 and open **Console**: the error names the file and line.

## Demos

| Demo | What it is |
|---|---|
| Block Drop, Bingo, Fences | JavaScript versions of your game logic (the originals are C++ and Python) |
| Sudoku | Your original Assembly program running in js-dos, a DOS emulator |
| C-- compiler | Your real C++ compiler built to WebAssembly; visitors write and run their own code |

Changing a game's original repository does not change its browser demo.

### Updating the compiler demo

After changing the `Compiler_C--` repository, push it to GitHub, install [Emscripten](https://emscripten.org/docs/getting_started/downloads.html) and run `sh demos/compiler/build.sh`.

The files in `demos/sudoku/vendor/` are js-dos (GPL-2.0). Keep `NOTICE.txt` with them.

## Putting it online

See [DEPLOY.md](DEPLOY.md).
