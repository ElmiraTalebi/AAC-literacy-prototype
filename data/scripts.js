/* SKILL AREAS, PARTS AND TEACHER SCRIPTS - edit the wording here.
   In a script, {target} is replaced by the letter, {say} by how the letter name is spoken,
   {sound} by the sound in slashes and {word} by a word from the story page.
     speak  what the computer voice asks (letter names only; the teacher always says letter sounds)
     script what the teacher says when the question pops up
     show   what the teacher says when pointing to a letter on a story page
     teach  what the teacher says on a teaching page, where the answer is shown */
window.AAC = window.AAC || {};

/* The two skill areas. Each one has its own story books (data/books.js). */
AAC.SECTIONS = [
  { id: "naming", n: 1, title: "Letter identification and naming", blurb: "Hear a letter name, find the letter.", tasks: ["nameLower", "nameUpper"] },
  { id: "sound",  n: 2, title: "Letter-sound knowledge",           blurb: "Hear a sound, find the letter.",      tasks: ["sound"] }
];

AAC.TASKS = {
  nameUpper: {
    name: "Letter names: uppercase", title: "Letter names: uppercase", short: "Names A", prompt: "voice",
    speak: "Can you find the letter {say}?",
    script: "\"Can you find the letter {target}?\" Say the name, not the sound.",
    show: "\"Look, this is {target}. {target}, like in {word}.\" Point to the letter card.",
    teach: "\"Can you find {target}? Here it is.\" The hand shows the answer."
  },
  nameLower: {
    name: "Letter names: lowercase", title: "Letter names: lowercase", short: "Names a", prompt: "voice",
    speak: "Can you find the letter {say}?",
    script: "\"Can you find the letter {target}?\" Say the name, not the sound.",
    show: "\"Look, this is {target}. {target}, like in {word}.\" Point to the letter in the word.",
    teach: "\"Can you find {target}? Here it is.\" The hand shows the answer."
  },
  sound: {
    name: "Letter sounds", title: "Letter sounds", short: "Sounds", prompt: "teacher",
    script: "\"Can you find the one that says {sound}?\" Say the sound, not the letter name.",
    show: "\"Look, this letter says {sound}. {sound}, like in {word}.\" Point to the letter in the word.",
    teach: "\"Can you find the one that says {sound}? Here it is.\" The hand shows the answer."
  },
  digraph: {
    name: "Two-letter sounds: sh, ch, th", does: "You say a sound. {name} finds the two letters.",
    title: "Digraphs", short: "Digraphs", scored: true, prompt: "teacher", gate: "sound",
    intro: "Two letters that make one sound.",
    script: "\"Which letters make {sound}?\" The sound in {keyword}.",
    model: "\"{sound}. These two letters make {sound}.\" Touch them.",
    practice: "\"These two letters make {sound}. Now you find them.\" Point to them first if the student needs to see how.",
    support: "\"Which letters make {sound}?\" First point to each choice and say its sound.",
    paper: "\"Which letters make {sound}?\" The sound in {keyword}."
  },
  firstSound: {
    name: "First sound in a word", does: "{name} hears a word and finds the letter it starts with.",
    title: "First sound in a word", short: "First sounds", scored: true, prompt: "word",
    intro: "The student hears a word, sees its picture, and finds the letter for the first sound.",
    speak: "{word}. What is the first sound in {word}?",
    script: "\"{word}. Which letter makes the first sound?\"",
    model: "\"{word} starts with {sound}. This letter makes {sound}.\" Touch it.",
    practice: "\"{word} starts with {sound}. Find the letter for {sound}.\" Point to it first if the student needs to see how.",
    support: "\"{word}. Which letter makes the first sound?\" Stretch the first sound, then say each choice's sound.",
    paper: "\"{word}. Which letter makes the first sound?\" Show the picture card too."
  }
};

/* Short teacher help. */
AAC.HELP = {
  setup: [
    "Sit next to the student. You hold or steady the tablet and you turn the pages. The student only touches the answer tiles.",
    "On Assess, pick a book and press Start. Each book is one short story that checks one skill for about 9 letters.",
    "The first 3 pages are teaching pages: the question pops up and a hand shows the answer. Then you decide: start the questions, teach again, or stop for today.",
    "On each story page, read the sentence. If a letter is marked, point to it and say what the dark bar tells you. Every letter is shown on two pages before it is asked.",
    "Press Ask when the bar offers it. Three letters pop up on the page and the student chooses one. Give as much wait time as the student needs.",
    "Every answer gets a sticker and \u201cGreat try!\u201d, right or wrong. Then the story goes on.",
    "If the student answers out loud, by pointing, by looking or on their AAC device, choose Teacher records on the Profile page and tap the tile they meant."
  ],
  modeling: [
    "Use the student's own system for your turn: their AAC device, letter board, or printed cards.",
    "Say what you are doing as you do it: \"I see a b. Here it is.\"",
    "For partner-assisted scanning, point to each choice left to right and wait for the student's yes signal.",
    "For eye gaze with printed cards, hold the strip up with the choices well apart and watch where the student looks."
  ],
  distractions: [
    "The pictures on a story page move when touched. That is there to bring the student into the book before a question.",
    "Use a quiet corner or turn the student's seat away from the room.",
    "Turn the story off on the Profile page if it pulls attention away. Only the questions are shown then.",
    "Stop when the student has had enough. Pause saves every answer and marks nothing wrong."
  ],
  lock: "With the child lock on, the buttons in the dark bar must be held for half a second, so a stray touch from the student does nothing. A wrong tap on a tile can be put right with Fix: the first answer is kept in the record.",
  methodFailing: "If answers look accidental or the student cannot select, try another method: switch to Teacher records and let the student point or look, or move to printed cards. Answers already recorded are kept."
};

AAC.NOTE_CHIPS = ["Tired", "Distracted", "Unwell", "Technology problem", "Noisy room", "Changed the materials", "Great focus today"];
