/* PICTURES AND BACKGROUNDS for the story books. The books themselves are in data/books.js. */
window.AAC = window.AAC || {};

/* Backgrounds, drawn on the 200 x 120 stage. */
AAC.BGS = {
  park:    '<rect width="200" height="120" fill="#cfe8fb"/><ellipse cx="150" cy="22" rx="20" ry="7" fill="#fff"/><ellipse cx="165" cy="18" rx="13" ry="6" fill="#fff"/><ellipse cx="170" cy="96" rx="90" ry="42" fill="#a9d88a"/><ellipse cx="60" cy="128" rx="150" ry="46" fill="#8fcb72"/>',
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
  box:  '<path d="M14 40l36-14 36 14v38L50 92 14 78z" fill="#d9a866"/><path d="M14 40l36 14 36-14" fill="none" stroke="#a9773a" stroke-width="3"/><path d="M50 54v38" stroke="#a9773a" stroke-width="3"/><path d="M32 33l36 14" stroke="#f3dfb5" stroke-width="6"/>',
  kite: '<path d="M50 6l30 34-30 44-30-44z" fill="#d9483b"/><path d="M50 6v78M20 40h60" stroke="#fdfbf3" stroke-width="3"/><path d="M50 84q-10 6 0 10" fill="none" stroke="#2f7fb8" stroke-width="3" stroke-linecap="round"/><path d="M44 90l12 4M46 96l10-6" stroke="#f2b632" stroke-width="3" stroke-linecap="round"/>',
  star: '<path d="M50 8l12 27 30 3-22 20 7 30-27-16-27 16 7-30L8 38l30-3z" fill="#f7c331" stroke="#e8a51c" stroke-width="3" stroke-linejoin="round"/>',
  basket: '<path d="M14 44h72l-9 44q-1 6-8 6H31q-7 0-8-6z" fill="#c98f4f"/><path d="M20 58h60M23 72h54" stroke="#a9773a" stroke-width="4"/><path d="M36 46v46M50 46v48M64 46v46" stroke="#a9773a" stroke-width="3"/><rect x="8" y="38" width="84" height="12" rx="6" fill="#b27a3c"/>',
  moon: '<path d="M62 10a40 40 0 1 0 28 62A32 32 0 0 1 62 10z" fill="#f7c331" stroke="#e8a51c" stroke-width="3" stroke-linejoin="round"/>',
  heart: '<path d="M50 86C10 58 8 30 26 20q14-6 24 10q10-16 24-10c18 10 16 38-24 66z" fill="#e2574a"/>',
  jet: '<path d="M8 54l60-12q20-2 24 6q-2 8-24 8l-22 2-18 26h-10l8-24-14 2-8 10h-6l4-16z" fill="#2f7fb8"/><path d="M40 44L30 20h10l22 22z" fill="#2b6a9a"/><circle cx="76" cy="48" r="4" fill="#cfe8fb"/>',
  bell: '<path d="M50 12q-24 4-26 38l-8 22h68l-8-22q-2-34-26-38z" fill="#f7c331" stroke="#e8a51c" stroke-width="3" stroke-linejoin="round"/><circle cx="50" cy="80" r="8" fill="#e8a51c"/><circle cx="50" cy="10" r="5" fill="#e8a51c"/>',
  drum: '<ellipse cx="50" cy="72" rx="34" ry="12" fill="#b5382c"/><rect x="16" y="38" width="68" height="34" fill="#d9483b"/><ellipse cx="50" cy="38" rx="34" ry="12" fill="#fdfbf3" stroke="#cfc8b6" stroke-width="2"/><path d="M16 44l17 24 17-18 17 18 17-24" fill="none" stroke="#f7c331" stroke-width="3"/><path d="M30 8l16 26M70 8L54 34" stroke="#8a5a36" stroke-width="5" stroke-linecap="round"/>',
  car: '<path d="M8 62q0-12 12-14l10-18q4-6 12-6h22q8 0 12 6l8 16q10 2 10 14v10H8z" fill="#2f9e6e"/><path d="M36 30h12v16H28zM54 30h10l8 16H54z" fill="#cfe8fb"/><circle cx="28" cy="74" r="10" fill="#3b3a36"/><circle cx="28" cy="74" r="4" fill="#cfc8b6"/><circle cx="72" cy="74" r="10" fill="#3b3a36"/><circle cx="72" cy="74" r="4" fill="#cfc8b6"/>',
  cap: '<path d="M14 62q0-40 36-40t36 40z" fill="#2f7fb8"/><path d="M50 22v40" stroke="#2b6a9a" stroke-width="3"/><path d="M10 62h64q22 2 22 12H10z" fill="#2b6a9a"/><circle cx="50" cy="22" r="5" fill="#ffc233"/>',
  can: '<rect x="24" y="18" width="52" height="68" rx="6" fill="#b8c2d6"/><rect x="24" y="34" width="52" height="34" fill="#d9483b"/><ellipse cx="50" cy="18" rx="26" ry="7" fill="#d8dfec" stroke="#8f9cb8" stroke-width="2"/><circle cx="50" cy="51" r="9" fill="#fdfbf3"/>',
  wall: '<rect x="8" y="26" width="84" height="56" fill="#c9643a"/><g stroke="#f3dfb5" stroke-width="3"><path d="M8 40h84M8 54h84M8 68h84M36 26v14M64 26v14M22 40v14M50 40v14M78 40v14M36 54v14M64 54v14M22 68v14M50 68v14M78 68v14"/></g>',
  spoon: '<ellipse cx="50" cy="28" rx="18" ry="24" fill="#b8c2d6" stroke="#8f9cb8" stroke-width="3"/><rect x="45" y="48" width="10" height="44" rx="5" fill="#b8c2d6" stroke="#8f9cb8" stroke-width="3"/>',
  wagon: '<path d="M6 40h76l-8 30H14z" fill="#d9483b"/><path d="M6 40h76" stroke="#a8322a" stroke-width="6" stroke-linecap="round"/><path d="M82 44l14-14" stroke="#5a3d25" stroke-width="5" stroke-linecap="round"/><circle cx="26" cy="78" r="12" fill="#3b3a36"/><circle cx="26" cy="78" r="5" fill="#cfc8b6"/><circle cx="64" cy="78" r="12" fill="#3b3a36"/><circle cx="64" cy="78" r="5" fill="#cfc8b6"/>',
  splat:'<path d="M50 12q10 12 22 6t8 12q14 2 8 14t4 20q-12 4-14 16t-18 4q-10 12-20 2t-20-8q4-12-6-20t6-18q-2-14 10-14t20-14z" fill="#9a4f93"/><circle cx="42" cy="40" r="5" fill="#b872b1"/>'
};

