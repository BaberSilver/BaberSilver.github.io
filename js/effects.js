/* The moving parts of the home page. Switch them on or off in style-settings.js. */
(() => {
  const still = matchMedia("(prefers-reduced-motion: reduce)").matches;
  const on = STYLE.effects;

  // typing: type a word, pause, erase it, move to the next
  const typed = document.querySelector(".typing .word");
  if (typed) {
    const words = CONTENT.typingWords;
    let word = 0, length = 0, erasing = false;
    const step = () => {
      length += erasing ? -1 : 1;
      typed.textContent = words[word].slice(0, length);
      let wait = erasing ? 45 : 90;
      if (!erasing && length === words[word].length) { erasing = true; wait = 1400; }
      else if (erasing && length === 0) { erasing = false; word = (word + 1) % words.length; wait = 300; }
      setTimeout(step, wait);
    };
    if (still) typed.textContent = words.join(", ");
    else step();
  }

  // reveal: add the animation when something scrolls into view
  if (on.reveal && !still && "IntersectionObserver" in window) {
    const watcher = new IntersectionObserver((entries) => entries.forEach((entry) => {
      if (!entry.isIntersecting) return;
      entry.target.classList.add("shown");
      watcher.unobserve(entry.target);
    }));
    const watch = (node, i) => {
      node.classList.add("reveal");
      node.style.setProperty("--delay", `${(i % 3) * 0.1}s`);
      watcher.observe(node);
    };
    const selector = "section h2, section > p, section .card, section .row, section .about-box, #certificates li";
    document.querySelectorAll(selector).forEach(watch);
    // The GitHub list arrives later, so watch for it too.
    new MutationObserver((changes) => changes.forEach((c) =>
      [...c.addedNodes].filter((n) => n.matches?.(".card")).forEach(watch)))
      .observe(document.getElementById("main"), { childList: true, subtree: true });
  }

  // progress bar, shrinking menu and highlighted menu link
  const nav = document.querySelector("nav");
  const bar = document.createElement("div");
  bar.className = "progress";
  if (on.progressBar) document.body.append(bar);
  const sections = [...document.querySelectorAll("main section")];
  const onScroll = () => {
    const room = document.documentElement.scrollHeight - innerHeight;
    bar.style.transform = `scaleX(${room > 0 ? scrollY / room : 0})`;
    nav.classList.toggle("stuck", on.stickyMenu && nav.getBoundingClientRect().top <= 0);
    const here = sections.filter((s) => s.getBoundingClientRect().top < innerHeight / 3).pop();
    nav.querySelectorAll("a").forEach((a) => a.classList.toggle("active", here?.id === a.hash.slice(1)));
  };
  addEventListener("scroll", onScroll, { passive: true });
  onScroll();
})();
