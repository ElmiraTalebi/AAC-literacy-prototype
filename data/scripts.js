/* SKILL AREAS, TASKS AND TEACHER SCRIPTS - edit the wording here.
   In a script, {target} is replaced by the letter, {say} by how the letter name is spoken,
   {sound} by the sound in slashes, {keyword} by an example word and {word} by the spoken word. */
window.AAC = window.AAC || {};

/* The nine skill areas, in the developmental order agreed on 7 December. */
AAC.SECTIONS = [
  { id: "print",    n: 1, title: "Print conventions",              status: "locked",  blurb: "Parts of a book, where reading starts, words and pictures." },
  { id: "phono",    n: 2, title: "Phonological awareness",         status: "locked",  blurb: "Rhyme, first and last sounds, blending sounds." },
  { id: "naming",   n: 3, title: "Letter identification and naming", status: "open",  blurb: "Hear a letter name, find the letter. Uppercase, then lowercase.", tasks: ["nameUpper", "nameLower"] },
  { id: "sound",    n: 4, title: "Letter-sound knowledge",         status: "open",    blurb: "Hear a sound, find the letter. Then digraphs and first sounds in words.", tasks: ["sound", "digraph", "firstSound"] },
  { id: "decoding", n: 5, title: "Word reading: decoding",         status: "locked",  blurb: "Real and nonsense words that can be sounded out." },
  { id: "sight",    n: 6, title: "Word reading: sight words",      status: "locked",  blurb: "Words read by sight." },
  { id: "spelling", n: 7, title: "Spelling",                       status: "locked",  blurb: "Spelling words by choosing letters." },
  { id: "comp",     n: 8, title: "Reading comprehension",          status: "preview", blurb: "Match a written word or sentence to a picture. Three sample items.", tasks: ["wordPic"] },
  { id: "lang",     n: 9, title: "Language comprehension screener", status: "locked", blurb: "A short check that points to a fuller language assessment." }
];

AAC.TASKS = {
  match: {
    title: "Warm-up: letter matching", short: "Warm-up", scored: false, prompt: "model",
    intro: "This warm-up is not scored. It checks that the student can choose an answer with their response method.",
    script: "Point to the letter at the top. Say: \"Find the one that looks the same.\"",
    paper: "Show the model card and the choice strip. Say: \"Find the one that looks the same.\""
  },
  nameUpper: {
    title: "Letter names: uppercase", short: "Names A", scored: true, prompt: "voice", column: "Name, uppercase",
    intro: "The student hears a letter name and finds the letter.",
    speak: "Find the letter {say}.",
    script: "Say: \"Find the letter {target}.\" Use the letter's name, not its sound.",
    model: "Your turn first. Say: \"This is {target}. I am choosing {target}.\" Then touch it, or show it on the student's AAC system or letter board.",
    practice: "Say: \"Now you try. Find the letter {target}.\" If the answer is wrong, show the right one and try it together.",
    support: "Point to each choice and name it. Then say again: \"Find the letter {target}.\"",
    paper: "Lay down strip {code}. Say: \"Find the letter {target}.\" Tap below what the student chose."
  },
  nameLower: {
    title: "Letter names: lowercase", short: "Names a", scored: true, prompt: "voice", column: "Name, lowercase",
    intro: "The same task with lowercase letters.",
    speak: "Find the letter {say}.",
    script: "Say: \"Find the letter {target}.\" Use the letter's name, not its sound.",
    model: "Your turn first. Say: \"This is {target}. I am choosing {target}.\" Then touch it, or show it on the student's AAC system or letter board.",
    practice: "Say: \"Now you try. Find the letter {target}.\" If the answer is wrong, show the right one and try it together.",
    support: "Point to each choice and name it. Then say again: \"Find the letter {target}.\"",
    paper: "Lay down strip {code}. Say: \"Find the letter {target}.\" Tap below what the student chose."
  },
  sound: {
    title: "Letter sounds", short: "Sounds", scored: true, prompt: "teacher", column: "Sound",
    intro: "You say a letter sound and the student finds the letter. The computer voice is not used for sounds.",
    script: "Say: \"Which letter makes this sound? {sound}\" Say the sound as in \"{keyword}\". Do not say the letter name or the example word.",
    model: "Your turn first. Say: \"{sound}. This letter makes the sound {sound}.\" Then touch it, or show it on the student's AAC system.",
    practice: "Say: \"Now you try. Which letter makes this sound? {sound}\" If the answer is wrong, show the right one and try it together.",
    support: "Point to each choice and say its sound. Then say again: \"Which letter makes {sound}?\"",
    paper: "Lay down strip {code}. Say: \"Which letter makes this sound? {sound}\" (as in \"{keyword}\"). Tap below what the student chose."
  },
  digraph: {
    title: "Digraphs", short: "Digraphs", scored: true, prompt: "teacher", gate: "sound",
    intro: "Two letters that make one sound. This opens once enough single sounds are answered independently.",
    script: "Say: \"Which letters make this sound? {sound}\" Say the sound as in \"{keyword}\". Do not say the example word.",
    model: "Your turn first. Say: \"{sound}. These two letters make the sound {sound}.\" Then touch them.",
    practice: "Say: \"Now you try. Which letters make this sound? {sound}\"",
    support: "Point to each choice and say its sound. Then say again: \"Which letters make {sound}?\"",
    paper: "Lay down strip {code}. Say: \"Which letters make this sound? {sound}\" (as in \"{keyword}\")."
  },
  firstSound: {
    title: "First sound in a word", short: "First sounds", scored: true, prompt: "word",
    intro: "The student hears a word, sees its picture, and finds the letter for the first sound. No word is printed.",
    speak: "{word}. What is the first sound in {word}?",
    script: "Say: \"{word}. Which letter makes the first sound in {word}?\"",
    model: "Your turn first. Say: \"{word} starts with {sound}. This letter makes {sound}.\" Then touch it.",
    practice: "Say: \"Now you try. {word}. Which letter makes the first sound in {word}?\"",
    support: "Say the word slowly, stretching the first sound. Point to each choice and say its sound. Then ask again.",
    paper: "Show the picture card for \"{word}\" and strip {code}. Say: \"Which letter makes the first sound in {word}?\""
  },
  wordPic: {
    title: "Word and sentence to picture", short: "Word to picture", scored: true, prompt: "text",
    intro: "Preview only. The student reads the word or sentence and chooses the picture. Nothing is read aloud.",
    script: "Point to the text. Say: \"Read this. Find the picture that goes with it.\" Do not read the text aloud.",
    model: "Your turn first. Read the text aloud, then say: \"This picture goes with it.\" Touch the picture.",
    practice: "Say: \"Now you try. Read this. Find the picture that goes with it.\"",
    support: "Point to each picture and name it. Do not read the text aloud. Then ask again.",
    paper: "Show the text card and strip {code}. Say: \"Read this. Find the picture that goes with it.\""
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
