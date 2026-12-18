/* Checks the rules written at the top of data/books.js.  Run:  node tools/check_books.js */
global.window = {}; global.AAC = window.AAC = {};
require("../data/stories.js"); require("../data/books.js");
let bad = 0;
const fail = (b, n, msg) => { bad++; console.log(b.id + " page " + (n + 1) + ": " + msg); };
AAC.BOOKS.forEach(b => {
  const shown = {}, asked = {};
  b.pages.forEach((p, n) => {
    String(p.pics || "").split(/\s+/).filter(Boolean).forEach(x => { if (!AAC.PICS[x]) fail(b, n, "no picture called " + x); });
    if (!AAC.BGS[p.bg]) fail(b, n, "no background called " + p.bg);
    if (n < 3 !== !!p.teach) fail(b, n, "the first 3 pages, and only those, are teaching pages");
    [p.teach, p.show].filter(Boolean).forEach(s => {
      const [l, w] = s.split(":");
      if (!new RegExp("\\b" + w + "\\b", "i").test(p.t)) fail(b, n, "the word \"" + w + "\" is not in the sentence");
      if (w.toLowerCase().indexOf(l) < 0) fail(b, n, "no " + l + " in " + w);
    });
    if (p.teach && b.letters.indexOf(p.teach[0]) >= 0) fail(b, n, "teaching letter " + p.teach[0] + " is also checked in this book");
    if (p.ask) {
      if ((shown[p.ask] || []).length < 2) fail(b, n, p.ask + " is asked before it was shown twice");
      if (p.show && p.show[0] === p.ask) fail(b, n, p.ask + " is shown and asked on the same page");
      if (asked[p.ask]) fail(b, n, p.ask + " is asked twice");
      asked[p.ask] = 1;
    }
    if (p.show) { (shown[p.show[0]] = shown[p.show[0]] || []).push(n); if (b.letters.indexOf(p.show[0]) < 0) fail(b, n, "shows " + p.show[0] + ", which is not one of this book's letters"); }
    if (p.t.split(/\s+/).length > 7) fail(b, n, "more than 7 words");
  });
  b.letters.split("").forEach(l => { if (!asked[l]) fail(b, b.pages.length - 1, l + " is never asked"); });
  console.log(b.id, b.title, "-", b.pages.length, "pages,", b.letters.length, "letters");
});
console.log(bad ? bad + " problems" : "All books follow the rules.");
process.exit(bad ? 1 : 0);
