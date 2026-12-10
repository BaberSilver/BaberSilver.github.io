// The "Style" menu shown on every page. Defaults come from style-settings.js.
(() => {
  const root = document.documentElement;
  const CHOICES = {
    palette: { label: "Colour", options: ["blue", "yellow", "red", "green", "copper", "mono"] },
    mode: { label: "Mode", options: ["light", "dark", "auto"] },
    layout: { label: "Layout", options: ["comfortable", "compact", "wide"] },
  };
  // Saved choices are forgotten when you change the defaults, so your edits always show.
  const defaults = JSON.stringify([STYLE.palette, STYLE.mode, STYLE.layout]);
  let saved = {};
  try {
    const stored = JSON.parse(localStorage.getItem("style"));
    if (stored && stored.defaults === defaults) saved = stored.choices;
  } catch {} // storage can be blocked; the menu still works for this visit

  const current = { palette: STYLE.palette, mode: STYLE.mode, layout: STYLE.layout, ...(STYLE.showStyleMenu ? saved : {}) };

  function apply() {
    root.dataset.palette = current.palette;
    root.dataset.layout = current.layout;
    if (current.mode === "auto") delete root.dataset.mode;
    else root.dataset.mode = current.mode;
  }
  apply(); // before the page draws, so there is no flash
  if (STYLE.sectionNumbers) root.classList.add("numbered");
  for (const [name, on] of Object.entries(STYLE.effects)) if (on) root.classList.add(`fx-${name}`);

  if (!STYLE.showStyleMenu) return;
  addEventListener("DOMContentLoaded", () => {
    const menu = document.createElement("details");
    menu.className = "style-menu";
    const summary = document.createElement("summary");
    summary.textContent = "\u{1F3A8} Style";
    const panel = document.createElement("div");

    for (const [key, { label, options }] of Object.entries(CHOICES)) {
      const group = document.createElement("fieldset");
      const legend = document.createElement("legend");
      legend.textContent = label;
      group.append(legend, ...options.map((value) => {
        const button = document.createElement("button");
        button.type = "button";
        button.textContent = value;
        button.dataset.key = key;
        button.dataset.value = value;
        button.onclick = () => {
          current[key] = value;
          apply();
          mark();
          try { localStorage.setItem("style", JSON.stringify({ defaults, choices: current })); } catch {}
        };
        return button;
      }));
      panel.append(group);
    }
    const mark = () => panel.querySelectorAll("button").forEach((b) =>
      b.setAttribute("aria-pressed", current[b.dataset.key] === b.dataset.value));
    mark();
    menu.append(summary, panel);
    document.body.prepend(menu);
    addEventListener("click", (e) => { if (!menu.contains(e.target)) menu.open = false; });
    addEventListener("keydown", (e) => { if (e.key === "Escape") menu.open = false; });
  });
})();
