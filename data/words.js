/* THE WORD LIST - every word that has a picture, with the sounds it is said with (not its spelling).
   tools/check_books.js uses it to check every question by sound: one right answer, no second right answer.
   The item review page shows it next to each question, so a reviewer can see why an answer counts as right.
   Sound codes: a (cat), e (hen), i (pig), o (dog), u (cup), aw (ball), ay (wave), ee (tree), eye (kite), oo (moon), ar (star), uh (zebra),
   sh, ng, and single consonants. A new picture needs a line here before it can be used in a question.
   This list is a first draft and needs review by the literacy team. */
window.AAC = window.AAC || {};
AAC.WORDS = {
  apple: "a p l", bag: "b a g", ball: "b aw l", barn: "b ar n", basket: "b a s k i t", bell: "b e l", box: "b o k s", bread: "b r e d",
  can: "k a n", cap: "k a p", car: "k ar", castle: "k a s l", cat: "k a t", crab: "k r a b", cup: "k u p", dish: "d i sh", dog: "d o g", drum: "d r u m",
  egg: "e g", fish: "f i sh", flag: "f l a g", fox: "f o k s", gift: "g i f t", hat: "h a t", heart: "h ar t", hen: "h e n", jam: "j a m", jet: "j e t",
  kite: "k eye t", leaf: "l ee f", light: "l eye t", plum: "p l u m", shell: "sh e l", log: "l o g", map: "m a p", moon: "m oo n", pan: "p a n", pen: "p e n", pig: "p i g", pot: "p o t", queen: "k w ee n",
  ring: "r i ng", rock: "r o k", sock: "s o k", spoon: "s p oo n", star: "s t ar", sun: "s u n", tent: "t e n t", tree: "t r ee", van: "v a n",
  wagon: "w a g uh n", wall: "w aw l", wave: "w ay v", wig: "w i g", yak: "y a k", yarn: "y ar n", zebra: "z ee b r uh"
};
/* The sound each letter is asked for in the letter-sound questions (the most common one; c, g, q and x need the team's decision). */
AAC.LETTERSOUND = { a: "a", b: "b", c: "k", d: "d", e: "e", f: "f", g: "g", h: "h", i: "i", j: "j", k: "k", l: "l", m: "m", n: "n", o: "o", p: "p", q: "k w", r: "r", s: "s", t: "t", u: "u", v: "v", w: "w", x: "k s", y: "y", z: "z" };
