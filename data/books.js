/* THE STORIES - edit the stories and the questions here, or add one.
   Three stories. Together they ask about all 26 letters (8 + 9 + 9), as Andrea suggested: several short stories, not one long one.
   A story is one continuous scene. It plays by itself, one sentence after another: there are no pages to turn.
   After a sentence, a question pops up. The teacher chooses which skills are asked.

   EVERY STORY HAS A GOAL, AND THE ANSWERS MOVE IT FORWARD. The hero is on the way to a friend's party, pulling a wagon.
   The picture stays calm: the hero and the wagon, and ONE thing ahead on the road, the thing the sentence is about.
   Every answer (right or wrong) gives the hero a star: the road rolls by and the hero reaches the thing.

   about     one line for the teacher, shown where the story is chosen
   journey   hero, name (the hero's name), friend (who waits at the end), home (the place of the party), goal (the last line)
             gifts   the things met on the road, in order: one for every story sentence
             kinds   what happens to a thing when the hero reaches it. "ride" = it jumps into the wagon as a friend, "wear" = the hero
                     puts it on, "pass" = it stays behind, anything else = it goes into the wagon as a present
             places  the place each thing is met at (drawn in data/stories.js), plus one for the arrival
             said    what the voice says when the hero reaches a thing: one line per kind, or a line for one thing by name

   Each part of a story ("pages", one sentence each):
     t         the sentence (3 to 6 words)
     show      (the beginning only) how much of the picture is there: 0 the hero, 1 the friend, 2 the party, 3 the wagon, 4 on the road
     key       the thing this sentence is about. Letter questions are about its word; first-sound, last-sound and (where a
               rhyming picture exists) rhyming questions compare other things with it.
     practice  true for the practice sentences: the answer is shown and nothing is scored
     think     a picture shown in a thought bubble over the hero (for a friend who is not in the scene)
     enter     how the thing comes into the picture: "walk", "roll", "drop". Without it, it pops up.
     act       THE CHARACTERS ACT OUT THE SENTENCE. A list of "who:what", done one after the other.
               who:  hero, friend, thing (the thing of this sentence), or any picture in the scene (cat, wagon, sun, ...)
               what: hop, jump (a hop with a sound), spin, wiggle, pulse, sit, sound, stars, say:words (the character says it), open (a present opens and a heart pops out), goto:thing (walk over to it), tap:thing (tap it), back (walk back),
               onto:thing (jump up onto it and stand there), over:thing (jump over it), lift:thing (pick it up and put it down), fill:thing (water pours in),
               swim, float (up on the wind), zip (dash away and back),
               party:dive | party:circle | party:waltz (the party on the last page; keep it last in the list)
     q         one question per skill. Always: [correct answer, close wrong answer, other wrong answer, extra]
                 naming  letters. "Can you find the letter c, like in cat?"
                 sound   letters. "Which letter says /k/, like in cat?"
                 rhyme   pictures; extra = the thing it must rhyme with, shown as a picture. "Which one rhymes with cat?" (hat)
                 first   pictures. "Which one starts with the same sound as cat?" (can). If the key has no partner picture, an extra
                         names another word to compare with: that word is then both shown and said, never the key.
                 final   pictures. "Which one ends with the same sound as cat?" (pot). An extra works the same way.
                 blend   pictures; extra = the sounds. "Listen: /d/ /o/ /g/. What word did you hear?"
                 word    pictures; the correct answer is also the written word shown.
               IMPORTANT: for rhyme, first, final, blend and word, the correct answer is never the thing the sentence is about.
               Otherwise a child could pick the thing the story has just shown, without reading or listening for sounds.
               Wrong answers for word and blend share a sound with the right one (cat: cup, hat), as in Light and McNaughton's tasks.
   For the sound skills the choices are pictures, never written words, so reading is not needed.
   RULES THE CHECK ENFORCES (node tools/check_books.js, by sound, using data/words.js): one right answer and no second one;
   the practice answers of a story are not asked again as scored questions in that story; no answer is right twice in a story and skill.
   The stories and the questions are first drafts and need review by the literacy team.  Check them with: node tools/check_books.js */
