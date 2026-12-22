/* SKILLS AND TEACHER SCRIPTS - edit the wording here.
   {target} = the answer, {say} = how a letter name is spoken, {sound} = a sound in slashes,
   {sounds} = the sounds of a word one by one, {word} = the word to rhyme with, {names} = the three pictures, left to right.
     speak  what the computer voice asks. {spoken} is a single sound as the voice says it (see AAC.SOUNDSAY in data/books.js).
            A computer voice is not exact for single sounds, so the teacher can always say the line in the dark bar instead.
     script what the teacher says when the question pops up, then a short tip
     named  true = after the question, each choice is named aloud while its tile lights up (as ATLAS-PA does)
     prompt "target" = the thing the question is about is shown as a picture next to the choices (as PALS and ATLAS-PA do)
     ex     the example shown on the Assess page */
window.AAC = window.AAC || {};

/* Two groups of skills, as Andrea described them on 15 December. */
AAC.SECTIONS = [
  { id: "letters", title: "Letters and words", tasks: ["naming", "sound", "word"] },
  { id: "sounds",  title: "Sounds in words (phonological awareness)", tasks: ["rhyme", "first", "final", "blend"] }
];

AAC.TASKS = {
  naming: { name: "Letter names", short: "Names", prompt: "voice", ex: "\u201cCan you find the letter c, like in cat?\u201d",
    speak: "Can you find the letter {say}, like in {key}?",
    script: "\"Can you find the letter {target}, like in {key}?\" Say the name, not the sound." },
  sound: { name: "Letter sounds", short: "Sounds", prompt: "teacher", ex: "\u201cWhich letter says /k/, like in cat?\u201d",
    speak: "Which letter says, {spoken}, like in {key}?",
    script: "\"Which letter says {sound}, like in {key}?\" Say the sound, not the letter name." },
  word: { name: "Word reading", short: "Words", prompt: "text", ex: "A written word. \u201cRead this word. Which picture is it?\u201d",
    speak: "{lead}Read this word. Which picture is it?",
    script: "\"{lead}Read this word. Which picture is it?\" Do not read the word aloud and do not name the three choices. The word is something met earlier in the story, not the thing in this scene: the scene would give the answer away." },
  rhyme: { name: "Rhyming", short: "Rhyme", prompt: "target", named: true, ex: "\u201cWhich one rhymes with cat?\u201d",
    speak: "Which one rhymes with, {word}?",
    script: "\"Which one rhymes with {word}?\" Then name the three things: {names}." },
  first: { name: "First sounds", short: "First", prompt: "target", named: true, ex: "\u201cWhich one starts with the same sound as cat?\u201d",
    speak: "Which one starts with the same sound as, {key}?",
    script: "\"Which one starts with the same sound as {tword}?\" Then name the three things: {names}." },
  final: { name: "Last sounds", short: "Last", prompt: "target", named: true, ex: "\u201cWhich one ends with the same sound as cat?\u201d",
    speak: "Which one ends with the same sound as, {key}?",
    script: "\"Which one ends with the same sound as {tword}?\" Then name the three things: {names}." },
  blend: { name: "Blending sounds", short: "Blend", prompt: "teacher", named: true, ex: "\u201cListen to the sounds: /d/ /o/ /g/. What word is it?\u201d",
    speak: "{lead}Listen to the sounds. {spoken}. What word is it?",
    script: "\"{lead}Listen to the sounds: {sounds}. What word is it?\" Then name the three things: {names}. Say the sounds slowly, one after the other. The word is something met earlier in the story, not the thing in this scene: the scene would give the answer away." }
};

/* Short teacher help. */
AAC.HELP = {
  setup: [
    "Sit next to the student. You hold or steady the tablet. The student only touches the pictures and the answer tiles.",
    "On Assess: 1. choose a skill, 2. choose a story, 3. press Start the assessment. Every question in the story is then about that skill.",
    "The child answers by giving a choice to the hero of the story: when a question is asked the hero comes down beside the choices and holds his bag open, and the child drags a card into the bag. He says thank you and walks back into the picture, the same for every answer. A touch alone is never recorded. A child who cannot drag can use switch scanning, dwell, or Teacher records.",
    "In the settings menu (press the student's name, top right): the pauses of the voice, practice questions first (none, 1, 2 or 3; they do not count), automatic play, mixing several skills in one story, and recording a paper-based assessment.",
    "You move the story on yourself (teacher-guided, the usual way). A sentence appears and the characters act it out. Read it together and talk about the picture for as long as you like. Press Next when the student is ready: the question comes up, and after the answer Next goes on. Back shows the sentence before; an answer already given is kept and not asked again. Read again repeats the sentence.",
    "If you prefer, choose Automatic on Assess: the story then plays by itself, a question pops up after each sentence, and you can pause.",
    "Hide closes the teacher panel, so the student sees only the story, the question and the choices. Two small arrows stay for going on and back. Hold the small Teacher handle in the corner (or press T) to open the panel again. With a keyboard, the right and left arrow keys go on and back.",
    "The first 3 questions are practice: a hand shows the answer. Then you decide: start the questions, practise again, or stop for today.",
    "The story waits for the answer, so give as much time as the student needs. Every answer gets a sticker and \u201cGreat try!\u201d, right or wrong. Then the story goes on.",
    "Press Stop to end for today: every answer so far is kept. In Automatic, Pause holds the story at any moment.",
    "If you helped, press With help while the question is open; Add a note is beside it and is saved with that question. After the answer, press Fix the last answer and tick With help there, or Add a note. If there is no answer, press No response: it is saved and the story goes on, without showing the answer.",
    "You can change the skills during the story, under More.",
    "If the student answers out loud, by pointing, by looking or on their AAC device, tap the tile they meant. Fix the last answer puts right a tile touched by accident."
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
    "Turn the story off on the Child's settings page if it pulls attention away. Only the questions are shown then.",
    "Stop when the student has had enough. Pause saves every answer and marks nothing wrong."
  ],
  lock: "Buttons work with one quick tap. If the student keeps touching the buttons in the dark bar, turn on Child lock (under More, or on the Child's settings page): the buttons must then be held for half a second. A wrong tap on a tile can be put right with Fix the last answer: the first answer is kept in the record.",
  methodFailing: "If answers look accidental or the student cannot select, try another method: switch to Teacher records and let the student point or look, or move to printed cards. Answers already recorded are kept."
};

AAC.NOTE_CHIPS = ["Tired", "Distracted", "Unwell", "Technology problem", "Noisy room", "Changed the materials", "Great focus today"];
