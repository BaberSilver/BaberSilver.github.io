/* =========================================================
   STYLE SETTINGS: choose how the site looks and moves.
   Change a value, save, then press Ctrl+Shift+R in the browser.
   ========================================================= */

const STYLE = {
  palette: "blue",       // "blue", "yellow", "red", "green", "copper" or "mono"
  mode: "dark",          // "light", "dark" or "auto" (follow the visitor's device)
  layout: "comfortable", // "comfortable", "compact" or "wide"

  projectPictures: true, // picture and number on each project card
  skills: "bands",       // "bands" (large rows that open) or "cards"
  // Ways to open a skill row, besides clicking it (only for "bands")
  skillOpen: {
    hover: true,         // resting the mouse on it
    keys: true,          // number keys, and arrow keys once a row is selected
    scroll: false,       // the row in the middle of the screen opens by itself
    showAll: true,       // an "Open all" button
  },
  sectionNumbers: true,  // big 01, 02... before each section title

  showStyleMenu: true,   // false = visitors cannot change the style

  effects: {
    ticker: true,        // moving strip of words under the opening
    typing: true,        // words typed and erased under your name
    reveal: true,        // content rises into view while scrolling
    pop: true,           // cards and buttons lift when pointed at
    stickyMenu: true,    // section menu stays at the top
    progressBar: true,   // thin bar showing how far down the page you are
    projectFilter: true, // buttons that show only one kind of project
  },
};
