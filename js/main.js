/* Builds the page from CONTENT (content.js). You do not need to edit this to change text. */

// el("a", {href: "..."}, "label", otherElement) -> an element
function el(tag, attrs = {}, ...children) {
  const node = document.createElement(tag);
  for (const [key, value] of Object.entries(attrs)) node.setAttribute(key, value);
  node.append(...children.filter(Boolean));
  return node;
}

const link = (href, label, cls = "") =>
  el("a", { href, class: cls, ...(href.startsWith("http") ? { target: "_blank", rel: "noopener" } : {}) }, label);

const tagList = (items) => el("ul", { class: "tags" }, ...items.map((t) => el("li", {}, t)));

// Buttons that show only the projects with matching tags.
function filterBar(grid) {
  const bar = el("div", { class: "chips" });
  const choose = (name) => {
    bar.querySelectorAll("button").forEach((b) => b.setAttribute("aria-pressed", b.textContent === name));
    CONTENT.projects.forEach((project, i) => {
      const card = grid.children[i];
      card.hidden = name !== "All" && !project.tags.some((t) => CONTENT.filters[name].includes(t));
      card.classList.remove("reveal", "enter");
      void card.offsetWidth; // restarts the animation
      card.classList.add("enter");
    });
  };
  bar.append(...["All", ...Object.keys(CONTENT.filters)].map((name) => {
    const button = el("button", { type: "button", class: "chip", "aria-pressed": name === "All" }, name);
    button.onclick = () => choose(name);
    return button;
  }));
  return bar;
}

// The picture on a project card, with its number. Without an image it shows the first letter.
function picture(project, i) {
  const content = project.image
    ? el("img", { src: project.image, alt: `Screenshot of ${project.title}`, loading: "lazy", width: "560", height: "350" })
    : el("span", { class: "letter", "aria-hidden": "true" }, project.title[0]);
  const frame = el("div", { class: "picture" }, content, el("span", { class: "number" }, String(i + 1).padStart(2, "0")));
  if (!project.demo) return frame;
  return el("a", { href: project.demo, class: "picture-link", "aria-label": `Play ${project.title}` }, frame);
}

// Skills as large rows that open on click. "Used in" is worked out from the project tags.
function skillBands() {
  const rows = Object.entries(CONTENT.skills).map(([group, items], i) => {
    const used = CONTENT.projects
      .filter((p) => p.tags.some((tag) => items.includes(tag.replace(/(\+\+)\d+$/, "$1"))))
      .map((p) => p.title.split(":")[0]);
    const row = el("details", { class: "band", name: "skills" },
      el("summary", {}, el("span", { class: "number" }, String(i + 1).padStart(2, "0")), el("span", { class: "title" }, group)),
      tagList(items),
      used.length && el("p", { class: "muted small" }, `Used in: ${used.join(", ")}`));
    if (i === 0) row.setAttribute("open", "");
    return row;
  });
  const box = el("div", { class: "bands" }, ...rows);
  openingWays(box, rows);
  return box;
}

// The slanted strip of moving words. The track holds two identical halves and slides by one half,
// so each half must be wider than any screen: that is why the words are repeated.
function ticker() {
  const half = () => el("span", {}, ...Array.from({ length: 5 }, () => CONTENT.ticker).flat().map((w) => el("b", {}, w)));
  return el("div", { class: "ticker", "aria-hidden": "true" },
    el("div", { class: "ticker-frame" }, el("div", { class: "ticker-track" }, half(), half())));
}

// Wraps the words listed in CONTENT.highlights in <mark>, so they stand out.
function highlighted(text) {
  const words = [...CONTENT.highlights].sort((a, b) => b.length - a.length)
    .map((w) => w.replace(/[.*+?^${}()|[\]\\]/g, "\\$&"));
  if (!words.length) return [text];
  return text.split(new RegExp(`\\b(${words.join("|")})\\b`)) // whole words only
    .map((part, i) => (i % 2 ? el("mark", {}, part) : part));
}

// The other ways to open a skill row (click and tap always work). Chosen in style-settings.js.
function openingWays(box, rows) {
  const ways = STYLE.skillOpen;
  const open = (row) => { row.open = true; };

  if (ways.hover) rows.forEach((row) => {
    let timer;
    // opens once the pointer rests, so rows do not jump around while you move across them
    row.addEventListener("pointermove", (e) => {
      if (e.pointerType !== "mouse") return;
      clearTimeout(timer);
      timer = setTimeout(() => open(row), 180);
    });
    row.addEventListener("pointerleave", () => clearTimeout(timer));
  });

  if (ways.keys) addEventListener("keydown", (e) => {
    if (e.ctrlKey || e.metaKey || e.altKey || e.target.matches("input, textarea, select")) return;
    const { top, bottom } = box.getBoundingClientRect();
    if (top > innerHeight || bottom < 0) return; // only while the skills are on screen
    const focused = rows.indexOf(e.target.closest?.(".band"));
    let next = Number(e.key) - 1;
    if (focused >= 0 && e.key === "ArrowDown") next = (focused + 1) % rows.length;
    if (focused >= 0 && e.key === "ArrowUp") next = (focused + rows.length - 1) % rows.length;
    if (!rows[next]) return;
    e.preventDefault();
    open(rows[next]);
    rows[next].querySelector("summary").focus();
  });

  if (ways.scroll && "IntersectionObserver" in window) {
    const middle = new IntersectionObserver(
      (entries) => entries.forEach((entry) => entry.isIntersecting && open(entry.target)),
      { rootMargin: "-45% 0px -45% 0px" });
    rows.forEach((row) => middle.observe(row));
  }

  const tips = [ways.hover && "rest the pointer on a row", ways.keys && `press 1 to ${rows.length}`, ways.scroll && "just scroll"].filter(Boolean);
  const bar = el("div", { class: "band-bar" },
    tips.length && el("p", { class: "muted small tips" }, `Open a row: ${tips.join(", ")}, or click.`));
  if (ways.showAll) {
    const button = el("button", { type: "button", class: "chip", "aria-pressed": "false" }, "Open all");
    button.onclick = () => {
      const all = button.getAttribute("aria-pressed") === "false";
      rows.forEach((row, i) => {
        if (all) row.removeAttribute("name"); // rows with the same name close each other
        row.open = all || i === 0;
        if (!all) row.setAttribute("name", "skills");
      });
      button.setAttribute("aria-pressed", all);
      button.textContent = all ? "Close all" : "Open all";
    };
    bar.append(button);
  }
  box.prepend(bar);
}

