/* DEFAULTS - change the numbers here to change how the assessment behaves. */
window.AAC = window.AAC || {};

AAC.SETTINGS = {
  choices: 3,                 // answer choices per item (teacher can change to 2 or 4 during a sitting)
  nextDelayMs: 1700,          // pause between an answer and the next page (long enough for "Great try!")
  readMs: 2600,               // how long a sentence stays before the story moves on or the question pops up...
  readMsPerWord: 450,         // ...plus this much for every word in it
  holdMs: 500,                // with the child lock on, teacher buttons must be held this long
  showAfterNoResponse: false, // true = after "No response", show the answer before the story goes on. Off: the story just goes on
  cheer: [523, 659, 784, 1047],           // the notes played after every answer, right or wrong
  fanfare: [523, 659, 784, 1047, 784, 1047, 1319],   // the notes at the end of the story
  touchSounds: { dog: [[330, 262], "square"], cat: [[784, 988, 784], "sine"], pig: [[196, 175, 196], "sawtooth"], sun: [[880, 1175, 1568], "sine"], ball: [[440, 330, 440, 330], "triangle"], barn: [[262, 330], "triangle"], tent: [[392, 494], "triangle"], fish: [[988, 1319], "sine"], hat: [[523, 392], "triangle"] },
  praise: ["Great try!", "Thank you!"],   // said after every answer, right or wrong
  dwellMs: 1000,              // default dwell time. Studies with adults rate about 250-1000 ms as usable; children may need longer
  scanMs: 1600,               // default time each choice stays highlighted in switch scanning
  rtFlag: null,               // OFF. Response times are recorded, but nothing is flagged until thresholds are agreed.
                              // To switch on: { fast: 0.4, slow: 2.5, minResponses: 5 }
  preferredVoices: ["Ava", "Samantha", "Allison", "Jenny", "Aria", "Michelle", "Emma", "Google US English", "Zira"],   // American voices tried in this order outside Claude
  letterFont: "Andika"        // letter shapes used on choices (single-storey a and g)
};

/* What a new student profile starts with. Every one of these is a toggle on the profile page. */
AAC.DEFAULT_PROFILE = {
  method: "touch",            // touch | scan | dwell | partner
  dwellMs: 1000,
  scanMs: 1600,
  contrast: false,            // high contrast, dark background
  simple: false,              // plain display: no story, no progress character, no decoration
  textSize: "m",              // s | m | l
  sounds: true,               // neutral sound when a choice is selected
  animations: true,           // neutral animation when a choice is selected
  voice: true,                // computer voice reads letter names, words and story pages
  ttsVoice: "buttery",        // which Claude voice reads aloud in the shared link: buttery | airy | glassy | rounded
  story: true,                // story pages on/off. Off = only the questions are shown
  progress: true,             // sticker row along the top: one sticker for every answer
  reward: "confetti",         // confetti | dance | none
  pauseQ: 800,                // narration: pause in milliseconds between the question and the first choice
  pauseC: 700,                // narration: pause in milliseconds between two choices
  practice: 0,                // unscored warm-up questions before the real ones: 0 (none), 1, 2 or 3
  confirm: true,              // touch: the child picks a tile, then gives it to the hero (a second tap, or a drag). false = one touch answers
  mix: false,                 // true = several skills can be ticked for one story (advanced)
  guided: true,               // true = the teacher moves the story on (Next, Ask the question). false = the story plays by itself
  panel: "open",              // the teacher panel during a story: "open", or "closed" = student view (only a small Teacher handle is left)
  lock: false,                // child lock, off unless the teacher turns it on: teacher buttons must then be held, so a stray touch does nothing
  aacGrid: false              // lay choices out as a grid like an AAC page (placeholder)
};

AAC.METHODS = {
  touch:   { label: "Touch or mouse",   mode: "Touch",          help: "The student taps a choice." },
  scan:    { label: "Switch scanning",  mode: "Switch",         help: "Choices light up one at a time. Space, Enter or a switch selects the lit choice." },
  dwell:   { label: "Dwell (eye gaze or head pointer)", mode: "Dwell", help: "Resting the pointer on a choice selects it. A real eye-gaze device that moves the pointer works the same way." },
  partner: { label: "Teacher records",  mode: "AAC device",     help: "The student answers on their AAC device, by pointing, eye gaze, gesture or sign. You tap what they chose." }
};
AAC.MODES = ["Touch", "Switch", "Dwell", "AAC device", "Pointing", "Eye gaze", "Gesture or sign", "Printed cards", "Vocalization"];
