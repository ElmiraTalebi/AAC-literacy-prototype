/* THE STORY BOOK - edit the story and the questions here.
   One book, and every page can ask a question for each skill. The teacher picks the skill.

   Each page:
     t         the sentence on the page (3 to 6 words)
     bg, pics  the background and the pictures in the scene, left to right
     practice  true for the practice pages at the start: the answer is shown and nothing is scored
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
  { id: "farm", title: "Pip at the farm", hero: "dog", pages: [
    { t: "Pip is a dog.", bg: "park", pics: "dog", practice: true, q: {
        naming: ["g", "q", "y"], sound: ["g", "k", "d"], rhyme: ["dog", "sun", "hat", "fog"], first: ["dog", "sun", "hat", "d"],
        final: ["dog", "sun", "hat", "g"], blend: ["dog", "pig", "sun", "d o g"], word: ["dog", "pig", "sun"] } },
    { t: "Pip has a ball.", bg: "park", pics: "dog ball", practice: true, q: {
        naming: ["b", "d", "p"], sound: ["b", "p", "m"], rhyme: ["ball", "pig", "map", "wall"], first: ["ball", "pig", "map", "b"],
        final: ["ball", "pig", "map", "l"], blend: ["ball", "pig", "map", "b a l"], word: ["ball", "pig", "map"] } },
    { t: "Pip has a hat.", bg: "park", pics: "dog hat", practice: true, q: {
        naming: ["h", "n", "k"], sound: ["h", "w", "f"], rhyme: ["hat", "dog", "sun", "bat"], first: ["hat", "dog", "sun", "h"],
        final: ["hat", "dog", "sun", "t"], blend: ["hat", "cat", "sun", "h a t"], word: ["hat", "cat", "sun"] } },

    { t: "Pip sees a cat.", bg: "park", pics: "dog tree cat", q: {
        naming: ["c", "e", "o"], sound: ["c", "g", "t"], rhyme: ["tree", "cat", "ball", "see"], first: ["cat", "sun", "map", "k"],
        final: ["cat", "dog", "sun", "t"], blend: ["cat", "cup", "hat", "k a t"], word: ["cat", "cup", "hat"] } },
    { t: "The cat has a map.", bg: "park", pics: "cat map", q: {
        naming: ["m", "n", "w"], sound: ["m", "n", "s"], rhyme: ["hat", "dog", "sun", "cat"], first: ["map", "pig", "hat", "m"],
        final: ["map", "pan", "pig", "p"], blend: ["map", "pan", "cat", "m a p"], word: ["map", "pan", "cat"] } },
    { t: "They go to a farm.", bg: "farm", pics: "dog cat barn", q: {
        naming: ["f", "t", "k"], sound: ["f", "v", "s"], rhyme: ["dog", "pan", "fish", "log"], first: ["fish", "dog", "tent", "f"],
        final: ["jam", "cat", "sun", "m"], blend: ["cup", "cat", "pan", "k u p"], word: ["jam", "map", "pan"] } },
    { t: "A pig is in the mud.", bg: "farm", pics: "pig barn", q: {
        naming: ["p", "q", "b"], sound: ["p", "b", "t"], rhyme: ["pig", "sun", "map", "big"], first: ["pig", "hat", "sun", "p"],
        final: ["pig", "hat", "cup", "g"], blend: ["pig", "pan", "dog", "p i g"], word: ["pig", "pan", "dog"] } },
    { t: "The sun is hot.", bg: "farm", pics: "sun pig dog", q: {
        naming: ["s", "z", "a"], sound: ["s", "z", "f"], rhyme: ["sun", "cat", "tent", "fun"], first: ["sun", "map", "dog", "s"],
        final: ["sun", "map", "dog", "n"], blend: ["sun", "cup", "fish", "s u n"], word: ["sun", "cup", "fish"] } },
    { t: "The pig has a pan.", bg: "farm", pics: "pig pan", q: {
        naming: ["n", "h", "u"], sound: ["n", "m", "d"], rhyme: ["pan", "pig", "cup", "man"], first: ["jam", "cat", "pan", "j"],
        final: ["cup", "pan", "fish", "p"], blend: ["pan", "pig", "map", "p a n"], word: ["pan", "pig", "map"] } },
    { t: "A fish is in the pond.", bg: "pond", pics: "dog fish", q: {
        naming: ["i", "l", "j"], sound: ["i", "e", "o"], rhyme: ["fish", "ball", "hat", "dish"], first: ["rock", "sun", "pig", "r"],
        final: ["fish", "cat", "sun", "sh"], blend: ["fish", "hat", "sun", "f i sh"], word: ["cup", "cat", "sun"] } },
    { t: "They sit in a tent.", bg: "park", pics: "dog tent cat", q: {
        naming: ["t", "f", "l"], sound: ["t", "d", "p"], rhyme: ["tent", "jam", "dog", "went"], first: ["tent", "cup", "fish", "t"],
        final: ["rock", "tent", "pig", "k"], blend: ["jam", "map", "cup", "j a m"], word: ["fish", "hat", "jam"] } },
    { t: "What a fun day. The end.", bg: "park", pics: "dog cat pig" }
  ]}
];

/* How each letter name is said by the computer voice. */
AAC.LETTERNAME = { a: "ay", b: "bee", c: "see", d: "dee", e: "ee", f: "eff", g: "jee", h: "aitch", i: "eye", j: "jay", k: "kay", l: "el", m: "em", n: "en", o: "oh", p: "pee", q: "cue", r: "are", s: "ess", t: "tee", u: "you", v: "vee", w: "double you", x: "ex", y: "why", z: "zee" };
