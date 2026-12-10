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

const SECTIONS = {
  about: ["About", () => el("p", {}, CONTENT.about)],

  projects: ["Projects", () => {
    const grid = el("div", { class: "grid" }, ...CONTENT.projects.map((p) =>
      el("article", { class: "card" },
        el("h3", {}, p.title),
        p.year && el("p", { class: "muted small" }, p.year),
        el("p", {}, p.text),
        tagList(p.tags),
        el("div", { class: "actions" },
          p.demo && link(p.demo, "Play demo", "button"),
          p.code && link(p.code, "Code", "button secondary")))));
    return el("div", {}, STYLE.effects.projectFilter && filterBar(grid), grid);
  }],

  skills: ["Skills", () =>
    el("div", { class: "grid" }, ...Object.entries(CONTENT.skills).map(([group, items]) =>
      el("div", { class: "card" }, el("h3", {}, group), tagList(items)))),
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
