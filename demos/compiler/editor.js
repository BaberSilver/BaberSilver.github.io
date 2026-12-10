const $ = (id) => document.getElementById(id);
const TIME_LIMIT = 10000; // milliseconds
let worker, timer;

// The text between two headings of the compiler's console output.
function section(log, start, end) {
  const from = log.indexOf(start);
  if (from < 0) return "";
  const rest = log.slice(from + start.length);
  const to = end ? rest.indexOf(end) : -1;
  return (to < 0 ? rest : rest.slice(0, to)).trim();
}

function show({ log, truncated, crash }) {
  const ran = log.includes("Program output:");
  let result;
  if (ran) result = section(log, "Program output:", "Global activation record:") || "(the program printed nothing)";
  else if (log.includes("Semantic analysis failed")) result = log.slice(log.indexOf("Semantic analysis failed"));
  else result = log.split("\n").filter((line) => /^<ERROR|^Error|failed/.test(line)).join("\n") || "The program could not be compiled.";
  if (crash) result += `\n\nThe compiler crashed: ${crash}`;
  if (truncated) result += "\n\n(output cut off: too long)";

  $("result").textContent = result;
  const failed = crash || /^(Runtime error|Semantic analysis failed|<ERROR|Error)/m.test(result);
  $("result").classList.toggle("error", Boolean(failed) && (!ran || result.startsWith("Runtime error") || Boolean(crash)));
  // highlight the lines named in compile errors
  if (!ran) paintCode($("source").value, [...result.matchAll(/line (\d+)/g)].map((m) => Number(m[1])));
  const stages = {
    tokens: [tokensView, log.split("Lexical analysis")[0].replace("Enter the filename: ", "")],
    tree: [treeView, section(log, "Syntax tree:", "Three address code:")],
    tac: [tacView, section(log, "Three address code:", "Symbol table:")],
    symbols: [symbolsView, section(log, "Symbol table:", "Program output:")],
    globals: [memoryView, ran ? section(log, "Global activation record:") : ""],
  };
  for (const [id, [view, text]] of Object.entries(stages)) {
    $(id).replaceChildren(text.trim() ? view(text) : make("p", "muted", "Nothing to show: the program stopped before this stage."));
  }
}

function stop() {
  clearTimeout(timer);
  if (worker) worker.terminate();
  worker = null;
  $("run").disabled = false;
}

function run() {
  stop();
  $("run").disabled = true;
  ["tokens", "tree", "tac", "symbols", "globals"].forEach((id) => { $(id).replaceChildren(); });
  $("result").textContent = "Running...";
  $("result").classList.remove("error");
  paintCode($("source").value);
  worker = new Worker("worker.js");
  worker.onmessage = ({ data }) => { stop(); show(data); };
  worker.onerror = () => { stop(); $("result").textContent = "The compiler could not be loaded. Open the site through a web server, not as a file."; };
  timer = setTimeout(() => { stop(); $("result").textContent = `Stopped after ${TIME_LIMIT / 1000} seconds.`; }, TIME_LIMIT);
  worker.postMessage($("source").value);
}

const select = $("sample");
SAMPLES.forEach((s, i) => select.add(new Option(s.name, i)));
select.onchange = () => { $("source").value = SAMPLES[select.value].source; run(); };
$("run").onclick = run;
$("source").oninput = () => paintCode($("source").value);
$("source").onscroll = syncScroll;
$("source").onkeydown = (e) => {
  if (e.key === "Enter" && (e.ctrlKey || e.metaKey)) { e.preventDefault(); run(); }
  else if (e.key === "Tab" && !e.shiftKey) { e.preventDefault(); e.target.setRangeText("    ", e.target.selectionStart, e.target.selectionEnd, "end"); paintCode(e.target.value); }
};
select.onchange();