/* How big each picture is drawn in a scene, and which ones float in the sky. Anything not listed is "small". */
AAC.PICSIZE = { dog: 50, cat: 50, pig: 50, tent: 62, barn: 70, castle: 60, tree: 76, rock: 58, wave: 74, fish: 34, crab: 34, hat: 36, box: 40, sun: 34, kite: 40 };
AAC.SKY = { sun: 1, kite: 1 };

/* Bodies for the story characters, drawn under the head (the head fills 0..100; the body hangs below it). The tail wags. */
AAC.BODY = {
  dog: '<path class="wag" d="M72 112q22-4 20-26" fill="none" stroke="#6b4630" stroke-width="9" stroke-linecap="round"/><ellipse cx="50" cy="106" rx="27" ry="24" fill="#b9814f"/><ellipse cx="50" cy="110" rx="14" ry="15" fill="#ecd3b3"/><ellipse cx="36" cy="130" rx="11" ry="7" fill="#6b4630"/><ellipse cx="64" cy="130" rx="11" ry="7" fill="#6b4630"/>',
  cat: '<path class="wag" d="M72 116q26 0 20-30" fill="none" stroke="#e08a2c" stroke-width="8" stroke-linecap="round"/><ellipse cx="50" cy="106" rx="24" ry="24" fill="#f0a244"/><ellipse cx="50" cy="111" rx="12" ry="14" fill="#fbd9a8"/><ellipse cx="38" cy="130" rx="10" ry="6" fill="#e08a2c"/><ellipse cx="62" cy="130" rx="10" ry="6" fill="#e08a2c"/>',
  pig: '<path class="wag" d="M76 104q10-6 8 4t8 2" fill="none" stroke="#e88f9d" stroke-width="5" stroke-linecap="round"/><ellipse cx="50" cy="106" rx="29" ry="24" fill="#f3b7bf"/><ellipse cx="36" cy="130" rx="10" ry="6" fill="#e88f9d"/><ellipse cx="64" cy="130" rx="10" ry="6" fill="#e88f9d"/>'
};

/* Builds the picture. page.pics is a list of picture names. With a stage (a place for every picture), each picture
   keeps its place through the story, and a picture that was not there a moment ago (not in "before") hops in.
   Without a stage, the pictures stand in a row. Each picture can be touched.
   Every picture is wrapped twice: the outer group (.tp) hops in and reacts to touch; the inner one (.idle) moves gently all the time. */
