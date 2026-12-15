/* SKILL AREAS, TASKS AND TEACHER SCRIPTS - edit the wording here.
   In a script, {target} is replaced by the letter, {say} by how the letter name is spoken,
   {sound} by the sound in slashes, {keyword} by an example word and {word} by the spoken word. */
window.AAC = window.AAC || {};

/* The nine skill areas, in the developmental order agreed on 7 December. */
AAC.SECTIONS = [
  { id: "print",    n: 1, title: "Print conventions",              status: "locked",  blurb: "Parts of a book, where reading starts, words and pictures." },
  { id: "phono",    n: 2, title: "Phonological awareness",         status: "locked",  blurb: "Rhyme, first and last sounds, blending sounds." },
  { id: "naming",   n: 3, title: "Letter identification and naming", status: "open",  blurb: "Hear a letter name, find the letter.", tasks: ["nameUpper", "nameLower"] },
  { id: "sound",    n: 4, title: "Letter-sound knowledge",         status: "open",    blurb: "Hear a sound, find the letter.", tasks: ["sound", "digraph", "firstSound"] },
  { id: "decoding", n: 5, title: "Word reading: decoding",         status: "locked",  blurb: "Real and nonsense words that can be sounded out." },
  { id: "sight",    n: 6, title: "Word reading: sight words",      status: "locked",  blurb: "Words read by sight." },
  { id: "spelling", n: 7, title: "Spelling",                       status: "locked",  blurb: "Spelling words by choosing letters." },
  { id: "comp",     n: 8, title: "Reading comprehension",          status: "preview", blurb: "Read a word or sentence, find the picture.", tasks: ["wordPic"] },
  { id: "lang",     n: 9, title: "Language comprehension screener", status: "locked", blurb: "A short check that points to a fuller language assessment." }
];

AAC.TASKS = {
  match: {
    title: "Warm-up: letter matching", short: "Warm-up", scored: false, prompt: "model",
    intro: "Not scored. Checks that the student can choose an answer.",
    script: "\"Find the one that looks the same.\" Point to the letter at the top.",
    paper: "\"Find the one that looks the same.\" Show the model card and the strip."
  },
  nameUpper: {
    title: "Letter names: uppercase", short: "Names A", scored: true, prompt: "voice",
    intro: "The student hears a letter name and finds the letter.",
    speak: "Find the letter {say}.",
    script: "\"Find the letter {target}.\" Say the name, not the sound.",
    model: "\"This is {target}. I choose {target}.\" Touch it, or show it on the student's AAC system.",
    practice: "\"Now you try. Find the letter {target}.\"",
    support: "\"Find the letter {target}.\" First point to each choice and name it.",
    paper: "\"Find the letter {target}.\" Tap what the student chose."
  },
  nameLower: {
    title: "Letter names: lowercase", short: "Names a", scored: true, prompt: "voice",
    intro: "The same task with lowercase letters.",
    speak: "Find the letter {say}.",
    script: "\"Find the letter {target}.\" Say the name, not the sound.",
    model: "\"This is {target}. I choose {target}.\" Touch it, or show it on the student's AAC system.",
    practice: "\"Now you try. Find the letter {target}.\"",
    support: "\"Find the letter {target}.\" First point to each choice and name it.",
    paper: "\"Find the letter {target}.\" Tap what the student chose."
  },
  sound: {
    title: "Letter sounds", short: "Sounds", scored: true, prompt: "teacher",
    intro: "You say a sound and the student finds the letter. The computer voice is not used for sounds.",
    script: "\"Which letter makes {sound}?\" The sound in {keyword}. Do not say the letter name.",
    model: "\"{sound}. This letter makes {sound}.\" Touch it, or show it on the student's AAC system.",
    practice: "\"Now you try. Which letter makes {sound}?\" The sound in {keyword}.",
    support: "\"Which letter makes {sound}?\" First point to each choice and say its sound.",
    paper: "\"Which letter makes {sound}?\" The sound in {keyword}. Tap what the student chose."
  },
  digraph: {
    title: "Digraphs", short: "Digraphs", scored: true, prompt: "teacher", gate: "sound",
    intro: "Two letters that make one sound.",
    script: "\"Which letters make {sound}?\" The sound in {keyword}.",
    model: "\"{sound}. These two letters make {sound}.\" Touch them.",
    practice: "\"Now you try. Which letters make {sound}?\"",
    support: "\"Which letters make {sound}?\" First point to each choice and say its sound.",
    paper: "\"Which letters make {sound}?\" The sound in {keyword}."
  },
  firstSound: {
    title: "First sound in a word", short: "First sounds", scored: true, prompt: "word",
    intro: "The student hears a word, sees its picture, and finds the letter for the first sound.",
    speak: "{word}. What is the first sound in {word}?",
    script: "\"{word}. Which letter makes the first sound?\"",
    model: "\"{word} starts with {sound}. This letter makes {sound}.\" Touch it.",
    practice: "\"Now you try. {word}. Which letter makes the first sound?\"",
    support: "\"{word}. Which letter makes the first sound?\" Stretch the first sound, then say each choice's sound.",
    paper: "\"{word}. Which letter makes the first sound?\" Show the picture card too."
  },
  wordPic: {
    title: "Word and sentence to picture", short: "Word to picture", scored: true, prompt: "text",
    intro: "Preview. The student reads and chooses the picture. Nothing is read aloud.",
    script: "\"Read this. Find the picture that goes with it.\" Do not read the text aloud.",
    model: "\"This picture goes with it.\" Read the text aloud first, then touch the picture.",
    practice: "\"Now you try. Read this. Find the picture.\"",
    support: "\"Read this. Find the picture.\" Name each picture first. Do not read the text aloud.",
    paper: "\"Read this. Find the picture that goes with it.\" Show the text card too."
  }
};

/* Short teacher help. */
AAC.HELP = {
  setup: [
    "Add the student and choose how they answer: touch, switch, dwell, or you recording what they show you.",
    "Pick a story topic the student likes, or turn the story off for a plain display.",
    "Choose a skill area and press Start. Each sitting is about 12 scored items and can be paused at any time.",
    "Every task starts with your turn, then one practice item, then the scored items.",
    "At the end, open Results to see each letter as independent, with support, or not yet."
  ],
  modeling: [
    "Use the student's own system for your turn: their AAC device, letter board, or printed cards.",
    "Say what you are doing as you do it: \"I am looking for B. Here it is.\"",
    "For partner-assisted scanning, point to each choice left to right and wait for the student's yes signal.",
    "For eye gaze with printed cards, hold the strip up with the choices well apart and watch where the student looks."
  ],
  distractions: [
    "Use a quiet corner or turn the student's seat away from the room.",
    "Clear the table of everything except the screen or the cards.",
    "Turn on the plain display if the story or sounds pull attention away.",
    "Stop when the student has had enough. \"Not a good time\" saves progress and marks nothing wrong."
  ],
  methodFailing: "If answers look accidental or the student cannot select, try another method: switch to Teacher records and let the student point or look, or move to printed cards. Answers already recorded are kept."
};

AAC.NOTE_CHIPS = ["Tired", "Distracted", "Unwell", "Technology problem", "Noisy room", "Changed the materials", "Great focus today"];
