// Turns the compiler's printed text into pictures and tables.
// Everything is added with textContent, so code typed by a visitor is never run as HTML.
function make(tag, className, ...children) {
  const node = document.createElement(tag);
  if (className) node.className = className;
  node.append(...children.filter((c) => c !== null && c !== undefined && c !== false));
  return node;
}

const lines = (text) => text.split("\n").filter((line) => line.trim());

function table(headings, rows) {
  return make("table", "", make("thead", "", make("tr", "", ...headings.map((h) => make("th", "", h)))),
    make("tbody", "", ...rows.map((row) => make("tr", "", ...row.map((cell) => make("td", "", cell))))));
}

// 1. Tokens as chips, coloured by kind.   Input lines look like <IDENTIFIER, x>
function tokensView(text) {
  const chips = lines(text).map((line) => line.match(/^<([A-Z_]+), ([\s\S]*)>$/)).filter(Boolean)
    .map(([, kind, value]) => make("span", `token ${kind.toLowerCase()}`,
      make("b", "", value), make("small", "", kind.replace("_", " ").toLowerCase())));
  return make("div", "tokens", ...chips);
}

// 2. Syntax tree, drawn top-down.   Input is the compiler's ├── drawing; each level is 4 characters wide.
function treeView(text) {
  const roots = [], parents = [];
  for (const line of lines(text)) {
    const at = line.search(/[├└]/);
    const depth = at < 0 ? 0 : at / 4 + 1;
    const node = { label: at < 0 ? line.trim() : line.slice(at + 4), children: [] };
    (depth ? parents[depth - 1].children : roots).push(node);
    parents[depth] = node;
  }
  const draw = (node) => {
    const label = make(node.children.length ? "button" : "span", node.children.length ? "node" : "node leaf", node.label);
    const item = make("li", "", label, node.children.length ? make("ul", "", ...node.children.map(draw)) : null);
    if (node.children.length) {
      label.type = "button";
      label.title = "Click to fold or unfold";
      label.onclick = () => item.classList.toggle("folded");
    }
    return item;
  };
  return make("div", "tree", make("ul", "", ...roots.map(draw)));
}

// 3. Three-address code as a numbered listing with coloured parts.
function tacView(text) {
  const kind = (word) =>
    /^(if|goto|return|call|param|endfunc)$/.test(word) ? "keyword" :
    /^t\d+$/.test(word) ? "temp" :
    /^L\d+:?$/.test(word) ? "label" :
    /^(-?\d+|'.*')$/.test(word) ? "number" : "";
  return make("ol", "tac", ...lines(text).map((line) => {
    const heading = !line.startsWith(" ") && line.endsWith(":");
    const words = line.trim().split(/(\s+|,)/).map((w) => (kind(w) ? make("span", kind(w), w) : w));
    return make("li", heading ? (/^L\d+:$/.test(line) ? "at-label" : "at-function") : line === "endfunc" ? "at-end" : "", ...words);
  }));
}

// 4. Symbol table: one table per scope, indented the way the scopes nest.
function symbolsView(text) {
  const scopes = [];
  const open = []; // the scope at each indent level
  for (const line of lines(text)) {
    const level = (line.length - line.trimStart().length) / 2;
    const scope = line.trim().match(/^Scope: (.*)$/);
    if (scope) {
      open[level] = { name: scope[1], level, rows: [] };
      scopes.push(open[level]);
      continue;
    }
    const entry = line.trim().match(/^(\S+) : (\w+), (.*?)(?:, line (\d+))?$/);
    if (entry && open[level - 1]) open[level - 1].rows.push([entry[1], entry[2], entry[3], entry[4] || "-"]);
  }
  return make("div", "", ...scopes.filter((s) => s.rows.length).map((s) => {
    const box = make("div", "scope", make("h4", "", `Scope: ${s.name}`), table(["Name", "Kind", "Type", "Line"], s.rows));
    box.style.marginLeft = `${s.level * 1.5}rem`;
    return box;
  }));
}

// 5. Memory after running: one table per activation record.
function memoryView(text) {
  const records = [{ name: "Global variables", rows: [] }];
  for (const line of lines(text)) {
    const record = line.match(/^Activation record of (\S+) \((.*)\):$/);
    const value = line.trim().match(/^(int|char) (\S+) = (.*)$/);
    const returned = line.trim().match(/^return value = (.*)$/);
    const current = records[records.length - 1];
    if (record) records.push({ name: `Function ${record[1]}, ${record[2]}`, rows: [] });
    else if (value) current.rows.push([value[2], value[1], value[3]]);
    else if (returned) current.rows.push(["return value", "", returned[1]]);
  }
  return make("div", "records", ...records.map((r) => make("div", "scope", make("h4", "", r.name),
    r.rows.length ? table(["Name", "Type", "Value"], r.rows) : make("p", "muted", "No variables."))));
}
