# Muhammad Baber Ali: Portfolio

**Visit it: <https://babersilver.github.io>**

[![The home page of the portfolio](screenshot.png)](https://babersilver.github.io)

I am a BS Computer Science student at FAST-NUCES Lahore, looking for internships in software development, backend, web, mobile, game development, compilers and security. This site shows my projects, and several of them run right in your browser.

## Try the demos

| Demo | What you are running | Source |
|---|---|---|
| [C-- compiler playground](https://babersilver.github.io/demos/compiler/) | My C++ compiler and interpreter, built to WebAssembly. Write your own program with colour highlighting, then see its tokens, a drawn syntax tree, three-address code, symbol table and memory. Errors mark the faulty line. | [Compiler_C--](https://github.com/BaberSilver/Compiler_C--) |
| [Shajra](https://shajra-family.netlify.app) | A private family tree app that works offline. Search a name to see how that person is related to you, in English or Urdu. | [Shajra](https://github.com/BaberSilver/Shajra) |
| [2D fluid flow simulator](https://github.com/BaberSilver/2D-fluid-flow-simulator) | Lattice Boltzmann simulator in Fortran: vortex shedding behind a cylinder and a lid-driven cavity | [2D-fluid-flow-simulator](https://github.com/BaberSilver/2D-fluid-flow-simulator) |
| [Sudoku](https://babersilver.github.io/demos/sudoku/) | The original 8086 Assembly program in a DOS emulator | [SudukoGame](https://github.com/BaberSilver/SudukoGame) |
| [Block Drop](https://babersilver.github.io/demos/blockdrop/) | A JavaScript version of my C++ game | [Block_Drop](https://github.com/BaberSilver/Block_Drop) |
| [Bingo](https://babersilver.github.io/demos/bingo/) | A JavaScript version of my C++ game, with a computer opponent | [Bingo_Game](https://github.com/BaberSilver/Bingo_Game) |
| [Fences](https://babersilver.github.io/demos/fences/) | A JavaScript version of my Python game, with its minimax AI | [Fences-Game](https://github.com/BaberSilver/Fences-Game) |

## What's on the site

- Project cards with screenshots, filtered by Web, Mobile, Games, Compilers or Security
- Skills that open on hover, click or the number keys, showing the projects that used them
- A **Style** menu for colour, light or dark mode, and layout
- A live list of my public repositories from the GitHub API

## How it is built

- Plain HTML, CSS and JavaScript, with no framework and no build step for the site
- All text is in one file, and the look is controlled by one settings file
- Works on phones, and stays still if your device asks for reduced motion
- Hosted on GitHub Pages

## Run it locally

```bash
git clone https://github.com/BaberSilver/BaberSilver.github.io.git
cd BaberSilver.github.io
python3 -m http.server 8000
```

Then open <http://localhost:8000>.

## Project layout

| Path | Contents |
|---|---|
| `index.html` | The home page |
| `js/content.js` | All the text and projects |
| `js/style-settings.js` | Default colour, mode, layout and effects |
| `js/main.js`, `js/effects.js` | Build the page and animate it |
| `css/` | Colours, layout and animations |
| `demos/` | One folder for each demo; `compiler/build.sh` rebuilds the WebAssembly compiler |
| `img/` | Pictures shown on the project cards |

## Credits

- The Sudoku demo uses [js-dos](https://github.com/caiiiycuk/js-dos) (GPL-2.0); see [its notice](demos/sudoku/vendor/NOTICE.txt).
- The compiler is built with [Emscripten](https://emscripten.org/).
- The visual style is inspired by the menus of Persona 3 Reload.
- Block Drop is an unofficial fan project, not affiliated with The Tetris Company.

## Contact

[GitHub](https://github.com/BaberSilver) · [LinkedIn](https://www.linkedin.com/in/baber-ali-dev/)
