/* THE STORY - edit the story and the questions here.
   One story on one screen. It plays by itself, one sentence after another: there are no pages to turn.
   After a sentence, a question pops up. The teacher chooses which skills are asked.

   THE STORY HAS A GOAL, AND THE ANSWERS MOVE IT FORWARD. Pip is on his way to Pig's birthday party at the barn.
   The picture stays calm: Pip and his wagon, and ONE thing ahead of him on the road, the thing the sentence is about.
   Every answer (right or wrong) gives Pip a star: the road rolls by, he reaches the thing and it goes into the wagon.
   The row at the top shows how far it still is to the party.
     journey.said   what the voice says when Pip picks up a thing. {thing} is its name. Things with their own line are listed by name.
     journey.gifts  what waits on each stone, in order (null = nothing). "cat" joins the walk, "hat" goes on Pip's head,
                    everything else goes into the wagon.

   Each part of the story ("pages" below, one sentence each):
     t         the sentence (3 to 6 words)
     key       the thing Pip meets in this sentence. Letter questions are about its word; first-sound, last-sound and (where a
               rhyming picture exists) rhyming questions compare other things with it.
     practice  true for the practice sentences at the start: the answer is shown and nothing is scored
     q         one question per skill. Always: [correct answer, close wrong answer, other wrong answer, extra]
                 naming  letters. "Can you find the letter c?"
                 sound   letters. "Which letter says /k/?"
                 rhyme   pictures; extra = the thing it must rhyme with, shown as a picture. "Which one rhymes with cat?" (hat)
                 first   pictures. "Which one starts with the same sound as cat?" The answer is another thing with that first sound (cup).
                 final   pictures. "Which one ends with the same sound as cat?" The answer is another thing with that last sound (tent).
                 blend   pictures; extra = the sounds. "Listen: /d/ /o/ /g/. What word did you hear?"
                 word    pictures; the correct answer is also the written word shown.
               IMPORTANT: for rhyme, first, final, blend and word, the correct answer is never the thing the sentence is about.
               Otherwise a child could pick the thing the story has just shown, without reading or listening for sounds.
               Wrong answers for word and blend share a sound with the right one (cat: cup, hat), as in Light and McNaughton's tasks.
   For the sound skills the choices are pictures, never written words, so reading is not needed.
   The story and the questions are first drafts and need review by the literacy team. */
window.AAC = window.AAC || {};

