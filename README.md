# Muhammad Baber Ali: Portfolio

**Visit it: <https://babersilver.github.io>**

[![The home page of the portfolio](screenshot.png)](https://babersilver.github.io)

I am a BS Computer Science student at FAST-NUCES Lahore, looking for internships in software development, backend, web, mobile, game development, compilers and security. This site shows my projects, and several of them run right in your browser.

## Try the demos

| Demo | What you are running | Source |
|---|---|---|
| [C-- compiler playground](https://babersilver.github.io/demos/compiler/) | My C++ compiler and interpreter, built to WebAssembly. Write your own program and see its tokens, syntax tree, three-address code and output. | [Compiler_C--](https://github.com/BaberSilver/Compiler_C--) |
| [Sudoku](https://babersilver.github.io/demos/sudoku/) | The original 8086 Assembly program in a DOS emulator | [SudukoGame](https://github.com/BaberSilver/SudukoGame) |
| [Block Drop](https://babersilver.github.io/demos/blockdrop/) | A JavaScript version of my C++ game | [Block_Drop](https://github.com/BaberSilver/Block_Drop) |
| [Bingo](https://babersilver.github.io/demos/bingo/) | A JavaScript version of my C++ game, with a computer opponent | [Bingo_Game](https://github.com/BaberSilver/Bingo_Game) |
| [Fences](https://babersilver.github.io/demos/fences/) | A JavaScript version of my Python game, with its minimax AI | [Fences-Game](https://github.com/BaberSilver/Fences-Game) |

## About the site

- Plain HTML, CSS and JavaScript, with no framework and no build step
- Choose your own colour, light or dark mode, and layout from the **Style** menu
- Filter projects by area, with screenshots of the demos on the cards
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
| `css/` | Colours, layout and animations |
| `demos/` | One folder for each demo |
| `img/` | Pictures shown on the project cards |

## Credits

- The Sudoku demo uses [js-dos](https://github.com/caiiiycuk/js-dos) (GPL-2.0); see [its notice](demos/sudoku/vendor/NOTICE.txt).
- The compiler is built with [Emscripten](https://emscripten.org/).
- The visual style is inspired by the menus of Persona 3 Reload.
- Block Drop is an unofficial fan project, not affiliated with The Tetris Company.

## Contact

[GitHub](https://github.com/BaberSilver) · [LinkedIn](https://www.linkedin.com/in/baber-ali-dev/)