AAC.scene = function (page, stage, before, apples) {
  const bg = page.bg || "farm";
  const ext = { park: ["#cfe8fb", "#8fcb72", 84], farm: ["#cfe8fb", "#c9dd9a", 78], pond: ["#cfe8fb", "#9fd486", 66], beach: ["#cfe8fb", "#f5e0a8", 74], kitchen: ["#fdebc8", "#c98f5a", 88] }[bg];
  let s = (ext ? '<rect x="-300" width="800" height="120" fill="' + ext[0] + '"/><rect x="-300" y="' + ext[2] + '" width="800" height="' + (120 - ext[2]) + '" fill="' + ext[1] + '"/>' : "") + (AAC.BGS[bg] || "");   // sky and ground carry on past the edges
  if (stage) s += '<g class="cloud c1"><ellipse cx="20" cy="30" rx="17" ry="6" fill="#fff"/><ellipse cx="32" cy="26" rx="11" ry="6" fill="#fff"/></g><g class="cloud c2"><ellipse cx="120" cy="40" rx="13" ry="5" fill="#fff" opacity=".85"/></g>'
    + '<g class="flowers"><circle cx="-40" cy="100" r="3" fill="#ff7a59"/><circle cx="-22" cy="110" r="3" fill="#ffc233"/><circle cx="-70" cy="112" r="3" fill="#c2579b"/><circle cx="226" cy="102" r="3" fill="#ffc233"/><circle cx="246" cy="112" r="3" fill="#ff7a59"/><circle cx="270" cy="100" r="3" fill="#c2579b"/></g>';
  let names = String(page.pics || "").split(/\s+/).filter(Boolean);
  if (stage) names = Object.keys(stage).filter(function (n) { return names.indexOf(n) >= 0; });   // drawn back to front, in the order of the stage list
  const ground = names.filter(function (n) { return !AAC.SKY[n]; });
  let g = 0, sky = 0;
  names.forEach(function (n, k) {
    let size = AAC.PICSIZE[n] || 28, x, y;
    if (stage) { x = stage[n][0]; y = stage[n][1]; size = stage[n][2]; }
    else if (AAC.SKY[n]) { x = 150 - sky * 60; y = 6; sky++; }
    else { x = (g + 0.5) * 200 / ground.length - size / 2; y = 106 - size; g++; }
    const fresh = before && before.indexOf(n) < 0;
    s += '<g transform="translate(' + x.toFixed(1) + " " + y + ") scale(" + (size / 100) + ')"><g class="tp' + (fresh ? " enter" : "") + '" data-pic="' + n + '"><g class="idle i' + (k % 3) + '">'
      + (stage && AAC.BODY[n] ? AAC.BODY[n] : "") + (AAC.PICS[n] || "") + "</g></g></g>";
  });
  /* The reward is part of the story: Pip's basket stands in the scene and gets one more apple for every answer. */
  if (stage && stage.basket && apples != null) {
    const b = stage.basket, spots = [[30, 34], [52, 30], [72, 35], [40, 18], [62, 16], [24, 20], [78, 20], [51, 4], [34, 2], [68, 1], [20, 6], [82, 6]];
    let a = "";
    for (let k = 0; k < Math.min(apples, spots.length); k++)
      a += '<g class="bapple' + (k === apples - 1 ? " newest" : "") + '" transform="translate(' + (spots[k][0] - 13) + " " + (spots[k][1] - 10) + ') scale(.26)">' + AAC.PICS.apple + "</g>";
    s += '<g transform="translate(' + b[0] + " " + b[1] + ") scale(" + (b[2] / 100) + ')"><g class="tp" data-pic="basket">' + a + AAC.PICS.basket + "</g></g>";
  }
  return '<svg viewBox="0 0 200 120" preserveAspectRatio="xMidYMid slice" aria-hidden="true">' + s + "</svg>";
};

/* THE JOURNEY PICTURE for a story with a goal (see data/books.js).
   The picture stays calm: Pip with his wagon on the left, and ONE thing ahead of him on the road, the thing the sentence is about.
   When a question is answered the road rolls by, Pip reaches the thing, and it goes into the wagon. The party appears at the end.
   pos   how many things Pip has reached (0 = at the start, gifts.length = at the party)
   walk  true when Pip has just reached a thing: the road rolls by and the thing pops into the wagon
   opts  level: how much the beginning of the story has shown (0 Pip, 1 Pig, 2 the party, 3 the wagon, 4 on the road)
         thing: show the next thing ahead (false in the beginning and in practice)   balloons: balloons tied to the wagon
         hide: a picture that has left its place for a moment, because it came down next to the question */
