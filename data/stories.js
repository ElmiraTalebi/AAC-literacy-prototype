/* STORIES AND PICTURES - edit the story text here, or add a topic.
   Each page: text (read aloud), pic (a name from AAC.PICS below), bg (page colour).
   Pictures are simple original drawings on a 100 x 100 grid. To add one, add an entry to AAC.PICS. */
window.AAC = window.AAC || {};

AAC.STORIES = {
  animals: { title: "Animal friends", icon: "dog", pages: [
    { text: "This is a dog.",            pic: "dog",  bg: "#dcefd9" },
    { text: "The cat sits in the sun.",  pic: "cat",  bg: "#fbe9c4" },
    { text: "The pig likes mud.",        pic: "pig",  bg: "#f6dcd6" },
    { text: "The fish can swim.",        pic: "fish", bg: "#d5e9f3" }
  ]},
  beach: { title: "A day at the beach", icon: "sun", pages: [
    { text: "The sun is hot.",           pic: "sun",  bg: "#fbe9c4" },
    { text: "We play with a ball.",      pic: "ball", bg: "#d5e9f3" },
    { text: "I have a big hat.",         pic: "hat",  bg: "#f3e3cf" },
    { text: "A fish swims by.",          pic: "fish", bg: "#cfe8ea" }
  ]},
  food: { title: "Time to eat", icon: "apple", pages: [
    { text: "I see a red apple.",        pic: "apple", bg: "#dcefd9" },
    { text: "Dad cooks an egg.",         pic: "egg",   bg: "#fbe9c4" },
    { text: "Jam goes on bread.",        pic: "jam",   bg: "#ead9ee" },
    { text: "Milk is in the cup.",       pic: "cup",   bg: "#d5e9f3" }
  ]}
};

AAC.PICS = {
  sun:  '<g stroke="#e8a51c" stroke-width="5" stroke-linecap="round"><path d="M50 8v12M50 80v12M8 50h12M80 50h12M20 20l9 9M71 71l9 9M80 20l-9 9M29 71l-9 9"/></g><circle cx="50" cy="50" r="22" fill="#f7c331"/>',
  ball: '<circle cx="50" cy="50" r="36" fill="#f4f1ea" stroke="#3b3a36" stroke-width="2"/><path d="M50 14a36 36 0 0 1 31 18L50 50z" fill="#d9483b"/><path d="M81 68a36 36 0 0 1-31 18V50z" fill="#2f7fb8"/><path d="M19 68a36 36 0 0 1 0-36l31 18z" fill="#f2b632"/><circle cx="50" cy="50" r="5" fill="#f4f1ea" stroke="#3b3a36" stroke-width="1.5"/>',
  dog:  '<ellipse cx="22" cy="46" rx="11" ry="22" fill="#6b4630"/><ellipse cx="78" cy="46" rx="11" ry="22" fill="#6b4630"/><circle cx="50" cy="50" r="30" fill="#b9814f"/><ellipse cx="50" cy="62" rx="15" ry="12" fill="#ecd3b3"/><circle cx="39" cy="43" r="4" fill="#2a2320"/><circle cx="61" cy="43" r="4" fill="#2a2320"/><ellipse cx="50" cy="56" rx="5" ry="4" fill="#2a2320"/><path d="M45 66q5 9 10 0z" fill="#e2616c"/>',
  cat:  '<path d="M22 44L24 14l22 16zM78 44L76 14 54 30z" fill="#e08a2c"/><circle cx="50" cy="52" r="30" fill="#f0a244"/><ellipse cx="39" cy="47" rx="4" ry="6" fill="#2a2320"/><ellipse cx="61" cy="47" rx="4" ry="6" fill="#2a2320"/><path d="M46 58h8l-4 5z" fill="#d8576a"/><g stroke="#2a2320" stroke-width="1.6" stroke-linecap="round" fill="none"><path d="M50 63q-5 6-10 2M50 63q5 6 10 2M20 56h16M20 64l16-3M80 56H64M80 64l-16-3"/></g>',
  pig:  '<path d="M24 34L20 14l20 10zM76 34l4-20-20 10z" fill="#e59aa6"/><circle cx="50" cy="52" r="30" fill="#f3b7bf"/><ellipse cx="50" cy="60" rx="14" ry="10" fill="#e88f9d"/><circle cx="45" cy="60" r="3" fill="#8f3f4d"/><circle cx="55" cy="60" r="3" fill="#8f3f4d"/><circle cx="38" cy="43" r="4" fill="#2a2320"/><circle cx="62" cy="43" r="4" fill="#2a2320"/>',
  fish: '<path d="M70 50L92 30v40z" fill="#2f7fb8"/><ellipse cx="44" cy="50" rx="32" ry="20" fill="#48a3d6"/><path d="M40 31q10-12 20 2z" fill="#2f7fb8"/><circle cx="28" cy="45" r="5" fill="#fff"/><circle cx="27" cy="45" r="2.5" fill="#2a2320"/><path d="M50 40q8 10 0 20" stroke="#2f7fb8" stroke-width="2" fill="none"/>',
  hat:  '<ellipse cx="50" cy="66" rx="42" ry="12" fill="#d9b36a"/><path d="M26 64q0-40 24-40t24 40z" fill="#e7c98a"/><path d="M26 58q24 9 48 0v7q-24 9-48 0z" fill="#d9483b"/>',
  apple:'<path d="M50 30q-26-12-30 14t16 40q8 6 14 0q6 6 14 0q20-14 16-40T50 30z" fill="#d9483b"/><path d="M50 30q0-12 6-18" stroke="#5a3d25" stroke-width="4" fill="none" stroke-linecap="round"/><path d="M56 18q14-8 20 2q-12 8-20-2z" fill="#5c9e48"/>',
  egg:  '<path d="M14 52q-4-26 22-30t40 6q18 14 6 34T44 84Q18 80 14 52z" fill="#fdfbf3" stroke="#cfc8b6" stroke-width="2"/><circle cx="48" cy="52" r="15" fill="#f7c331"/>',
  jam:  '<rect x="26" y="26" width="48" height="60" rx="10" fill="#9a4f93"/><rect x="24" y="14" width="52" height="14" rx="4" fill="#d9483b"/><rect x="34" y="44" width="32" height="24" rx="3" fill="#fdfbf3"/><circle cx="50" cy="56" r="6" fill="#9a4f93"/>',
  cup:  '<path d="M24 24h46l-6 58H30z" fill="#fdfbf3" stroke="#8fb5cc" stroke-width="3"/><path d="M27 40h40l-4 40H31z" fill="#cfe6f3"/><path d="M69 36q20 0 18 16t-21 14" fill="none" stroke="#8fb5cc" stroke-width="5"/>',
  map:  '<path d="M10 24l26-8 28 8 26-8v60l-26 8-28-8-26 8z" fill="#efe2bd" stroke="#b79f63" stroke-width="2"/><path d="M36 16v60M64 24v60" stroke="#b79f63" stroke-width="2"/><path d="M20 66q16-22 30-8t26-20" fill="none" stroke="#d9483b" stroke-width="3" stroke-dasharray="5 5"/><path d="M72 32l8 8M80 32l-8 8" stroke="#d9483b" stroke-width="4" stroke-linecap="round"/>',
  tent: '<path d="M50 14L8 84h84z" fill="#3f9a78"/><path d="M50 14L92 84H62z" fill="#2f7a5e"/><path d="M50 40L34 84h32z" fill="#2a2320"/><path d="M50 8v10" stroke="#5a3d25" stroke-width="3"/>'
};
