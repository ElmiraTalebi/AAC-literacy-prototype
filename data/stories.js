/* STORIES AND PICTURES - edit the stories here, or add one.
   A story has a hero (walks along the progress bar), a goal (waits at the end of the bar) and pages.
   Every story needs the same number of pages (7): a start, a problem, helpers, and a happy ending.
   The first page opens the sitting, the last page closes it, and the others are spread between the items.
   Each page: text (read aloud), bg (a background from AAC.BGS), put (what is in the picture).
   put is a list of [picture, x, y, size] on a 200 x 120 stage. "text:Pop!" writes a word in the picture. */
window.AAC = window.AAC || {};

AAC.STORIES = {
  animals: { title: "Pip and the lost ball", hero: "dog", goal: "ball", pages: [
    { text: "Pip the dog loves his ball.", bg: "park",
      put: [["dog", 55, 42, 52], ["ball", 122, 70, 24]] },
    { text: "One day the ball rolls away. Where did it go?", bg: "park",
      put: [["ball", 172, 44, 11], ["dog", 28, 44, 50], ["text:?", 92, 62, 30]] },
    { text: "Pip asks Mo the cat. “It rolled to the farm,” says Mo.", bg: "park",
      put: [["tree", 128, 6, 78], ["dog", 22, 50, 44], ["cat", 80, 52, 42]] },
    { text: "At the farm, the pig says, “It went splash, into the pond!”", bg: "farm",
      put: [["barn", 122, 14, 70], ["dog", 12, 52, 42], ["pig", 66, 54, 44]] },
    { text: "Pip looks in the pond. A fish is pushing the ball!", bg: "pond",
      put: [["dog", 8, 38, 46], ["fish", 92, 80, 30], ["ball", 126, 80, 18]] },
    { text: "Flip! The fish sends the ball up, up, up.", bg: "pond",
      put: [["dog", 8, 40, 46], ["fish", 96, 82, 30], ["ball", 112, 22, 24], ["text:Flip!", 160, 40, 16]] },
    { text: "Pip has his ball again. Now everyone can play!", bg: "park",
      put: [["ball", 90, 14, 24], ["dog", 18, 50, 42], ["cat", 78, 54, 40], ["pig", 132, 52, 42]] }
  ]},
  beach: { title: "Kit and the sandcastle", hero: "cat", goal: "castle", pages: [
    { text: "Kit the cat is at the beach. The sun is hot.", bg: "beach",
      put: [["sun", 150, 4, 36], ["cat", 40, 54, 46]] },
    { text: "Kit puts on a big hat and builds a sandcastle.", bg: "beach",
      put: [["cat", 24, 56, 42], ["hat", 26, 38, 38], ["castle", 112, 56, 50]] },
    { text: "Oh no! A big wave is coming.", bg: "beach",
      put: [["wave", 118, 24, 78], ["castle", 72, 66, 36], ["cat", 10, 58, 40], ["hat", 12, 41, 36], ["text:!", 62, 44, 26]] },
    { text: "Splash! The castle is gone. Kit is sad.", bg: "beach",
      put: [["cat", 42, 56, 44], ["hat", 44, 38, 40], ["text:Splash!", 140, 70, 15]] },
    { text: "A little crab taps Kit. “Build it up here, by the rock.”", bg: "beach",
      put: [["rock", 132, 46, 60], ["cat", 16, 56, 42], ["hat", 18, 39, 38], ["crab", 84, 82, 28]] },
    { text: "Kit and the crab dig and pat. A new castle!", bg: "beach",
      put: [["rock", 140, 42, 58], ["castle", 86, 50, 52], ["cat", 8, 58, 40], ["hat", 10, 41, 36], ["crab", 60, 88, 24]] },
    { text: "The wave comes back. It cannot reach. Hooray!", bg: "beach",
      put: [["wave", 158, 52, 44], ["castle", 70, 46, 54], ["cat", 12, 58, 40], ["hat", 14, 41, 36], ["crab", 128, 86, 24], ["text:Hooray!", 100, 24, 15]] }
  ]},
  food: { title: "Dot’s big breakfast", hero: "pig", goal: "bread", pages: [
    { text: "Dot the pig wakes up. Her tummy says grrr.", bg: "kitchen",
      put: [["pig", 66, 30, 58], ["text:Grrr", 150, 50, 15]] },
    { text: "Dot wants a big breakfast. First, an egg in the pan.", bg: "kitchen",
      put: [["pig", 22, 30, 52], ["pan", 104, 44, 62], ["egg", 116, 56, 30]] },
    { text: "Next, bread and jam. But the jam jar will not open!", bg: "kitchen",
      put: [["pig", 14, 30, 52], ["bread", 88, 56, 32], ["jam", 134, 46, 42], ["text:?", 120, 30, 26]] },
    { text: "Dot pulls. Dot twists. Pop! The jam flies up.", bg: "kitchen",
      put: [["pig", 14, 32, 52], ["jam", 110, 50, 38], ["splat", 132, 6, 34], ["text:Pop!", 92, 30, 16]] },
    { text: "Splat! It lands on Mo the cat.", bg: "kitchen",
      put: [["cat", 74, 38, 54], ["splat", 86, 24, 30], ["text:Splat!", 158, 50, 15]] },
    { text: "Mo licks it. “Yum! More, please.”", bg: "kitchen",
      put: [["cat", 56, 36, 54], ["jam", 132, 50, 36], ["text:Yum!", 152, 34, 16]] },
    { text: "Now Dot and Mo share breakfast.", bg: "kitchen",
      put: [["pig", 10, 28, 48], ["cat", 144, 32, 46], ["bread", 66, 62, 26], ["egg", 94, 66, 24], ["apple", 120, 60, 24]] }
  ]}
};

