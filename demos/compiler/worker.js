// Runs the compiler away from the page, so a long program cannot freeze it.
importScripts("compiler.js");

const MAX_LINES = 5000; // keeps a program that prints forever from filling memory

onmessage = async ({ data: source }) => {
  const lines = [];
  const keep = (text) => { if (lines.length < MAX_LINES) lines.push(text); };
  try {
    // The compiler asks "Enter the filename:", so type the answer for it.
    const input = [..."input.cpp\n"].map((c) => c.charCodeAt(0));
    let status = 0;
    const compiler = await createCompiler({
      print: keep,
      printErr: keep,
      stdin: () => (input.length ? input.shift() : null),
      onExit: (code) => { status = code; },
    });
    compiler.FS.writeFile("input.cpp", source);
    try {
      compiler.callMain([]);
    } catch (e) {
      if (e.name !== "ExitStatus") throw e;
      status = e.status;
    }
    postMessage({ log: lines.join("\n"), status, truncated: lines.length >= MAX_LINES });
  } catch (e) {
    postMessage({ log: lines.join("\n"), crash: String(e) });
  }
};
