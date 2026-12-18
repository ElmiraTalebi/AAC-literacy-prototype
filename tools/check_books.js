/* Checks data/books.js.  Run:  node tools/check_books.js */
global.window = {}; global.AAC = window.AAC = {};
require("../data/stories.js"); require("../data/books.js");
const SKILLS = ["naming", "sound", "rhyme", "first", "final", "blend", "word"], PICQ = ["rhyme", "first", "final", "blend", "word"];
let bad = 0; const letters = {};
AAC.BOOKS.forEach(b => {
  const J = b.journey, story = b.pages.filter(p => p.q && !p.practice);
  const failB = m => { bad++; console.log(b.id + ": " + m); };
  ["hero", "friend", "home"].concat(J.gifts).forEach(x => { const n = J[x] || x; if (!AAC.PICS[n]) failB("no picture called " + n); });
  if (J.gifts.length !== story.length) failB("there must be one thing in journey.gifts for every story sentence");
  if (J.places.length !== J.gifts.length + 1) failB("journey.places needs one place for every thing, plus one for the arrival");
  b.pages.forEach((p, n) => {
    const fail = m => { bad++; console.log(b.id + " sentence " + (n + 1) + ": " + m); };
    if (p.t.split(/\s+/).length > 7) fail("more than 7 words");
    if (!p.q) return;
    if (!p.key || !AAC.PICS[p.key]) fail("no key word, or no picture for it");
    if (!p.practice && J.gifts[story.indexOf(p)] !== p.key) fail("the key must be the thing at the same place in journey.gifts");
    if (!p.practice) { const l = p.q.naming[0]; if (letters[l]) fail("the letter " + l + " is already asked in " + letters[l]); letters[l] = b.id; if (p.q.sound[0] !== l) fail("the name and the sound question should be about the same letter"); if (p.key.indexOf(l) < 0) fail("there is no " + l + " in " + p.key); }
    SKILLS.forEach(s => {
      const q = p.q[s]; if (!q) return fail("no question for " + s);
      if (new Set(q.slice(0, 3)).size < 3) fail(s + ": the three choices must differ");
      if (PICQ.indexOf(s) >= 0) { q.slice(0, s === "blend" ? 3 : 4).forEach(x => { if (x && !AAC.PICS[x]) fail(s + ": no picture called " + x); }); if (q[0] === p.key) fail(s + ": the right answer must not be the thing the sentence is about"); }
      if ((s === "rhyme" || s === "blend") && !q[3]) fail(s + ": the extra (picture or sounds) is missing");
    });
  });
  console.log(b.id + ": " + story.length + " story sentences, letters " + story.map(p => p.q.naming[0]).join(" "));
});
console.log(bad ? bad + " problems" : "All stories are complete. Letters asked: " + Object.keys(letters).length + " of 26.");
process.exit(bad ? 1 : 0);
