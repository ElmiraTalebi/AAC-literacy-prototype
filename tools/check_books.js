/* Checks data/books.js.  Run:  node tools/check_books.js */
global.window = {}; global.AAC = window.AAC = {};
require("../data/stories.js"); require("../data/books.js");
const SKILLS = ["naming", "sound", "rhyme", "first", "final", "blend", "word"], PICQ = ["rhyme", "first", "final", "blend", "word"];
let bad = 0;
AAC.BOOKS.forEach(b => b.pages.forEach((p, n) => {
  const fail = m => { bad++; console.log(b.id + " page " + (n + 1) + ": " + m); };
  String(p.pics || "").split(/\s+/).filter(Boolean).forEach(x => { if (!AAC.PICS[x]) fail("no picture called " + x); });
  String(p.pics || "").split(/\s+/).filter(Boolean).forEach(x => { if (!b.stage[x]) fail("no place on the stage for " + x); });
  if (p.t.split(/\s+/).length > 7) fail("more than 7 words");
  if (!p.q) return;
  SKILLS.forEach(s => {
    const q = p.q[s]; if (!q) return fail("no question for " + s);
    if (new Set(q.slice(0, 3)).size < 3) fail(s + ": the three choices must differ");
    if (PICQ.indexOf(s) >= 0) q.slice(0, 3).forEach(x => { if (!AAC.PICS[x]) fail(s + ": no picture called " + x); });
    if (s !== "naming" && s !== "sound" && s !== "word" && !q[3]) fail(s + ": the extra (word or sound) is missing");
  });
}));
console.log(bad ? bad + " problems" : "The book is complete: " + AAC.BOOKS[0].pages.filter(p => p.q && !p.practice).length + " story sentences with questions, " + AAC.BOOKS[0].pages.filter(p => p.practice).length + " practice sentences.");
process.exit(bad ? 1 : 0);
