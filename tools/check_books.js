/* THE CONTENT CHECK. Run:  node tools/check_books.js   (after every change to a story)
   The rules are in js/check.js. A story with problems must not be used; the app refuses to start it. */
global.window = { AAC: {} }; global.AAC = window.AAC;
require("../data/stories.js"); require("../data/words.js"); require("../data/books.js"); require("../js/check.js");
let bad = 0; const letters = {};
AAC.BOOKS.forEach(b => {
  const out = AAC.check(b); bad += out.length;
  b.pages.filter(p => p.q && !p.practice).forEach(p => { letters[p.q.naming[0]] = 1; });
  console.log(b.id + ": " + (out.length ? out.length + " problems" : "ok") + ", letters " + b.pages.filter(p => p.q && !p.practice).map(p => p.q.naming[0]).join(" "));
  out.forEach(m => console.log("   " + m));
});
console.log(bad ? bad + " problems. Do not use these stories until they are fixed." : "All stories pass. Letters asked: " + Object.keys(letters).length + " of 26.");
process.exit(bad ? 1 : 0);