/* Backgrounds, drawn on the 200 x 120 stage. */
AAC.BGS = {
  park:    '<rect width="200" height="120" fill="#cfe8fb"/><circle cx="24" cy="20" r="11" fill="#ffd45c"/><ellipse cx="150" cy="22" rx="20" ry="7" fill="#fff"/><ellipse cx="165" cy="18" rx="13" ry="6" fill="#fff"/><ellipse cx="170" cy="96" rx="90" ry="42" fill="#a9d88a"/><ellipse cx="60" cy="128" rx="150" ry="46" fill="#8fcb72"/>',
  farm:    '<rect width="200" height="120" fill="#cfe8fb"/><ellipse cx="50" cy="20" rx="20" ry="7" fill="#fff"/><rect y="78" width="200" height="42" fill="#c9dd9a"/><ellipse cx="88" cy="103" rx="34" ry="8" fill="#9c7650"/><g stroke="#b48a5a" stroke-width="2.5"><path d="M0 74h118M0 84h118M10 68v22M40 68v22M70 68v22M100 68v22"/></g>',
  pond:    '<rect width="200" height="120" fill="#cfe8fb"/><ellipse cx="160" cy="20" rx="20" ry="7" fill="#fff"/><rect y="66" width="200" height="54" fill="#9fd486"/><ellipse cx="124" cy="96" rx="72" ry="20" fill="#5fb0e3"/><ellipse cx="124" cy="94" rx="60" ry="14" fill="#7cc2ee"/><path d="M186 70v-18M192 72v-22M180 72v-12" stroke="#4f9a4a" stroke-width="3" stroke-linecap="round"/>',
  beach:   '<rect width="200" height="120" fill="#cfe8fb"/><ellipse cx="60" cy="18" rx="18" ry="6" fill="#fff"/><rect y="48" width="200" height="30" fill="#62b3e6"/><path d="M0 60q12-6 25 0t25 0 25 0 25 0 25 0 25 0 25 0 25 0" fill="none" stroke="#bfe3fa" stroke-width="2"/><rect y="74" width="200" height="46" fill="#f5e0a8"/><path d="M0 74q25 8 50 0t50 0 50 0 50 0v8H0z" fill="#f5e0a8"/>',
  kitchen: '<rect width="200" height="120" fill="#fdebc8"/><rect x="134" y="8" width="52" height="34" rx="4" fill="#cfe8fb" stroke="#fff" stroke-width="4"/><path d="M160 8v34M134 25h52" stroke="#fff" stroke-width="3"/><rect y="88" width="200" height="32" fill="#c98f5a"/><rect y="86" width="200" height="6" fill="#e0ab78"/>'
};