AAC.journey = function (book, pos, walk, opts) {
  opts = opts || {};
  const J = book.journey, n = J.gifts.length, P = AAC.PICS, B = AAC.BODY;
  pos = Math.max(0, Math.min(n, pos));
  const level = opts.level == null ? 4 : opts.level, isNew = l => (opts.newLevel === l ? " arrive" : "");
  const arrived = level >= 4 && pos >= n, G = 96;                 // G = where feet and wheels touch the road
  const put = (name, x, y, size, cls, body) => '<g transform="translate(' + x.toFixed(1) + " " + y.toFixed(1) + ") scale(" + (size / 100) + ')"><g class="tp ' + (cls || "") + (name === opts.hide ? " away" : "") + '" data-pic="' + name + '"><g class="idle">' + (body && B[name] ? B[name] : "") + P[name] + "</g></g></g>";
  /* the day goes by as Pip walks: the sky warms from morning blue to late-afternoon gold, and the sun crosses it */
  const t = level >= 4 ? pos / n : 0, mix = (a, b) => "rgb(" + a.map((v, k) => Math.round(v + (b[k] - v) * t)).join(",") + ")";
  const sunX = 60 + t * 80, sunY = 30 - Math.sin(t * Math.PI) * 8 + t * 6;
  let s = '<rect x="-300" width="800" height="140" fill="' + mix([207, 232, 251], [255, 226, 190]) + '"/>'
    + '<rect x="-300" y="74" width="800" height="66" fill="' + mix([201, 221, 154], [190, 208, 132]) + '"/>'
    + '<ellipse cx="50" cy="76" rx="90" ry="10" fill="#b9d489"/><ellipse cx="190" cy="76" rx="70" ry="8" fill="#b9d489"/>'
    + '<g class="cloud c1"><ellipse cx="30" cy="34" rx="17" ry="6" fill="#fff"/><ellipse cx="42" cy="30" rx="11" ry="6" fill="#fff"/></g>'
    + put("sun", sunX, sunY, 20);
  /* the road, and what passes by: it all slides along when Pip walks */
  const shift = (pos * 46) % 120;
  let world = '<rect x="-300" y="' + (G - 3) + '" width="800" height="13" fill="#ead9a4"/>';
  for (let k = -3; k < 9; k++) world += '<rect x="' + (k * 40 - (pos * 46) % 40) + '" y="' + (G + 2.6) + '" width="16" height="1.8" rx=".9" fill="#fff" opacity=".8"/>';
  /* the place Pip has come to. It rolls in with the road, so every thing is met somewhere new */
  const place = (AAC.PLACES || [])[pos] || "meadow", H = 76;         // H = the horizon, where far things stand
  const far = (name, x, size) => put(name, x, H - size * 0.92, size);
  if (place === "meadow") world += far("tree", 96, 30) + far("tree", 176, 26);
  if (place === "pond") world += '<ellipse cx="112" cy="' + (H + 5) + '" rx="30" ry="6" fill="#7cc2ee"/><ellipse cx="112" cy="' + (H + 4.4) + '" rx="24" ry="4" fill="#a9daf7"/>' + put("fish", 104, H - 8, 13) + far("tree", 180, 24);
  if (place === "woods") world += far("tree", 78, 34) + far("tree", 100, 26) + far("tree", 168, 36) + far("tree", 190, 28);
  if (place === "hill") world += '<ellipse cx="128" cy="' + (H + 2) + '" rx="46" ry="22" fill="#a9cf78"/>' + put("castle", 112, H - 44, 30);
  if (place === "camp") world += far("tent", 92, 34) + far("tree", 184, 26);
  if (place === "rocks") world += far("rock", 88, 30) + far("rock", 174, 22) + put("crab", 112, H - 6, 11);
  if (place === "orchard") world += [84, 112, 176].map((x, k) => far("tree", x, 30) + put("apple", x + 6 + k, H - 22, 6) + put("apple", x + 15, H - 17, 6)).join("");
  if (place === "fence") world += '<g stroke="#b48a5a" stroke-width="2"><path d="M70 ' + (H + 2) + "h130M70 " + (H + 8) + 'h130"/>' + [76, 100, 124, 148, 172, 196].map(x => '<path d="M' + x + " " + (H - 2) + "v14" + '"/>').join("") + "</g>" + far("tree", 84, 24);
  [70, 190].forEach((x0, k) => { const x = ((x0 - shift) % 360 + 360) % 360 - 60; world += '<circle cx="' + x + '" cy="' + (G + 14) + '" r="2.6" fill="' + ["#ff7a59", "#c2579b"][k] + '"/><circle cx="' + (x + 9) + '" cy="' + (G + 17) + '" r="2.2" fill="#ffc233"/>'; });
  if (level >= 4) s += '<g class="' + (walk ? "roll" : "") + isNew(4) + '">' + world + "</g>";
  /* Pig and the party: shown at the beginning of the story, and again when Pip arrives */
  if ((level >= 1 && level < 4) || arrived) {
    const party = level >= 2 || arrived;
    if (party) s += '<g class="' + (arrived && walk ? "arrive" : isNew(2)) + '">' + put("barn", 126, 22, 70)
      + '<path d="M124 44q36 12 74 0" fill="none" stroke="#5a3d25" stroke-width=".8"/>' + [0, 1, 2, 3, 4, 5, 6].map(k => '<path d="M' + (129 + k * 9.6) + " " + (46.5 + Math.sin((k + 0.5) / 7 * Math.PI) * 4.4) + 'l6 0l-3 7z" fill="' + ["#ffc233", "#ff7a59", "#5b4bdb", "#2f9e6e", "#2b8fc4", "#c2579b", "#ffc233"][k] + '"/>').join("")
      + '<g class="balloon2"><path d="M190 62v26" stroke="#5a3d25" stroke-width=".7"/><ellipse cx="190" cy="54" rx="6" ry="8" fill="#ff7a59"/></g><g class="balloon2 b2"><path d="M198 66v22" stroke="#5a3d25" stroke-width=".7"/><ellipse cx="198" cy="59" rx="5.5" ry="7.5" fill="#5b4bdb"/></g></g>';
    s += '<g class="' + (arrived && walk ? "arrive" : isNew(1)) + '">' + put("pig", 108, G - 45, 33, arrived ? "boing" : "", true) + "</g>";
  }
  /* the one thing ahead on the road: what this sentence, its question and its reward are about */
  const next = J.gifts[pos];
  if (level >= 4 && !arrived && next && opts.thing !== false) {
    s += '<g class="thing' + (opts.newThing ? " arrive" : "") + '"><ellipse class="spotbase" cx="150" cy="' + (G + 2) + '" rx="22" ry="5"/>'
      + (next === "cat" ? put("cat", 136, G - 40, 29, "", true) : put(next, 134, G - 33, 32, "waiting")) + "</g>";
  }
  /* Pip and his wagon. The cat rides in it, the presents peek out, and balloons are tied to it */
  const got = J.gifts.slice(0, pos), newest = walk ? J.gifts[pos - 1] : null, fresh = g => (g === newest ? "newgift" : "");
  let w = "";
  if (level >= 3) {
    w += '<g class="' + isNew(3) + '">';
    for (let k = 0; k < Math.min(opts.balloons || 0, 8); k++) { const x = 9 + k * 4.6, y = 40 - (k % 3) * 5, col = ["#ffc233", "#2f9e6e", "#2b8fc4", "#c2579b", "#ff7a59"][k % 5];
      w += '<g class="balloon2 ' + (k % 2 ? "b2" : "") + (opts.newBalloon && k === opts.balloons - 1 ? " newballoon" : "") + '"><path d="M' + x + " " + (y + 6) + "L" + (16 + k * 2) + " " + (G - 16) + '" stroke="#5a3d25" stroke-width=".6"/><ellipse cx="' + x + '" cy="' + y + '" rx="4.4" ry="6" fill="' + col + '"/></g>'; }
    if (got.indexOf("cat") >= 0) w += put("cat", 8, G - 36, 21, fresh("cat"));
    got.filter(g => g && g !== "cat" && g !== "hat").forEach((g, k) => { w += put(g, 19 + k * 3.4, G - 27 - (k % 2) * 3, 12, fresh(g)); });
    w += put("wagon", 6, G - 27, 31) + "</g>";
  }
  w += put("dog", 44, G - 46, 34, walk ? "hopping" : "", true);
  if (got.indexOf("hat") >= 0) w += put("hat", 49, G - 59, 24, fresh("hat"));
  if (walk && newest && !arrived) w += '<g class="collect">' + put(newest, 134, G - 33, 32) + "</g>";      // the thing comes to Pip as the road rolls by
  s += w;
  return '<svg viewBox="0 20 200 92" preserveAspectRatio="xMidYMax meet" aria-hidden="true">' + s + "</svg>";
};
