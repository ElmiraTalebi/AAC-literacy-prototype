/* THE CONTENT CHECK, used by the app and by tools/check_books.js.
   AAC.check(book) returns the list of problems of one story; an empty list means the story may be used.
   Every question is checked BY SOUND (data/words.js), not by spelling: exactly one right answer, no wrong choice that is also right,
   the picture shown is the word that is asked about, and nothing shown in practice is asked again as a scored question in the same story.
   The app does not let a story with problems be started. */
(function () {
  const AAC = window.AAC;
  const W = AAC.WORDS, LS = AAC.LETTERSOUND, VOW = { a: 1, e: 1, i: 1, o: 1, u: 1, aw: 1, ay: 1, ee: 1, eye: 1, oo: 1, ar: 1, uh: 1 };
  const ph = w => (W[w] || "").split(" "), first = w => ph(w)[0], last = w => ph(w).slice(-1)[0];
  const rime = w => { const p = ph(w); let k = p.length - 1; while (k > 0 && !VOW[p[k]]) k--; while (k > 0 && VOW[p[k - 1]]) k--; return p.slice(k).join(" "); };   // from the last vowel on
  const SKILLS = ["naming", "sound", "rhyme", "first", "final", "blend", "word"];
  AAC.check = function (book) {                // returns a list of problems for one story
    const letters = {};                    // the letters the other stories ask about: every letter is asked once
    AAC.BOOKS.forEach(o => { if (o !== book) o.pages.forEach(p => { if (p.q && !p.practice) letters[p.q.naming[0]] = o.id; }); });
    const out = [], J = book.journey, story = book.pages.filter(p => p.q && !p.practice), scored = {}, shown = {};
    const say = (n, m) => out.push("sentence " + (n + 1) + ": " + m);
    ["hero", "friend", "home"].map(x => J[x]).concat(J.gifts).forEach(x => { if (!AAC.PICS[x]) out.push("no picture called " + x); });
    if (J.gifts.length !== story.length) out.push("there must be one thing in journey.gifts for every story sentence");
    if (J.places.length !== J.gifts.length + 1) out.push("journey.places needs one place for every thing, plus one for the arrival");
    book.pages.forEach((p, n) => {
      const fail = m => say(n, m);
      if (p.t.split(/\s+/).length > 7) fail("more than 7 words");
      if (!p.q) return;
      if (!p.key || !AAC.PICS[p.key] || !W[p.key]) fail("the key word needs a picture and a line in data/words.js");
      if (!p.practice && J.gifts[story.indexOf(p)] !== p.key) fail("the key must be the thing at the same place in journey.gifts");
      SKILLS.forEach(s => {
        const q = p.q[s];
        /* a sentence may go without a rhyme, first-sound, last-sound or blending question: it is asked only where the thing in the scene offers a sound one */
        if (!q) { if (s === "naming" || s === "sound" || s === "word") fail("no question for " + s); return; }
        const ans = q[0], foils = [q[1], q[2]], f = m => fail(s + ": " + m);
        if (new Set(q.slice(0, 3)).size < 3) f("the three choices must differ");
        (p.practice ? (shown[s] = shown[s] || []) : (scored[s] = scored[s] || [])).push(ans);
        if (s === "naming" || s === "sound") {
          if (p.key.indexOf(ans) < 0) f("there is no letter " + ans + " in " + p.key);
          if (ph(p.key).join(" ").indexOf(LS[ans]) < 0) f("the letter " + ans + " does not say " + LS[ans] + " in " + p.key);
          if (s === "sound") foils.forEach(x => { if (LS[x].split(" ")[0] === LS[ans].split(" ")[0]) f("the wrong choice " + x + " can say the same sound as " + ans); });
          if (!p.practice && s === "naming") { if (letters[ans]) f("the letter " + ans + " is already asked in " + letters[ans]); letters[ans] = book.id; if (p.q.sound[0] !== ans) f("the name and the sound question should be about the same letter"); }
          return;
        }
        q.slice(0, 3).forEach(x => { if (!AAC.PICS[x] || !W[x]) f(x + " needs a picture and a line in data/words.js"); });
        if (ans === p.key) f("the right answer must not be the thing the sentence is about");
        if (s === "word" || s === "blend") {
          foils.forEach(x => { if (x === p.key) f("the thing in the scene (" + x + ") must not be a wrong choice: it would draw the child to it"); });
          if (!p.practice) { const k = story.indexOf(p), met = J.gifts.slice(0, k).concat([J.friend]); if (met.indexOf(ans) < 0) f("the word asked about (" + ans + ") should be something already met in this story"); }
        }
        if ((s === "first" || s === "final") && q[3]) f("the question must be about the thing in the scene (" + p.key + "), not about " + q[3]);
        if (s === "rhyme" && q[3] !== p.key) f("the question must be about the thing in the scene (" + p.key + "), not about " + q[3]);
        if (s === "first" || s === "final" || s === "rhyme") {
          const T = s === "rhyme" ? q[3] : q[3] || p.key, fn = s === "first" ? first : s === "final" ? last : rime, word = { first: "start like", final: "end like", rhyme: "rhyme with" }[s];
          if (!T || !AAC.PICS[T] || !W[T]) return f("the word to compare with needs a picture and a line in data/words.js");
          if (q.slice(0, 3).indexOf(T) >= 0) f("the word to compare with (" + T + ") is also one of the choices");
          if (fn(ans) !== fn(T)) f(ans + " does not " + word + " " + T);
          foils.forEach(x => { if (fn(x) === fn(T)) f("the wrong choice " + x + " also " + { first: "starts like", final: "ends like", rhyme: "rhymes with" }[s] + " " + T); });
        }
        if (s === "blend") {
          if (!q[3]) return f("the sounds are missing");
          if (q[3].replace(/ /g, "") !== ph(ans).join("")) f("the sounds " + q[3] + " do not make " + ans + " (" + W[ans] + ")");
        }
      });
    });
    SKILLS.forEach(s => {
      (shown[s] || []).forEach(x => { if ((scored[s] || []).indexOf(x) >= 0) out.push(s + ": " + x + " is shown as a practice answer and asked again as a scored question"); });
      (scored[s] || []).forEach((x, k) => { if (scored[s].indexOf(x) !== k) out.push(s + ": " + x + " is the right answer of two scored questions"); });
    });
    return out;
  };
  AAC.sounds = w => (W[w] ? "/" + W[w].split(" ").join(" ") + "/" : "");
})();
