/* DEFAULTS - change the numbers here to change how the assessment behaves. */
window.AAC = window.AAC || {};

AAC.SETTINGS = {
  choices: 3,                 // answer choices per item (teacher can change to 2 or 4 during a sitting)
  itemsPerSitting: 12,        // scored items in one sitting (about 7-10 minutes)
  warmupEachSitting: true,    // start each sitting with the unscored letter-matching warm-up
  supportAfterMisses: 2,      // after this many wrong answers in a row, the missed item is shown again with support
  stopTaskAfterNotYet: 4,     // stop a task after this many "not yet" results in a row (0 = never stop)
  digraphCriterion: 0.6,      // share of single letter sounds answered independently before digraphs open
  nextDelayMs: 900,           // pause between a selection and the next item
  dwellMs: 1200,              // default dwell time before a choice is selected
  scanMs: 1600,               // default time each choice stays highlighted in switch scanning
  rtFlag: { fast: 0.4, slow: 2.5, minResponses: 5 },   // flag answers faster/slower than this multiple of the student's median
  preferredVoices: ["Samantha", "Ava", "Allison", "Jenny", "Aria", "Google US English", "Zira"],   // American voices tried in this order outside Claude
  letterFont: "Andika"        // letter shapes used on choices (single-storey a and g)
};

/* What a new student profile starts with. Every one of these is a toggle on the profile page. */
AAC.DEFAULT_PROFILE = {
  method: "touch",            // touch | scan | dwell | partner
  dwellMs: 1200,
  scanMs: 1600,
  contrast: false,            // high contrast, dark background
  simple: false,              // plain display: no story, no progress character, no decoration
  textSize: "m",              // s | m | l
  sounds: true,               // neutral sound when a choice is selected
  animations: true,           // neutral animation when a choice is selected
  voice: true,                // computer voice reads letter names, words and story pages
  ttsVoice: "buttery",        // which Claude voice reads aloud in the shared link: buttery | airy | glassy | rounded
  story: true,                // story shell on/off
  topic: "animals",           // animals | beach | food
  progress: true,             // progress character along the top
  reward: "confetti",         // confetti | dance | none
  hideTeacher: false,         // hide the teacher bar (hold the top-right corner to open it)
  aacGrid: false              // lay choices out as a grid like an AAC page (placeholder)
};

AAC.METHODS = {
  touch:   { label: "Touch or mouse",   mode: "Touch",          help: "The student taps a choice." },
  scan:    { label: "Switch scanning",  mode: "Switch",         help: "Choices light up one at a time. Space, Enter or a switch selects the lit choice." },
  dwell:   { label: "Dwell (eye gaze or head pointer)", mode: "Dwell", help: "Resting the pointer on a choice selects it. A real eye-gaze device that moves the pointer works the same way." },
  partner: { label: "Teacher records",  mode: "AAC device",     help: "The student answers on their AAC device, by pointing, eye gaze, gesture or sign. You tap what they chose." }
};
AAC.MODES = ["Touch", "Switch", "Dwell", "AAC device", "Pointing", "Eye gaze", "Gesture or sign", "Printed cards", "Vocalization"];