/* Pictures: simple original drawings on a 100 x 100 grid. To add one, add an entry. */
AAC.PICS = {
  sun:  '<g stroke="#e8a51c" stroke-width="5" stroke-linecap="round"><path d="M50 8v12M50 80v12M8 50h12M80 50h12M20 20l9 9M71 71l9 9M80 20l-9 9M29 71l-9 9"/></g><circle cx="50" cy="50" r="22" fill="#f7c331"/>',
  ball: '<circle cx="50" cy="50" r="36" fill="#f4f1ea" stroke="#3b3a36" stroke-width="2"/><path d="M50 14a36 36 0 0 1 31 18L50 50z" fill="#d9483b"/><path d="M81 68a36 36 0 0 1-31 18V50z" fill="#2f7fb8"/><path d="M19 68a36 36 0 0 1 0-36l31 18z" fill="#f2b632"/><circle cx="50" cy="50" r="5" fill="#f4f1ea" stroke="#3b3a36" stroke-width="1.5"/>',
  dog:  '<ellipse cx="22" cy="46" rx="11" ry="22" fill="#6b4630"/><ellipse cx="78" cy="46" rx="11" ry="22" fill="#6b4630"/><circle cx="50" cy="50" r="30" fill="#b9814f"/><ellipse cx="50" cy="62" rx="15" ry="12" fill="#ecd3b3"/><circle cx="39" cy="43" r="4" fill="#2a2320"/><circle cx="61" cy="43" r="4" fill="#2a2320"/><ellipse cx="50" cy="56" rx="5" ry="4" fill="#2a2320"/><path d="M45 66q5 9 10 0z" fill="#e2616c"/>',
  cat:  '<path d="M22 44L24 14l22 16zM78 44L76 14 54 30z" fill="#e08a2c"/><circle cx="50" cy="52" r="30" fill="#f0a244"/><ellipse cx="39" cy="47" rx="4" ry="6" fill="#2a2320"/><ellipse cx="61" cy="47" rx="4" ry="6" fill="#2a2320"/><path d="M46 58h8l-4 5z" fill="#d8576a"/><g stroke="#2a2320" stroke-width="1.6" stroke-linecap="round" fill="none"><path d="M50 63q-5 6-10 2M50 63q5 6 10 2M20 56h16M20 64l16-3M80 56H64M80 64l-16-3"/></g>',
  pig:  '<path d="M24 34L20 14l20 10zM76 34l4-20-20 10z" fill="#e59aa6"/><circle cx="50" cy="52" r="30" fill="#f3b7bf"/><ellipse cx="50" cy="60" rx="14" ry="10" fill="#e88f9d"/><circle cx="45" cy="60" r="3" fill="#8f3f4d"/><circle cx="55" cy="60" r="3" fill="#8f3f4d"/><circle cx="38" cy="43" r="4" fill="#2a2320"/><circle cx="62" cy="43" r="4" fill="#2a2320"/>',
  fish: '<path d="M70 50L92 30v40z" fill="#e8743b"/><ellipse cx="44" cy="50" rx="32" ry="20" fill="#f79a4b"/><path d="M40 31q10-12 20 2z" fill="#e8743b"/><circle cx="28" cy="45" r="5" fill="#fff"/><circle cx="27" cy="45" r="2.5" fill="#2a2320"/><path d="M50 40q8 10 0 20" stroke="#e8743b" stroke-width="2" fill="none"/>',
  hat:  '<ellipse cx="50" cy="66" rx="42" ry="12" fill="#d9b36a"/><path d="M26 64q0-40 24-40t24 40z" fill="#e7c98a"/><path d="M26 58q24 9 48 0v7q-24 9-48 0z" fill="#d9483b"/>',
  apple:'<path d="M50 30q-26-12-30 14t16 40q8 6 14 0q6 6 14 0q20-14 16-40T50 30z" fill="#d9483b"/><path d="M50 30q0-12 6-18" stroke="#5a3d25" stroke-width="4" fill="none" stroke-linecap="round"/><path d="M56 18q14-8 20 2q-12 8-20-2z" fill="#5c9e48"/>',
  egg:  '<path d="M14 52q-4-26 22-30t40 6q18 14 6 34T44 84Q18 80 14 52z" fill="#fdfbf3" stroke="#cfc8b6" stroke-width="2"/><circle cx="48" cy="52" r="15" fill="#f7c331"/>',
  jam:  '<rect x="26" y="26" width="48" height="60" rx="10" fill="#9a4f93"/><rect x="24" y="14" width="52" height="14" rx="4" fill="#d9483b"/><rect x="34" y="44" width="32" height="24" rx="3" fill="#fdfbf3"/><circle cx="50" cy="56" r="6" fill="#9a4f93"/>',
  cup:  '<path d="M24 24h46l-6 58H30z" fill="#fdfbf3" stroke="#8fb5cc" stroke-width="3"/><path d="M27 40h40l-4 40H31z" fill="#cfe6f3"/><path d="M69 36q20 0 18 16t-21 14" fill="none" stroke="#8fb5cc" stroke-width="5"/>',
  map:  '<path d="M10 24l26-8 28 8 26-8v60l-26 8-28-8-26 8z" fill="#efe2bd" stroke="#b79f63" stroke-width="2"/><path d="M36 16v60M64 24v60" stroke="#b79f63" stroke-width="2"/><path d="M20 66q16-22 30-8t26-20" fill="none" stroke="#d9483b" stroke-width="3" stroke-dasharray="5 5"/><path d="M72 32l8 8M80 32l-8 8" stroke="#d9483b" stroke-width="4" stroke-linecap="round"/>',
  tent: '<path d="M50 14L8 84h84z" fill="#3f9a78"/><path d="M50 14L92 84H62z" fill="#2f7a5e"/><path d="M50 40L34 84h32z" fill="#2a2320"/><path d="M50 8v10" stroke="#5a3d25" stroke-width="3"/>',
  tree: '<rect x="43" y="56" width="14" height="40" rx="3" fill="#8a5a36"/><circle cx="50" cy="36" r="26" fill="#5fae52"/><circle cx="30" cy="48" r="17" fill="#6cbb5d"/><circle cx="70" cy="48" r="17" fill="#6cbb5d"/>',
  barn: '<path d="M14 46L50 16l36 30v46H14z" fill="#c9463a"/><path d="M8 48L50 12l42 36" fill="none" stroke="#f4f1ea" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"/><rect x="38" y="58" width="24" height="34" fill="#7d2b24"/><path d="M38 58l24 34M62 58L38 92" stroke="#f4f1ea" stroke-width="2.5"/><circle cx="50" cy="38" r="7" fill="#f4f1ea"/>',
  crab: '<g stroke="#b5382c" stroke-width="4" stroke-linecap="round"><path d="M26 64l-12 10M30 72l-10 12M74 64l12 10M70 72l10 12M38 40V28M62 40V28"/></g><ellipse cx="50" cy="58" rx="28" ry="20" fill="#e2574a"/><circle cx="16" cy="40" r="10" fill="#e2574a"/><circle cx="84" cy="40" r="10" fill="#e2574a"/><path d="M26 54l-8-8M74 54l8-8" stroke="#e2574a" stroke-width="6" stroke-linecap="round"/><circle cx="38" cy="26" r="5" fill="#fff"/><circle cx="62" cy="26" r="5" fill="#fff"/><circle cx="38" cy="26" r="2.4" fill="#2a2320"/><circle cx="62" cy="26" r="2.4" fill="#2a2320"/><path d="M42 64q8 6 16 0" fill="none" stroke="#7d2b24" stroke-width="2.5" stroke-linecap="round"/>',
  castle: '<path d="M10 92V44h6v-8h6v8h6v-8h6v8h4v22h24V44h4v-8h6v8h6v-8h6v8h6v48z" fill="#e6c577"/><path d="M38 66V30h5v-8h5v8h4v-8h5v8h5v36z" fill="#efd28b"/><path d="M42 92V78a8 8 0 0 1 16 0v14z" fill="#b8924a"/><path d="M50 22V6" stroke="#5a3d25" stroke-width="2.5"/><path d="M50 6l16 5-16 5z" fill="#d9483b"/>',
  wave: '<path d="M4 96q0-70 48-78q30-4 40 18q4 14-10 18q-12 2-12-8q-16 4-14 22t30 28z" fill="#3f97d6"/><path d="M52 18q30-4 40 18q4 14-10 18q-12 2-12-8" fill="none" stroke="#e8f5ff" stroke-width="6" stroke-linecap="round"/>',
  rock: '<path d="M8 90q-4-30 16-46t40-10q24 8 30 34l-2 22z" fill="#9aa3ad"/><path d="M30 52q14-12 30-8" fill="none" stroke="#c3cad2" stroke-width="5" stroke-linecap="round"/>',
  bread: '<path d="M18 46q-10-4-6-16t20-14h36q16 2 20 14t-6 16v36q0 6-6 6H24q-6 0-6-6z" fill="#c98f4f"/><path d="M26 44q-8-4-4-12t14-8h28q10 0 14 8t-4 12v32H26z" fill="#f3dfb5"/>',
  pan:  '<rect x="64" y="46" width="34" height="9" rx="4" fill="#3b3a36"/><circle cx="40" cy="50" r="34" fill="#3b3a36"/><circle cx="40" cy="50" r="27" fill="#5b5a55"/>',
  splat:'<path d="M50 12q10 12 22 6t8 12q14 2 8 14t4 20q-12 4-14 16t-18 4q-10 12-20 2t-20-8q4-12-6-20t6-18q-2-14 10-14t20-14z" fill="#9a4f93"/><circle cx="42" cy="40" r="5" fill="#b872b1"/>'
};

/* Builds the picture for a story page. */
AAC.scene = function (page) {
  let s = AAC.BGS[page.bg] || "";
  (page.put || []).forEach(function (p) {
    if (p[0].indexOf("text:") === 0) {
      s += '<text x="' + p[1] + '" y="' + p[2] + '" font-size="' + p[3] + '" font-family="Fredoka, sans-serif" font-weight="600" fill="#1c2541" text-anchor="middle" stroke="#fff" stroke-width="' + (p[3] / 5) + '" paint-order="stroke">' + p[0].slice(5) + "</text>";
    } else {
      s += '<g transform="translate(' + p[1] + " " + p[2] + ") scale(" + (p[3] / 100) + ')">' + (AAC.PICS[p[0]] || "") + "</g>";
    }
  });
  return '<svg viewBox="0 0 200 120" preserveAspectRatio="xMidYMid slice" aria-hidden="true">' + s + "</svg>";
};
