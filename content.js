// Hark فارسی: وزیرمتن + راست‌چین هوشمند، بدون دست زدن به چیدمان کلی صفحه
(() => {
  const FA = /[\u0600-\u06FF\u0750-\u077F\uFB50-\uFDFF\uFE70-\uFEFF]/;
  const STRONG = /[A-Za-z\u00C0-\u024F\u0600-\u06FF\u0750-\u077F\uFB50-\uFDFF\uFE70-\uFEFF]/;
  const BLOCKS = "p, li, h1, h2, h3, h4, h5, h6, blockquote, td, th, dd, dt, figcaption";
  const SKIP = "pre, code, kbd, samp, svg, script, style";

  // جهت متن را از اولین حرف قوی‌اش تشخیص می‌دهد
  const isRtlText = (text) => {
    const m = text && text.match(STRONG);
    return !!m && FA.test(m[0]);
  };

  const mark = (el) => {
    if (!(el instanceof HTMLElement) || el.closest(SKIP)) return;
    const want = isRtlText(el.textContent) ? "rtl" : "ltr";
    if (el.getAttribute("dir") !== want) el.setAttribute("dir", want);
  };

  // div/span هایی که خودشان مستقیم متن دارند (مثل حباب‌های چت)
  const markLeafText = (root) => {
    const walker = document.createTreeWalker(root, NodeFilter.SHOW_TEXT, {
      acceptNode: (n) => (FA.test(n.nodeValue) ? NodeFilter.FILTER_ACCEPT : NodeFilter.FILTER_REJECT),
    });
    let n;
    while ((n = walker.nextNode())) {
      const el = n.parentElement;
      if (!el || el.closest(SKIP) || el.closest(BLOCKS)) continue;
      const tag = el.tagName;
      if (tag === "DIV" || tag === "SPAN") {
        // فقط عنصر متنی، نه ظرف‌های چیدمان (flex/grid)
        const d = getComputedStyle(el).display;
        if (d.includes("flex") || d.includes("grid")) continue;
        el.setAttribute("data-hv-rtl", "");
        mark(el);
      }
    }
  };

  const process = (root = document.body) => {
    if (!root) return;
    if (root.matches?.(BLOCKS)) mark(root);
    root.querySelectorAll?.(BLOCKS).forEach(mark);
    root.querySelectorAll?.("ul, ol").forEach(mark);
    root.querySelectorAll?.("textarea, input[type=text], input:not([type]), input[type=search], [contenteditable=true]")
      .forEach((el) => el.getAttribute("dir") || el.setAttribute("dir", "auto"));
    markLeafText(root);
  };

  // کار را برای متن‌هایی که بعداً اضافه می‌شوند (پیام‌های تازه، استریم) هم انجام می‌دهد
  let queued = new Set(), scheduled = false;
  const flush = () => {
    scheduled = false;
    const items = [...queued]; queued.clear();
    items.forEach((el) => el.isConnected && process(el));
  };
  const queue = (el) => {
    if (!el) return;
    queued.add(el.closest?.(BLOCKS) || el);
    if (!scheduled) { scheduled = true; requestAnimationFrame(flush); }
  };

  const start = () => {
    process();
    new MutationObserver((muts) => {
      for (const m of muts) {
        if (m.type === "characterData") queue(m.target.parentElement);
        else m.addedNodes.forEach((n) => queue(n.nodeType === 1 ? n : n.parentElement));
      }
    }).observe(document.body, { childList: true, subtree: true, characterData: true });
  };

  if (document.body) start();
  else document.addEventListener("DOMContentLoaded", start, { once: true });
})();