const SECTIONS = {
  about: ["About", () => el("div", { class: "about-box" }, el("p", {}, ...highlighted(CONTENT.about)))],

  projects: ["Projects", () => {
    const grid = el("div", { class: "grid" }, ...CONTENT.projects.map((p, i) =>
      el("article", { class: "card" },
        STYLE.projectPictures && picture(p, i),
        el("h3", {}, p.title),
        p.year && el("p", { class: "muted small" }, p.year),
        el("p", {}, p.text),
        tagList(p.tags),
        el("div", { class: "actions" },
          p.demo && link(p.demo, p.demoLabel || "Play demo", "button"),
          p.code && link(p.code, "Code", "button secondary")))));
    return el("div", {}, STYLE.effects.projectFilter && filterBar(grid), grid);
  }],

  skills: ["Skills", () => STYLE.skills === "bands"
    ? skillBands()
    : el("div", { class: "grid" }, ...Object.entries(CONTENT.skills).map(([group, items]) =>
        el("div", { class: "card" }, el("h3", {}, group), tagList(items)))),
  ],

  contact: ["Contact", () =>
    el("div", { class: "closing" },
      el("p", { class: "big" }, CONTENT.contact.title),
      el("p", {}, CONTENT.contact.text),
      el("div", { class: "actions" },
        link(CONTENT.links.linkedin, "Message me on LinkedIn", "button"),
        link(CONTENT.links.github, "See my code", "button secondary"),
        CONTENT.links.email && link(`mailto:${CONTENT.links.email}`, "Email", "button secondary"))),
  ],

  education: ["Education", () =>
    el("div", {}, ...CONTENT.education.map((e) =>
      el("div", { class: "row" },
        el("div", {}, el("strong", {}, e.place), el("div", {}, e.what)),
        el("span", { class: "muted" }, e.when)))),
  ],

  certificates: ["Certificates", () =>
    el("ul", {}, ...CONTENT.certificates.map((c) => el("li", {}, link(c.url, c.name)))),
  ],

  repos: ["All GitHub repositories", () => {
    const box = el("div", { class: "grid" });
    loadRepos(box);
    return box;
  }],
};

// Reads the public repository list from GitHub, so new repos appear without editing the site.
async function loadRepos(box) {
  try {
    const response = await fetch(`https://api.github.com/users/${CONTENT.githubUser}/repos?per_page=100&sort=pushed`);
    if (!response.ok) throw new Error(response.status);
    const repos = (await response.json()).filter((r) => !r.fork && r.size > 0 && r.name !== CONTENT.githubUser); // skip the profile README repo
    box.append(...repos.map((r) =>
      el("div", { class: "card" },
        el("h3", {}, link(r.html_url, r.name)),
        r.description && el("p", {}, r.description),
        el("p", { class: "muted small" }, [r.language, `updated ${r.pushed_at.slice(0, 10)}`].filter(Boolean).join(" · ")))));
  } catch {
    box.append(el("p", {}, "The list could not be loaded. ", link(CONTENT.links.github, "See them on GitHub.")));
  }
}

function render() {
  // The logo file named in content.js is used by the page background and the Contact section.
  if (CONTENT.logo && CONTENT.logo.image) document.documentElement.style.setProperty("--logo", `url("${new URL(CONTENT.logo.image, document.baseURI).href}")`);
  const { links } = CONTENT;
  document.getElementById("hero").append(
    el("p", { class: "status" }, CONTENT.status),
    el("h1", {}, CONTENT.name),
    STYLE.effects.typing && el("p", { class: "typing" }, "I build ", el("span", { class: "word" }), el("span", { class: "caret" })),
    el("p", { class: "headline" }, CONTENT.headline),
    el("p", { class: "muted" }, CONTENT.location),
    el("div", { class: "actions" },
      link(links.github, "GitHub", "button"),
      link(links.linkedin, "LinkedIn", "button"),
      links.email && link(`mailto:${links.email}`, "Email", "button secondary")));
  if (STYLE.effects.ticker) document.getElementById("main").before(ticker());

  // The menu sits outside the header so that it can stay at the top while scrolling.
  document.getElementById("main").before(
    el("nav", { class: "page" }, ...CONTENT.sections.map((id) => link(`#${id}`, SECTIONS[id][0]))));

  for (const id of CONTENT.sections) {
    const [title, build] = SECTIONS[id];
    document.getElementById("main").append(el("section", { id }, el("h2", {}, title), build()));
  }

  document.getElementById("footer").append(el("p", { class: "muted small" }, `© ${new Date().getFullYear()} ${CONTENT.name}`));
}

render();
