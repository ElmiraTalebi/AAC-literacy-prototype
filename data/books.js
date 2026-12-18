/* THE STORY - edit the story and the questions here.
   One story on one screen. It plays by itself, one sentence after another: there are no pages to turn.
   After a sentence, a question pops up. The teacher chooses which skills are asked.

   THE STORY HAS A GOAL, AND THE ANSWERS MOVE IT FORWARD. Pip is on his way to Pig's birthday party at the barn.
   A path of stepping stones leads there. Every answer (right or wrong) gives Pip a star, and he walks to the next stone.
   On the way he picks up what lies on the stones: a friend, and presents for Pig. The child can always see how far it still is.
     journey.said   what the voice says when Pip picks up a thing. {thing} is its name. Things with their own line are listed by name.
     journey.gifts  what waits on each stone, in order (null = nothing). "cat" joins the walk, "hat" goes on Pip's head,
                    everything else goes into the wagon.

   Each part of the story ("pages" below, one sentence each):
     t         the sentence (3 to 6 words)
     key       the word from the sentence that every question on it is about. It is always something Pip meets or picks up there.
               The sentence also holds a word that rhymes with it (cat / sat, map / tap), which the rhyming question uses.
     practice  true for the practice sentences at the start: the answer is shown and nothing is scored
     q         one question per skill. Always: [correct answer, close wrong answer, other wrong answer, extra]
                 naming  letters. "Can you find the letter c?"
                 sound   letters. "Which letter says /k/?"
                 rhyme   pictures; extra = the word the teacher says. "Which one rhymes with see?"
                 first   pictures; extra = the sound. "Which one starts with /k/?"
                 final   pictures; extra = the sound. "Which one ends with /t/?"
                 blend   pictures; extra = the sounds. "Listen: /k/ /a/ /t/. What word did you hear?"
                 word    pictures; the correct answer is also the written word shown.
   For the sound skills the choices are pictures, never written words, so reading is not needed.
   The story and the questions are first drafts and need review by the literacy team. */
window.AAC = window.AAC || {};