window.AAC = window.AAC || {};

AAC.BOOKS = [
  { id: "farm", title: "Pip and the birthday party", about: "Pip the dog takes presents to Pig\u2019s birthday party.",
    journey: { hero: "dog", name: "Pip", friend: "pig", home: "barn", goal: "Happy birthday, Pig!",
      gifts: ["cat", "map", "ball", "cup", "hat", "pan", "jam", "star"], kinds: { cat: "ride", hat: "wear" },
      places: ["meadow", "pond", "woods", "hill", "camp", "rocks", "orchard", "fence", "fence"],
      said: { carry: "Pip gets the {thing} for Pig!", ride: "The {thing} hops in the wagon!", wear: "Pip puts on the {thing}!", star: "Pip gets the star. He is at the party!", balloon: "A balloon for the wagon!" } },
    pages: [
    { t: "This is Pip.", act: ["hero:hop", "hero:sound"] },
    { t: "Today is Pig's birthday party!", show: 2, act: ["friend:spin", "hero:hop"] },
    { t: "Let's help Pip find presents!", show: 4, act: ["hero:spin", "hero:sound"] },
    { t: "Pip is a happy dog.", key: "dog", practice: true, act: ["hero:spin", "hero:hop"], q: {
        naming: ["d", "b", "p"], sound: ["d", "b", "t"], rhyme: ["log", "leaf", "pig", "dog"], first: ["dish", "pan", "hat"],
        final: ["bag", "ball", "sun"], blend: ["sun", "sock", "can", "s u n"], word: ["sun", "sock", "can"] } },
    { t: "Pig waits at the barn.", key: "pig", practice: true, think: "pig", act: ["hero:wiggle"], q: {
        naming: ["p", "q", "b"], sound: ["p", "b", "d"], rhyme: ["wig", "wall", "pan", "pig"], first: ["pen", "bell", "cat"],
        final: ["flag", "fish", "cup"], blend: ["hen", "hat", "can", "h e n"], word: ["hen", "hat", "can"] } },
    { t: "Pip has his wagon. Let's go!", key: "wagon", practice: true, act: ["hero:goto:wagon", "hero:tap:wagon", "wagon:wiggle", "hero:back", "hero:hop"], q: {
        naming: ["w", "m", "v"], sound: ["w", "y", "r"], first: ["wig", "map", "van"], final: ["sun", "wall", "bag"],
        blend: ["fox", "fish", "box", "f o k s"], word: ["fox", "fish", "box"] } },
    { t: "A cat sat on the path.", key: "cat", enter: "walk", act: ["thing:sit", "thing:sound", "hero:hop"], q: {
        naming: ["c", "e", "o"], sound: ["c", "g", "t"], rhyme: ["hat", "cup", "map", "cat"], first: ["can", "hen", "pig"],
        final: ["pot", "pan", "cup"], blend: ["pig", "pan", "bag", "p i g"], word: ["pig", "pan", "bag"] } },
    { t: "The cat can tap the map.", key: "map", act: ["cat:goto:thing", "cat:tap:thing", "cat:tap:thing", "cat:back"], q: {
        naming: ["m", "n", "w"], sound: ["m", "n", "s"], rhyme: ["cap", "moon", "pan", "map"], first: ["moon", "pan", "cat"],
        final: ["cap", "can", "moon"], blend: ["cat", "can", "jet", "k a t"], word: ["cat", "can", "jet"] } },
    { t: "They find a small ball.", key: "ball", enter: "roll", act: ["hero:goto:thing", "thing:hop", "thing:hop", "hero:back"], q: {
        naming: ["b", "d", "p"], sound: ["b", "p", "d"], rhyme: ["wall", "bag", "bell", "ball"], first: ["bell", "dog", "wall"],
        final: ["bell", "bag", "sun"], blend: ["map", "moon", "cup", "m a p"], word: ["map", "moon", "cup"] } },
    { t: "Pip fills a cup up.", key: "cup", act: ["hero:goto:thing", "hero:fill:thing", "thing:stars", "hero:back"], q: {
        naming: ["u", "n", "v"], sound: ["u", "o", "a"], first: ["car", "pan", "sun"], final: ["map", "moon", "cat"],
        blend: ["ball", "bag", "bell", "b aw l"], word: ["ball", "bag", "bell"] } },
    { t: "Pip has a hat. Thanks, cat!", key: "hat", enter: "drop", act: ["cat:goto:thing", "cat:lift:thing", "cat:back", "cat:sound", "hero:hop"], q: {
        naming: ["h", "n", "k"], sound: ["h", "w", "f"], rhyme: ["cat", "hen", "can", "hat"], first: ["hen", "cat", "pan"],
        final: ["jet", "jam", "hen"], blend: ["cup", "can", "cap", "k u p"], word: ["cup", "can", "cap"] } },
    { t: "They can take a pan.", key: "pan", act: ["hero:goto:thing", "hero:lift:thing", "hero:back", "cat:hop"], q: {
        naming: ["n", "h", "m"], sound: ["n", "m", "d"], rhyme: ["van", "pen", "pig", "pan"], first: ["pot", "cat", "bag"],
        final: ["moon", "map", "pig"], blend: ["hat", "hen", "jet", "h a t"], word: ["hat", "hen", "jet"] } },
    { t: "Ham and jam for Pig!", key: "jam", enter: "drop", act: ["hero:goto:thing", "hero:lift:thing", "thing:stars", "hero:back"], q: {
        naming: ["j", "i", "g"], sound: ["j", "z", "d"], first: ["jet", "hat", "dog"], final: ["drum", "dog", "jet"],
        blend: ["pan", "pen", "hen", "p a n"], word: ["pan", "pen", "hen"] } },
    { t: "Not far now! A star!", key: "star", enter: "drop", act: ["thing:spin", "thing:stars", "hero:hop", "cat:hop"], q: {
        naming: ["s", "z", "c"], sound: ["s", "z", "f"], rhyme: ["car", "cat", "sun", "star"], first: ["sock", "tent", "cat"],
        final: ["car", "cat", "sun"], blend: ["jam", "jet", "drum", "j a m"], word: ["jam", "jet", "drum"] } },
    { t: "Happy birthday, Pig!", act: ["friend:hop", "friend:stars", "hero:party:circle"] }
  ]},
  { id: "beach", title: "Mo goes to the beach", about: "Mo the cat packs her wagon for Crab\u2019s beach party.",
    journey: { hero: "cat", name: "Mo", friend: "crab", home: "wave", goal: "Beach party time!",
      gifts: ["tent", "fish", "hen", "bag", "rock", "kite", "drum", "bell", "box"], kinds: { hen: "ride", fish: "pass", rock: "pass" },
      places: ["meadow", "pond", "fence", "woods", "rocks", "hill", "orchard", "meadow", "shore", "shore"],
      said: { carry: "Mo gets the {thing}!", ride: "The {thing} hops in the wagon!", pass: "Bye, {thing}!", fish: "The fish swims away!", rock: "Mo hops over the rock!", box: "Mo gets the box. She is at the beach!", balloon: "A balloon for the wagon!" } },
    pages: [
    { t: "This is Mo.", act: ["hero:hop", "hero:sound"] },
    { t: "Crab has a beach party today!", show: 2, act: ["friend:spin", "hero:hop"] },
    { t: "Let's help Mo pack for the beach!", show: 4, act: ["hero:spin", "hero:sound"] },
    { t: "Mo is a happy cat.", key: "cat", practice: true, act: ["hero:spin", "hero:hop"], q: {
        naming: ["c", "e", "o"], sound: ["c", "g", "t"], rhyme: ["hat", "hen", "cup", "cat"], first: ["cup", "pan", "sun"],
        final: ["pot", "pig", "can"], blend: ["dog", "dish", "bag", "d o g"], word: ["dog", "dish", "bag"] } },
    { t: "Crab waits at the beach.", key: "crab", practice: true, think: "crab", act: ["hero:wiggle"], q: {
        naming: ["b", "d", "p"], sound: ["b", "p", "d"], first: ["can", "hat", "pig"], blend: ["pig", "pan", "bag", "p i g"],
        word: ["pig", "pan", "bag"] } },
    { t: "The sun is up. Let's go!", key: "sun", practice: true, act: ["sun:spin", "sun:pulse", "hero:hop"], q: {
        naming: ["s", "z", "a"], sound: ["s", "f", "m"], first: ["sock", "map", "hat"], final: ["moon", "map", "bag"],
        blend: ["map", "moon", "cup", "m a p"], word: ["map", "moon", "cup"] } },
    { t: "Mo packs a tent.", key: "tent", act: ["hero:goto:thing", "hero:lift:thing", "hero:back"], q: {
        naming: ["t", "f", "l"], sound: ["t", "d", "p"], first: ["tree", "dog", "pan"], final: ["jet", "jam", "pan"],
        blend: ["crab", "can", "bag", "k r a b"], word: ["crab", "can", "bag"] } },
    { t: "A fish swims by.", key: "fish", enter: "walk", act: ["thing:swim", "thing:sound"], q: {
        naming: ["f", "t", "k"], sound: ["f", "v", "s"], rhyme: ["dish", "fox", "flag", "fish"], first: ["fox", "hat", "dog"],
        final: ["dish", "dog", "fox"], blend: ["tent", "bell", "cat", "t e n t"], word: ["tent", "bell", "cat"] } },
    { t: "A hen hops in.", key: "hen", enter: "walk", act: ["thing:hop", "thing:hop", "thing:hop", "thing:sound"], q: {
        naming: ["e", "c", "a"], sound: ["e", "i", "a"], rhyme: ["pen", "pan", "hat", "hen"], first: ["heart", "pan", "dog"],
        final: ["pan", "pig", "hat"], blend: ["fish", "flag", "dish", "f i sh"], word: ["fish", "flag", "dish"] } },
    { t: "Mo grabs her bag.", key: "bag", enter: "drop", act: ["hero:goto:thing", "hero:lift:thing", "hero:back"], q: {
        naming: ["a", "o", "e"], sound: ["a", "e", "u"], rhyme: ["flag", "ball", "dog", "bag"], first: ["ball", "dog", "cup"],
        final: ["log", "leaf", "bell"], blend: ["hen", "hat", "can", "h e n"], word: ["hen", "hat", "can"] } },
    { t: "Mo hops on a rock.", key: "rock", act: ["hero:goto:thing", "hero:onto:thing", "hero:jump", "hero:jump", "hero:back"], q: {
        naming: ["r", "n", "v"], sound: ["r", "l", "w"], rhyme: ["sock", "ring", "sun", "rock"], first: ["ring", "sun", "cat"],
        final: ["sock", "sun", "ring"], blend: ["bag", "ball", "dog", "b a g"], word: ["bag", "ball", "dog"] } },
    { t: "A kite for the wind!", key: "kite", enter: "drop", act: ["thing:float", "hen:hop", "hero:hop"], q: {
        naming: ["k", "x", "h"], sound: ["k", "g", "t"], rhyme: ["light", "leaf", "can", "kite"], first: ["car", "hat", "dog"], final: ["hat", "hen", "cup"],
        blend: ["rock", "ring", "sock", "r o k"], word: ["rock", "ring", "sock"] } },
    { t: "Mo taps a drum.", key: "drum", act: ["hero:goto:thing", "hero:tap:thing", "hero:tap:thing", "hero:tap:thing", "hero:tap:thing", "hero:back"], q: {
        naming: ["d", "b", "q"], sound: ["d", "t", "g"], rhyme: ["plum", "pan", "dish", "drum"], first: ["dog", "map", "sun"], final: ["jam", "dog", "sun"],
        blend: ["kite", "can", "cat", "k eye t"], word: ["kite", "can", "cat"] } },
    { t: "Mo rings a bell.", key: "bell", enter: "drop", act: ["hero:goto:thing", "hero:tap:thing", "hero:tap:thing", "hero:tap:thing", "hero:back"], q: {
        naming: ["l", "i", "t"], sound: ["l", "r", "w"], rhyme: ["shell", "sock", "bag", "bell"], first: ["barn", "leaf", "dog"], final: ["wall", "cat", "sun"],
        blend: ["drum", "dish", "jam", "d r u m"], word: ["drum", "dish", "jam"] } },
    { t: "A box of snacks!", key: "box", enter: "roll", act: ["thing:hop", "hen:hop", "hero:hop"], q: {
        naming: ["x", "k", "z"], sound: ["x", "t", "z"], rhyme: ["fox", "ball", "sock", "box"], first: ["bag", "sock", "fox"],
        final: ["fox", "ball", "sun"], blend: ["bell", "bag", "ball", "b e l"], word: ["bell", "bag", "ball"] } },
    { t: "Beach party time!", act: ["friend:hop", "friend:stars", "hero:party:dive"] }
  ]},
  { id: "castle", title: "Dot and the queen", about: "Dot the pig brings gifts to the queen\u2019s castle.",
    journey: { hero: "pig", name: "Dot", friend: "queen", home: "castle", goal: "Hooray for the queen!",
      gifts: ["van", "yak", "zebra", "wig", "pot", "log", "gift", "ring", "queen"], kinds: { yak: "ride", zebra: "ride", wig: "wear", van: "pass", log: "pass", queen: "pass" },
      places: ["fence", "meadow", "woods", "orchard", "camp", "woods", "meadow", "pond", "fence", "meadow"],
      said: { carry: "Dot gets the {thing} for the queen!", ride: "The {thing} hops in the wagon!", wear: "Dot puts on the {thing}!", pass: "Bye, {thing}!", van: "The van zooms away!", log: "They hop over the log!", queen: "Dot is at the castle!", balloon: "A balloon for the wagon!" } },
    pages: [
    { t: "This is Dot.", act: ["hero:hop", "hero:sound"] },
    { t: "The queen has a party today!", show: 2, act: ["friend:spin", "hero:hop"] },
    { t: "Let's help Dot bring gifts!", show: 4, act: ["hero:spin", "hero:sound"] },
    { t: "The sun is up.", key: "sun", practice: true, act: ["sun:spin", "sun:pulse", "hero:hop"], q: {
        naming: ["s", "z", "a"], sound: ["s", "f", "m"], first: ["sock", "map", "hat"], final: ["pan", "pig", "hat"],
        blend: ["dog", "dish", "bag", "d o g"], word: ["dog", "dish", "bag"] } },
    { t: "The queen waits at the castle.", key: "queen", practice: true, think: "queen", act: ["hero:wiggle"], q: {
        naming: ["n", "h", "m"], sound: ["n", "m", "d"], final: ["moon", "map", "bag"], blend: ["cat", "can", "jet", "k a t"],
        word: ["cat", "can", "jet"] } },
    { t: "Dot sees a tree. Let's go!", key: "tree", practice: true, act: ["tree:wiggle", "tree:wiggle", "hero:hop"], q: {
        naming: ["t", "f", "l"], sound: ["t", "d", "p"], first: ["tent", "dog", "pan"], blend: ["map", "moon", "cup", "m a p"],
        word: ["map", "moon", "cup"] } },
    { t: "A van zips by.", key: "van", enter: "roll", act: ["thing:zip", "hero:hop"], q: {
        naming: ["v", "w", "y"], sound: ["v", "f", "z"], rhyme: ["pan", "pen", "pig", "van"], final: ["hen", "hat", "pig"],
        blend: ["queen", "can", "hen", "k w ee n"], word: ["queen", "can", "hen"] } },
    { t: "A yak wants to come.", key: "yak", enter: "walk", act: ["thing:goto:hero", "thing:hop", "thing:sound", "thing:back"], q: {
        naming: ["y", "v", "g"], sound: ["y", "w", "l"], first: ["yarn", "cat", "sun"], final: ["sock", "sun", "yarn"],
        blend: ["van", "bag", "hen", "v a n"], word: ["van", "bag", "hen"] } },
    { t: "A zebra jumps in too.", key: "zebra", enter: "walk", act: ["thing:jump", "thing:jump", "yak:hop"], q: {
        naming: ["z", "s", "x"], sound: ["z", "s", "j"], blend: ["yak", "yarn", "rock", "y a k"], word: ["yak", "yarn", "rock"],
         } },
    { t: "Look, a wig for Dot!", key: "wig", enter: "drop", act: ["thing:spin", "hero:hop"], q: {
        naming: ["w", "v", "m"], sound: ["w", "y", "r"], rhyme: ["pig", "wall", "bag", "wig"], first: ["wall", "pan", "dog"],
        final: ["dog", "wall", "sun"], word: ["zebra", "bag", "leaf"] } },
    { t: "A pot of soup is hot.", key: "pot", act: ["thing:wiggle", "hero:goto:thing", "hero:say:Ouch! It is hot!", "hero:jump", "hero:back"], q: {
        naming: ["p", "q", "b"], sound: ["p", "b", "t"], first: ["pen", "cat", "sun"], final: ["jet", "jam", "pen"],
        blend: ["wig", "wall", "bag", "w i g"], word: ["wig", "wall", "bag"] } },
    { t: "They hop over a log.", key: "log", enter: "roll", act: ["hero:goto:thing", "hero:over:thing", "hero:over:thing", "hero:back"], q: {
        naming: ["o", "a", "c"], sound: ["o", "u", "a"], rhyme: ["dog", "leaf", "bag", "log"], first: ["leaf", "dog", "sun"],
        final: ["bag", "leaf", "sun"], blend: ["pot", "pan", "cat", "p o t"], word: ["pot", "pan", "cat"] } },
    { t: "Dot gets a gift.", key: "gift", enter: "drop", act: ["hero:goto:thing", "thing:pulse", "thing:open", "hero:back"], q: {
        naming: ["g", "q", "y"], sound: ["g", "k", "d"], final: ["kite", "cup", "dog"], blend: ["log", "leaf", "bag", "l o g"],
        word: ["log", "leaf", "bag"] } },
    { t: "A ring for the queen!", key: "ring", enter: "drop", act: ["thing:spin", "thing:stars", "hero:hop"], q: {
        naming: ["i", "l", "j"], sound: ["i", "e", "a"], first: ["rock", "sun", "cat"], blend: ["gift", "dish", "cat", "g i f t"],
        word: ["gift", "dish", "cat"] } },
    { t: "Look! It is the queen!", key: "queen", enter: "walk", act: ["thing:hop", "hero:hop", "yak:hop", "zebra:hop"], q: {
        naming: ["q", "p", "g"], sound: ["q", "b", "g"], final: ["can", "cat", "cup"], blend: ["ring", "rock", "dish", "r i ng"],
        word: ["ring", "rock", "dish"] } },
    { t: "Hooray for the queen!", act: ["friend:hop", "friend:stars", "hero:party:waltz"] }
  ]}
];

/* How the computer voice says a single sound. A computer voice cannot say a sound on its own as cleanly as a person:
   stop sounds get a short "uh" after them ("buh"). These spellings are a stand-in until real recordings are added. Edit freely. */
AAC.SOUNDSAY = { b: "buh", d: "duh", g: "guh", k: "kuh", c: "kuh", p: "puh", t: "tuh", h: "huh", j: "juh", w: "wuh", y: "yuh", m: "mmm", n: "nnn", s: "sss", f: "fff", l: "lll", r: "rrr", v: "vvv", z: "zzz", sh: "shh", ks: "kss", x: "kss", kw: "kwuh", q: "kwuh", a: "ah", e: "eh", i: "ih", o: "aw", u: "uh", ar: "ar" };

/* How each letter name is said by the computer voice. */
AAC.LETTERNAME = { a: "ay", b: "bee", c: "see", d: "dee", e: "ee", f: "eff", g: "jee", h: "aitch", i: "eye", j: "jay", k: "kay", l: "el", m: "em", n: "en", o: "oh", p: "pee", q: "cue", r: "are", s: "ess", t: "tee", u: "you", v: "vee", w: "double you", x: "ex", y: "why", z: "zee" };
