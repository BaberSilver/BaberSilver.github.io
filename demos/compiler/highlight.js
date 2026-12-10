// Colours the C-- code and numbers the lines. Text is only ever added as text, never as HTML.
const PATTERN = /(\/\*[\s\S]*?(?:\*\/|$)|\/\/.*)|('(?:\\.|[^'\\\n])'|\b\d+\b)|\b(int|char)\b|\b(if|else|while|return)\b|\b([A-Za-z_]\w*)(?=\s*\()/g;
const KINDS = ["comment", "number", "type", "keyword", "function"]; // same order as the groups above

function paintCode(source, badLines = []) {
  const parts = [];
  let end = 0;
  for (const match of source.matchAll(PATTERN)) {
    const span = document.createElement("span");
    span.className = KINDS[match.slice(1).findIndex((group) => group !== undefined)];
    span.textContent = match[0];
    parts.push(source.slice(end, match.index), span);
    end = match.index + match[0].length;
  }
  parts.push(source.slice(end), "\n ");
  document.getElementById("paint").replaceChildren(...parts);

  const count = source.split("\n").length;
  document.getElementById("gutter").replaceChildren(...Array.from({ length: count + 1 }, (_, i) => {
    const line = document.createElement("span");
    line.textContent = i < count ? i + 1 : " ";
    if (badLines.includes(i + 1)) line.className = "bad";
    return line;
  }));
  syncScroll();
}

function syncScroll() {
  const source = document.getElementById("source");
  const paint = document.getElementById("paint");
  paint.scrollTop = source.scrollTop;
  paint.scrollLeft = source.scrollLeft;
  document.getElementById("gutter").scrollTop = source.scrollTop;
}