AAC.BOOKS = [
  { id: "farm", title: "Pip and the birthday party", hero: "dog", bg: "farm",
    journey: { gifts: ["cat", "map", "ball", "cup", "hat", "pan", "jam", "star"], goal: "Happy birthday, Pig!",
      said: { any: "Pip gets the {thing} for Pig!", cat: "The cat hops in the wagon!", hat: "Pip puts on the hat!", star: "Pip gets the star. He is at the party!", balloon: "A balloon for the party!" } },
    pages: [
    /* The beginning: who Pip is, what he wants, and how he will get there. No questions yet. The picture is built up bit by bit:
       show 0 = only Pip, 1 = the barn and Pig, 2 = the party flags and balloons, 3 = the wagon, 4 = the path with the presents. */
    { t: "This is Pip.", show: 0 },
    { t: "Pig is his best friend.", show: 1 },
    { t: "Today is Pig's birthday party!", show: 2 },
    { t: "Pip has a wagon for presents.", show: 3 },
    { t: "The presents are on the path.", show: 4 },
    { t: "Let's help Pip get to the party!", show: 4 },
    { t: "Pip is a happy dog.", key: "dog", practice: true, q: {
        naming: ["d", "b", "q"], sound: ["d", "t", "g"], rhyme: ["dog", "pig", "sun", "log"], first: ["dog", "sun", "hat", "d"],
        final: ["dog", "sun", "hat", "g"], blend: ["dog", "pig", "sun", "d o g"], word: ["dog", "pig", "sun"] } },
    { t: "Pig waits at the barn.", key: "pig", practice: true, q: {
        naming: ["p", "q", "b"], sound: ["p", "b", "t"], rhyme: ["pig", "dog", "hat", "big"], first: ["pig", "cat", "sun", "p"],
        final: ["pig", "cat", "sun", "g"], blend: ["pig", "pan", "dog", "p i g"], word: ["pig", "pan", "dog"] } },
    { t: "The sun is up. Let's go!", key: "sun", practice: true, q: {
        naming: ["s", "z", "a"], sound: ["s", "z", "f"], rhyme: ["sun", "cat", "map", "run"], first: ["sun", "dog", "map", "s"],
        final: ["sun", "dog", "map", "n"], blend: ["sun", "cup", "fish", "s u n"], word: ["sun", "cup", "fish"] } },
    { t: "A cat sat on the path.", key: "cat", q: {
        naming: ["c", "e", "o"], sound: ["c", "g", "t"], rhyme: ["cat", "dog", "sun", "sat"], first: ["cat", "sun", "map", "k"],
        final: ["cat", "dog", "sun", "t"], blend: ["cat", "cup", "hat", "k a t"], word: ["cat", "cup", "hat"] } },
    { t: "The cat can tap the map.", key: "map", q: {
        naming: ["m", "n", "w"], sound: ["m", "n", "s"], rhyme: ["map", "pan", "ball", "tap"], first: ["map", "pig", "hat", "m"],
        final: ["map", "pan", "pig", "p"], blend: ["map", "pan", "cat", "m a p"], word: ["map", "pan", "cat"] } },
    { t: "They find a small ball.", key: "ball", q: {
        naming: ["b", "d", "p"], sound: ["b", "p", "d"], rhyme: ["ball", "map", "cup", "small"], first: ["ball", "dog", "cup", "b"],
        final: ["ball", "pan", "fish", "l"], blend: ["ball", "pan", "pig", "b a l"], word: ["ball", "pan", "pig"] } },
    { t: "Pip fills a cup up.", key: "cup", q: {
        naming: ["u", "n", "v"], sound: ["u", "o", "a"], rhyme: ["cup", "cat", "pan", "up"], first: ["cup", "pan", "hat", "k"],
        final: ["cup", "cat", "sun", "p"], blend: ["cup", "cat", "pan", "k u p"], word: ["cup", "cat", "pan"] } },
    { t: "Pip has a hat. Thanks, cat!", key: "hat", q: {
        naming: ["h", "n", "k"], sound: ["h", "w", "f"], rhyme: ["hat", "ball", "jam", "cat"], first: ["hat", "jam", "sun", "h"],
        final: ["hat", "dog", "jam", "t"], blend: ["hat", "cat", "jam", "h a t"], word: ["hat", "cat", "jam"] } },
    { t: "They can take a pan.", key: "pan", q: {
        naming: ["n", "h", "m"], sound: ["n", "m", "d"], rhyme: ["pan", "pig", "cup", "can"], first: ["pan", "cat", "ball", "p"],
        final: ["pan", "map", "pig", "n"], blend: ["pan", "pig", "map", "p a n"], word: ["pan", "pig", "map"] } },
    { t: "Ham and jam for Pig!", key: "jam", q: {
        naming: ["j", "i", "g"], sound: ["j", "z", "d"], rhyme: ["jam", "map", "star", "ham"], first: ["jam", "map", "dog", "j"],
        final: ["jam", "cat", "ball", "m"], blend: ["jam", "map", "cup", "j a m"], word: ["jam", "map", "cup"] } },
    { t: "Not far now! A star!", key: "star", q: {
        naming: ["s", "z", "c"], sound: ["s", "z", "f"], rhyme: ["star", "sun", "hat", "far"], first: ["star", "hat", "pig", "s"],
        final: ["star", "sun", "hat", "r"], blend: ["star", "sun", "hat", "s t ar"], word: ["star", "sun", "hat"] } },
    { t: "Happy birthday, Pig!" }
  ]}
];

/* How the computer voice says a single sound. A computer voice cannot say a sound on its own as cleanly as a person:
   stop sounds get a short "uh" after them ("buh"). These spellings are a stand-in until real recordings are added. Edit freely. */
AAC.SOUNDSAY = { b: "buh", d: "duh", g: "guh", k: "kuh", c: "kuh", p: "puh", t: "tuh", h: "huh", j: "juh", w: "wuh", y: "yuh", m: "mmm", n: "nnn", s: "sss", f: "fff", l: "lll", r: "rrr", v: "vvv", z: "zzz", sh: "shh", ks: "ks", kw: "kwuh", a: "ah", e: "eh", i: "ih", o: "aw", u: "uh", ar: "ar" };

/* How each letter name is said by the computer voice. */
AAC.LETTERNAME = { a: "ay", b: "bee", c: "see", d: "dee", e: "ee", f: "eff", g: "jee", h: "aitch", i: "eye", j: "jay", k: "kay", l: "el", m: "em", n: "en", o: "oh", p: "pee", q: "cue", r: "are", s: "ess", t: "tee", u: "you", v: "vee", w: "double you", x: "ex", y: "why", z: "zee" };
