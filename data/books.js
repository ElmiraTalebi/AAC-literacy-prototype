/* THE STORY - edit the story and the questions here.
   One story on one screen. It plays by itself, one sentence after another: there are no pages to turn.
   After a sentence, a question pops up. The teacher chooses which skills are asked.

   THE STORY HAS A GOAL, AND THE ANSWERS MOVE IT FORWARD. Pip is on his way to Pig's birthday party at the barn.
   A path of stepping stones leads there. Every answer (right or wrong) gives Pip a star, and he walks to the next stone.
   On the way he picks up what lies on the stones: a friend, and presents for Pig. The child can always see how far it still is.
     journey.gifts  what waits on each stone, in order (null = nothing). "cat" joins the walk, "hat" goes on Pip's head,
                    everything else goes into the wagon.

   Each part of the story ("pages" below, one sentence each):
     t         the sentence (3 to 6 words)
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
    journey: { gifts: ["cat", "map", "ball", null, "hat", "pan", "jam", null], goal: "Happy birthday, Pig!" },
    pages: [
    { t: "This is Pip the dog.", practice: true, q: {
        naming: ["g", "q", "y"], sound: ["g", "k", "d"], rhyme: ["dog", "sun", "hat", "fog"], first: ["dog", "sun", "hat", "d"],
        final: ["dog", "sun", "hat", "g"], blend: ["dog", "pig", "sun", "d o g"], word: ["dog", "pig", "sun"] } },
    { t: "Today is Pig's birthday!", practice: true, q: {
        naming: ["b", "d", "p"], sound: ["b", "p", "m"], rhyme: ["ball", "pig", "map", "wall"], first: ["ball", "pig", "map", "b"],
        final: ["ball", "pig", "map", "l"], blend: ["ball", "pig", "map", "b a l"], word: ["ball", "pig", "map"] } },
    { t: "Help Pip get to the party.", practice: true, q: {
        naming: ["h", "n", "k"], sound: ["h", "w", "f"], rhyme: ["hat", "dog", "sun", "bat"], first: ["hat", "dog", "sun", "h"],
        final: ["hat", "dog", "sun", "t"], blend: ["hat", "cat", "sun", "h a t"], word: ["hat", "cat", "sun"] } },

    { t: "Pip sees a cat.", q: {
        naming: ["c", "e", "o"], sound: ["c", "g", "t"], rhyme: ["tree", "cat", "ball", "see"], first: ["cat", "sun", "map", "k"],
        final: ["cat", "dog", "sun", "t"], blend: ["cat", "cup", "hat", "k a t"], word: ["cat", "cup", "hat"] } },
    { t: "The cat has a map.", q: {
        naming: ["m", "n", "w"], sound: ["m", "n", "s"], rhyme: ["hat", "dog", "sun", "cat"], first: ["map", "pig", "hat", "m"],
        final: ["map", "pan", "pig", "p"], blend: ["map", "pan", "cat", "m a p"], word: ["map", "pan", "cat"] } },
    { t: "They find a ball for Pig.", q: {
        naming: ["f", "t", "k"], sound: ["f", "v", "s"], rhyme: ["dog", "pan", "fish", "log"], first: ["fish", "dog", "tent", "f"],
        final: ["jam", "cat", "sun", "m"], blend: ["cup", "cat", "pan", "k u p"], word: ["jam", "map", "pan"] } },
    { t: "Pig will like it!", q: {
        naming: ["p", "q", "b"], sound: ["p", "b", "t"], rhyme: ["pig", "sun", "map", "big"], first: ["pig", "hat", "sun", "p"],
        final: ["pig", "hat", "cup", "g"], blend: ["pig", "pan", "dog", "p i g"], word: ["pig", "pan", "dog"] } },
    { t: "The sun is hot. A hat!", q: {
        naming: ["s", "z", "a"], sound: ["s", "z", "f"], rhyme: ["sun", "cat", "tent", "fun"], first: ["sun", "map", "dog", "s"],
        final: ["sun", "map", "dog", "n"], blend: ["sun", "cup", "fish", "s u n"], word: ["sun", "cup", "fish"] } },
    { t: "They need a pan.", q: {
        naming: ["n", "h", "u"], sound: ["n", "m", "d"], rhyme: ["pan", "pig", "cup", "man"], first: ["jam", "cat", "pan", "j"],
        final: ["cup", "pan", "fish", "p"], blend: ["pan", "pig", "map", "p a n"], word: ["pan", "pig", "map"] } },
    { t: "Jam is in the wagon.", q: {
        naming: ["i", "l", "j"], sound: ["i", "e", "o"], rhyme: ["fish", "ball", "hat", "dish"], first: ["rock", "sun", "pig", "r"],
        final: ["fish", "cat", "sun", "sh"], blend: ["fish", "hat", "sun", "f i sh"], word: ["cup", "cat", "sun"] } },
    { t: "Time for the party!", q: {
        naming: ["t", "f", "l"], sound: ["t", "d", "p"], rhyme: ["tent", "jam", "dog", "went"], first: ["tent", "cup", "fish", "t"],
        final: ["rock", "tent", "pig", "k"], blend: ["jam", "map", "cup", "j a m"], word: ["fish", "hat", "jam"] } },
    { t: "Happy birthday, Pig!" }
  ]}
];

/* How the computer voice says a single sound. A computer voice cannot say a sound on its own as cleanly as a person:
   stop sounds get a short "uh" after them ("buh"). These spellings are a stand-in until real recordings are added. Edit freely. */
AAC.SOUNDSAY = { b: "buh", d: "duh", g: "guh", k: "kuh", c: "kuh", p: "puh", t: "tuh", h: "huh", j: "juh", w: "wuh", y: "yuh", m: "mmm", n: "nnn", s: "sss", f: "fff", l: "lll", r: "rrr", v: "vvv", z: "zzz", sh: "shh", ks: "ks", kw: "kwuh", a: "ah", e: "eh", i: "ih", o: "aw", u: "uh" };

/* How each letter name is said by the computer voice. */
AAC.LETTERNAME = { a: "ay", b: "bee", c: "see", d: "dee", e: "ee", f: "eff", g: "jee", h: "aitch", i: "eye", j: "jay", k: "kay", l: "el", m: "em", n: "en", o: "oh", p: "pee", q: "cue", r: "are", s: "ess", t: "tee", u: "you", v: "vee", w: "double you", x: "ex", y: "why", z: "zee" };
