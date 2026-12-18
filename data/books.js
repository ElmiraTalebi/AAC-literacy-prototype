/* THE STORY - edit the story and the questions here.
   One story on one screen. It plays by itself, one sentence after another, and the picture changes as it goes:
   there are no pages to turn. After a sentence, a question pops up. The teacher chooses which skills are asked.

   The reward belongs to the story: Pip has a basket in the scene, and every answer (right or wrong) puts one more apple in it.
   At the end the friends share the apples.

   stage     where each picture stands in the scene: [x, y, size] on a 200 x 120 picture. A picture keeps its place for the whole story.
   Each part of the story ("pages" below, one sentence each):
     t         the sentence (3 to 6 words)
     pics      the pictures that are in the scene at this moment. A new one pops in.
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
  { id: "farm", title: "Pip at the farm", hero: "dog", bg: "farm",
    stage: { barn: [84, 20, 62], tent: [86, 28, 60], sun: [164, 18, 28], dog: [8, 50, 44], hat: [14, 33, 32], cat: [54, 58, 38], pig: [148, 54, 42], ball: [42, 100, 16], map: [96, 96, 20], pan: [122, 98, 22], fish: [125, 82, 17], basket: [188, 88, 26] },
    pages: [
    { t: "Pip is a dog.", pics: "dog", practice: true, q: {
        naming: ["g", "q", "y"], sound: ["g", "k", "d"], rhyme: ["dog", "sun", "hat", "fog"], first: ["dog", "sun", "hat", "d"],
        final: ["dog", "sun", "hat", "g"], blend: ["dog", "pig", "sun", "d o g"], word: ["dog", "pig", "sun"] } },
    { t: "Pip has a ball.", pics: "dog ball", practice: true, q: {
        naming: ["b", "d", "p"], sound: ["b", "p", "m"], rhyme: ["ball", "pig", "map", "wall"], first: ["ball", "pig", "map", "b"],
        final: ["ball", "pig", "map", "l"], blend: ["ball", "pig", "map", "b a l"], word: ["ball", "pig", "map"] } },
    { t: "Pip has a hat.", pics: "dog ball hat", practice: true, q: {
        naming: ["h", "n", "k"], sound: ["h", "w", "f"], rhyme: ["hat", "dog", "sun", "bat"], first: ["hat", "dog", "sun", "h"],
        final: ["hat", "dog", "sun", "t"], blend: ["hat", "cat", "sun", "h a t"], word: ["hat", "cat", "sun"] } },

    { t: "Pip sees a cat.", pics: "dog hat cat", q: {
        naming: ["c", "e", "o"], sound: ["c", "g", "t"], rhyme: ["tree", "cat", "ball", "see"], first: ["cat", "sun", "map", "k"],
        final: ["cat", "dog", "sun", "t"], blend: ["cat", "cup", "hat", "k a t"], word: ["cat", "cup", "hat"] } },
    { t: "The cat has a map.", pics: "dog hat cat map", q: {
        naming: ["m", "n", "w"], sound: ["m", "n", "s"], rhyme: ["hat", "dog", "sun", "cat"], first: ["map", "pig", "hat", "m"],
        final: ["map", "pan", "pig", "p"], blend: ["map", "pan", "cat", "m a p"], word: ["map", "pan", "cat"] } },
    { t: "They go to the barn.", pics: "barn dog hat cat map", q: {
        naming: ["f", "t", "k"], sound: ["f", "v", "s"], rhyme: ["dog", "pan", "fish", "log"], first: ["fish", "dog", "tent", "f"],
        final: ["jam", "cat", "sun", "m"], blend: ["cup", "cat", "pan", "k u p"], word: ["jam", "map", "pan"] } },
    { t: "A pig is in the mud.", pics: "barn dog hat cat pig", q: {
        naming: ["p", "q", "b"], sound: ["p", "b", "t"], rhyme: ["pig", "sun", "map", "big"], first: ["pig", "hat", "sun", "p"],
        final: ["pig", "hat", "cup", "g"], blend: ["pig", "pan", "dog", "p i g"], word: ["pig", "pan", "dog"] } },
    { t: "The sun is hot.", pics: "barn sun dog hat cat pig", q: {
        naming: ["s", "z", "a"], sound: ["s", "z", "f"], rhyme: ["sun", "cat", "tent", "fun"], first: ["sun", "map", "dog", "s"],
        final: ["sun", "map", "dog", "n"], blend: ["sun", "cup", "fish", "s u n"], word: ["sun", "cup", "fish"] } },
    { t: "The pig has a pan.", pics: "barn sun dog hat cat pig pan", q: {
        naming: ["n", "h", "u"], sound: ["n", "m", "d"], rhyme: ["pan", "pig", "cup", "man"], first: ["jam", "cat", "pan", "j"],
        final: ["cup", "pan", "fish", "p"], blend: ["pan", "pig", "map", "p a n"], word: ["pan", "pig", "map"] } },
    { t: "A fish jumps in the pan!", pics: "barn sun dog hat cat pig pan fish", q: {
        naming: ["i", "l", "j"], sound: ["i", "e", "o"], rhyme: ["fish", "ball", "hat", "dish"], first: ["rock", "sun", "pig", "r"],
        final: ["fish", "cat", "sun", "sh"], blend: ["fish", "hat", "sun", "f i sh"], word: ["cup", "cat", "sun"] } },
    { t: "They sit by a tent.", pics: "tent sun dog hat cat pig", q: {
        naming: ["t", "f", "l"], sound: ["t", "d", "p"], rhyme: ["tent", "jam", "dog", "went"], first: ["tent", "cup", "fish", "t"],
        final: ["rock", "tent", "pig", "k"], blend: ["jam", "map", "cup", "j a m"], word: ["fish", "hat", "jam"] } },
    { t: "Apples for all! The end.", pics: "tent sun dog hat cat pig ball" }
  ]}
];

/* How the computer voice says a single sound. A computer voice cannot say a sound on its own as cleanly as a person:
   stop sounds get a short "uh" after them ("buh"). These spellings are a stand-in until real recordings are added. Edit freely. */
AAC.SOUNDSAY = { b: "buh", d: "duh", g: "guh", k: "kuh", c: "kuh", p: "puh", t: "tuh", h: "huh", j: "juh", w: "wuh", y: "yuh", m: "mmm", n: "nnn", s: "sss", f: "fff", l: "lll", r: "rrr", v: "vvv", z: "zzz", sh: "shh", ks: "ks", kw: "kwuh", a: "ah", e: "eh", i: "ih", o: "aw", u: "uh" };

/* How each letter name is said by the computer voice. */
AAC.LETTERNAME = { a: "ay", b: "bee", c: "see", d: "dee", e: "ee", f: "eff", g: "jee", h: "aitch", i: "eye", j: "jay", k: "kay", l: "el", m: "em", n: "en", o: "oh", p: "pee", q: "cue", r: "are", s: "ess", t: "tee", u: "you", v: "vee", w: "double you", x: "ex", y: "why", z: "zee" };