AAC.BOOKS = [
  { id: "farm", title: "Pip and the birthday party", hero: "dog", bg: "farm",
    journey: { gifts: ["cat", "map", "ball", "cup", "hat", "pan", "jam", "star"], goal: "Happy birthday, Pig!",
      said: { any: "Pip gets the {thing} for Pig!", cat: "The cat hops in the wagon!", hat: "Pip puts on the hat!", star: "Pip gets the star. He is at the party!", balloon: "A balloon for the wagon!" } },
    pages: [
    /* The beginning: who Pip is, what he wants, and how he will get there. No questions yet. The picture is built up bit by bit:
       show 0 = only Pip, 1 = Pig, 2 = the party at the barn, 3 = the wagon, 4 = Pip is on the road (the party is out of sight until he arrives). */
    { t: "This is Pip.", show: 0 },
    { t: "This is his friend, Pig.", show: 1 },
    { t: "Today is Pig's birthday party!", show: 2 },
    { t: "Pip has a wagon for presents.", show: 3 },
    { t: "The party is far away.", show: 4 },
    { t: "Let's help Pip find presents!", show: 4 },
    { t: "Pip is a happy dog.", key: "dog", practice: true, q: {
        naming: ["d", "b", "q"], sound: ["d", "t", "g"], rhyme: ["car", "sun", "dog", "star"], first: ["drum", "cat", "sun"],
        final: ["pig", "drum", "sun"], blend: ["sun", "star", "pan", "s u n"], word: ["cat", "cup", "hat"] } },
    { t: "Pig waits at the barn.", key: "pig", practice: true, q: {
        naming: ["p", "q", "b"], sound: ["p", "b", "t"], rhyme: ["cat", "heart", "sun", "hat"], first: ["pan", "dog", "hat"],
        final: ["dog", "pan", "hat"], blend: ["cat", "cup", "hat", "k a t"], word: ["sun", "star", "pan"] } },
    { t: "The sun is up. Let's go!", key: "sun", practice: true, q: {
        naming: ["s", "z", "a"], sound: ["s", "z", "f"], rhyme: ["can", "pig", "map", "pan"], first: ["star", "cat", "map"],
        final: ["pan", "star", "cat"], blend: ["hat", "heart", "cat", "h a t"], word: ["pig", "pan", "dog"] } },
    { t: "A cat sat on the path.", key: "cat", q: {
        naming: ["c", "e", "o"], sound: ["c", "g", "t"], rhyme: ["hat", "cup", "map", "cat"], first: ["cup", "tent", "map"],
        final: ["tent", "cup", "dog"], blend: ["dog", "drum", "pig", "d o g"], word: ["sun", "star", "pan"] } },
    { t: "The cat can tap the map.", key: "map", q: {
        naming: ["m", "n", "w"], sound: ["m", "n", "s"], rhyme: ["cap", "moon", "pan", "map"], first: ["moon", "pig", "hat"],
        final: ["cup", "moon", "hat"], blend: ["hat", "heart", "cat", "h a t"], word: ["pig", "pan", "dog"] } },
    { t: "They find a small ball.", key: "ball", q: {
        naming: ["b", "d", "p"], sound: ["b", "p", "d"], rhyme: ["wall", "bell", "box", "ball"], first: ["box", "dog", "hat"],
        final: ["bell", "box", "sun"], blend: ["sun", "star", "pan", "s u n"], word: ["cat", "cup", "hat"] } },
    { t: "Pip fills a cup up.", key: "cup", q: {
        naming: ["u", "n", "v"], sound: ["u", "o", "a"], rhyme: ["spoon", "map", "sun", "moon"], first: ["cat", "pan", "sun"],
        final: ["map", "cat", "sun"], blend: ["pig", "pan", "dog", "p i g"], word: ["jam", "jet", "drum"] } },
    { t: "Pip has a hat. Thanks, cat!", key: "hat", q: {
        naming: ["h", "n", "k"], sound: ["h", "w", "f"], rhyme: ["cat", "heart", "jam", "hat"], first: ["heart", "tent", "pig"],
        final: ["jet", "heart", "pig"], blend: ["map", "moon", "cup", "m a p"], word: ["bell", "ball", "box"] } },
    { t: "They can take a pan.", key: "pan", q: {
        naming: ["n", "h", "m"], sound: ["n", "m", "d"], rhyme: ["can", "pig", "sun", "pan"], first: ["pig", "hat", "ball"],
        final: ["sun", "pig", "ball"], blend: ["jam", "jet", "drum", "j a m"], word: ["cup", "cat", "map"] } },
    { t: "Ham and jam for Pig!", key: "jam", q: {
        naming: ["j", "i", "g"], sound: ["j", "z", "d"], rhyme: ["pan", "cup", "hat", "can"], first: ["jet", "map", "dog"],
        final: ["drum", "jet", "cat"], blend: ["bell", "ball", "box", "b e l"], word: ["hat", "heart", "cat"] } },
    { t: "Not far now! A star!", key: "star", q: {
        naming: ["s", "z", "c"], sound: ["s", "z", "f"], rhyme: ["car", "sun", "jet", "star"], first: ["sun", "rock", "hat"],
        final: ["car", "sun", "pig"], blend: ["cup", "cat", "map", "k u p"], word: ["dog", "drum", "pig"] } },
    { t: "Happy birthday, Pig!" }
  ]}
];

/* How the computer voice says a single sound. A computer voice cannot say a sound on its own as cleanly as a person:
   stop sounds get a short "uh" after them ("buh"). These spellings are a stand-in until real recordings are added. Edit freely. */
AAC.SOUNDSAY = { b: "buh", d: "duh", g: "guh", k: "kuh", c: "kuh", p: "puh", t: "tuh", h: "huh", j: "juh", w: "wuh", y: "yuh", m: "mmm", n: "nnn", s: "sss", f: "fff", l: "lll", r: "rrr", v: "vvv", z: "zzz", sh: "shh", ks: "ks", kw: "kwuh", a: "ah", e: "eh", i: "ih", o: "aw", u: "uh", ar: "ar" };

/* The places Pip passes on his way, one for each thing he meets (and the last stretch before the party). Drawn in data/stories.js. */
AAC.PLACES = ["meadow", "pond", "woods", "hill", "camp", "rocks", "orchard", "fence", "fence"];

/* How each letter name is said by the computer voice. */
AAC.LETTERNAME = { a: "ay", b: "bee", c: "see", d: "dee", e: "ee", f: "eff", g: "jee", h: "aitch", i: "eye", j: "jay", k: "kay", l: "el", m: "em", n: "en", o: "oh", p: "pee", q: "cue", r: "are", s: "ess", t: "tee", u: "you", v: "vee", w: "double you", x: "ex", y: "why", z: "zee" };
