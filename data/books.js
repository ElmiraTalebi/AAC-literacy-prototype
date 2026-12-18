/* THE STORY BOOKS - edit the stories here, or add one.
   One book checks one skill ("naming" = letter names, "sound" = letter sounds) for about 9 letters.
   The letters follow the UFLI Foundations order, in three sets: a m s t p f i n o / d c u g b e k h r / l w j y x q v z.

   Each page:
     t      the sentence on the page (short: about 3 to 6 words)
     bg     the background (from AAC.BGS)
     pics   the pictures in the scene, left to right (from AAC.PICS)
     teach  "letter:word"  a teaching page: the question is asked and the answer is shown. Not scored.
     show   "letter:word"  the teacher points to this letter in this word and names it (or says its sound)
     ask    "letter"       the question for this letter pops up on this page. Scored.

   Rules these books follow (tools/check_books.js checks them):
     - the first 3 pages are teaching pages, with letters that this book does not check
     - every letter is shown on two different pages before it is asked
     - a letter is never asked on a page that shows it
     - for sound books, the word has the taught sound (short vowels, hard c and g, x = /ks/, q = /kw/)
   The stories are first drafts and need review by the literacy team. */
window.AAC = window.AAC || {};

AAC.BOOKS = [
  { id: "n1", skill: "naming", title: "Pip and the lost ball", hero: "dog", letters: "amstpfino", pages: [
    { t: "Pip is a dog.",                 bg: "park", pics: "dog",            teach: "d:dog" },
    { t: "Pip has a ball.",               bg: "park", pics: "dog ball",       teach: "b:ball" },
    { t: "Pip has a hat.",                bg: "park", pics: "dog hat",        teach: "h:hat" },
    { t: "The ball rolls away.",          bg: "park", pics: "dog tree ball",  show: "a:away" },
    { t: "Mo the cat has a map.",         bg: "park", pics: "cat map",        show: "m:map" },
    { t: "Pip asks Mo.",                  bg: "park", pics: "dog cat",        show: "a:asks" },
    { t: "They look at the map.",         bg: "park", pics: "dog map cat",    show: "m:map" },
    { t: "The sun is hot.",               bg: "park", pics: "sun dog cat",    show: "s:sun",   ask: "a" },
    { t: "They see a tent.",              bg: "park", pics: "dog cat tent",   show: "t:tent",  ask: "m" },
    { t: "Pip sits in the tent.",         bg: "park", pics: "tent dog",       show: "s:sits" },
    { t: "No ball in the tent.",          bg: "park", pics: "tent cat",       show: "t:tent" },
    { t: "They go to a farm.",            bg: "farm", pics: "dog cat barn",   show: "f:farm",  ask: "s" },
    { t: "A pig is in the mud.",          bg: "farm", pics: "pig barn",       show: "p:pig",   ask: "t" },
    { t: "The pig saw the ball fall.",    bg: "farm", pics: "dog pig",        show: "f:fall" },
    { t: "Pip pats the pig.",             bg: "farm", pics: "dog pig",        show: "p:pats" },
    { t: "The ball is in the pond.",      bg: "pond", pics: "dog ball",       show: "i:in",    ask: "f" },
    { t: "A fish is near the ball.",      bg: "pond", pics: "dog fish ball",  show: "n:near",  ask: "p" },
    { t: "Pip jumps in.",                 bg: "pond", pics: "dog fish",       show: "i:in" },
    { t: "The fish is nice.",             bg: "pond", pics: "dog fish ball",  show: "n:nice" },
    { t: "Flip! The ball pops out.",      bg: "pond", pics: "fish ball dog",  show: "o:out",   ask: "i" },
    { t: "The ball is on the grass.",     bg: "park", pics: "ball dog",       show: "o:on",    ask: "n" },
    { t: "Pip has his ball.",             bg: "park", pics: "dog ball",                        ask: "o" },
    { t: "They all play. The end.",       bg: "park", pics: "dog ball cat pig" }
  ]},
  { id: "n2", skill: "naming", title: "Kit and the sandcastle", hero: "cat", letters: "dcugbekhr", pages: [
    { t: "Kit is at the sea.",            bg: "beach", pics: "cat",           teach: "s:sea" },
    { t: "Kit has a tent.",               bg: "beach", pics: "cat tent",      teach: "t:tent" },
    { t: "Kit has a map.",                bg: "beach", pics: "cat map",       teach: "m:map" },
    { t: "Kit digs in the sand.",         bg: "beach", pics: "cat",           show: "d:digs" },
    { t: "Kit makes a castle.",           bg: "beach", pics: "cat castle",    show: "c:castle" },
    { t: "Kit digs and digs.",            bg: "beach", pics: "cat castle",    show: "d:digs" },
    { t: "The castle is big.",            bg: "beach", pics: "castle cat",    show: "c:castle" },
    { t: "The castle goes up.",           bg: "beach", pics: "cat castle sun", show: "u:up",   ask: "d" },
    { t: "Kit is glad.",                  bg: "beach", pics: "cat castle",    show: "g:glad",  ask: "c" },
    { t: "A wave comes up.",              bg: "beach", pics: "cat castle wave", show: "u:up" },
    { t: "The castle is gone.",           bg: "beach", pics: "cat wave",      show: "g:gone" },
    { t: "Kit is a bit sad.",             bg: "beach", pics: "cat",           show: "b:bit",   ask: "u" },
    { t: "A crab sees Kit.",              bg: "beach", pics: "cat crab",      show: "e:sees",  ask: "g" },
    { t: "Go by the rock!",               bg: "beach", pics: "cat crab rock", show: "b:by" },
    { t: "The crab helps Kit.",           bg: "beach", pics: "cat crab rock", show: "e:helps" },
    { t: "The crab is kind.",             bg: "beach", pics: "crab cat",      show: "k:kind",  ask: "b" },
    { t: "The sun is hot.",               bg: "beach", pics: "sun cat crab",  show: "h:hot",   ask: "e" },
    { t: "They keep digging.",            bg: "beach", pics: "cat crab rock", show: "k:keep" },
    { t: "Kit puts on a hat.",            bg: "beach", pics: "cat hat rock",  show: "h:hat" },
    { t: "The castle is by the rock.",    bg: "beach", pics: "cat castle rock", show: "r:rock", ask: "k" },
    { t: "The wave runs up.",             bg: "beach", pics: "castle rock wave", show: "r:runs", ask: "h" },
    { t: "The castle is safe!",           bg: "beach", pics: "cat castle rock",                ask: "r" },
    { t: "Kit and the crab play. The end.", bg: "beach", pics: "cat castle crab sun" }
  ]},
  { id: "n3", skill: "naming", title: "Dot makes breakfast", hero: "pig", letters: "lwjyxqvz", pages: [
    { t: "Dot is a pig.",                 bg: "kitchen", pics: "pig",         teach: "p:pig" },
    { t: "Dot has an apple.",             bg: "kitchen", pics: "pig apple",   teach: "a:apple" },
    { t: "Dot has no lunch.",             bg: "kitchen", pics: "pig",         teach: "n:no" },
    { t: "Dot looks in a box.",           bg: "kitchen", pics: "pig box",     show: "l:looks" },
    { t: "Dot wants bread.",              bg: "kitchen", pics: "pig bread",   show: "w:wants" },
    { t: "Dot likes bread a lot.",        bg: "kitchen", pics: "pig bread",   show: "l:likes" },
    { t: "Dot will get jam.",             bg: "kitchen", pics: "pig bread jam", show: "w:will" },
    { t: "The jam is in a jar.",          bg: "kitchen", pics: "jam pig",     show: "j:jam",    ask: "l" },
    { t: "The egg is yellow.",            bg: "kitchen", pics: "egg pig",     show: "y:yellow", ask: "w" },
    { t: "Dot jumps for the jam.",        bg: "kitchen", pics: "pig jam",     show: "j:jumps" },
    { t: "Oh yes! An egg too.",           bg: "kitchen", pics: "pig egg pan", show: "y:yes" },
    { t: "Dot will mix it.",              bg: "kitchen", pics: "pig pan egg", show: "x:mix",    ask: "j" },
    { t: "Dot is quick.",                 bg: "kitchen", pics: "pig pan",     show: "q:quick",  ask: "y" },
    { t: "Dot cuts six bits.",            bg: "kitchen", pics: "pig bread",   show: "x:six" },
    { t: "Dot is too quick.",             bg: "kitchen", pics: "pig jam",     show: "q:quick" },
    { t: "Splat! It is very messy.",      bg: "kitchen", pics: "pig splat",   show: "v:very",   ask: "x" },
    { t: "Jam is in a zigzag.",           bg: "kitchen", pics: "splat pig splat", show: "z:zigzag", ask: "q" },
    { t: "Dot gives it a wipe.",          bg: "kitchen", pics: "pig splat",   show: "v:gives" },
    { t: "Dot goes zip, zip.",            bg: "kitchen", pics: "pig",         show: "z:zip" },
    { t: "Dot has bread and jam.",        bg: "kitchen", pics: "bread jam pig",                 ask: "v" },
    { t: "Dot has a cup of milk.",        bg: "kitchen", pics: "pig cup",                       ask: "z" },
    { t: "Dot is full. The end.",         bg: "kitchen", pics: "pig cup bread" }
  ]},

  { id: "s1", skill: "sound", title: "Mo and the big fish", hero: "cat", letters: "amstpfino", pages: [
    { t: "Mo has a hat.",                 bg: "park", pics: "cat hat",        teach: "h:hat" },
    { t: "Pip the dog comes too.",        bg: "park", pics: "cat dog",        teach: "d:dog" },
    { t: "Pip has a ball.",               bg: "park", pics: "dog ball",       teach: "b:ball" },
    { t: "Mo is a cat.",                  bg: "park", pics: "cat",            show: "a:cat" },
    { t: "Mo has a map.",                 bg: "park", pics: "cat map",        show: "m:map" },
    { t: "Mo has an apple.",              bg: "park", pics: "cat apple",      show: "a:apple" },
    { t: "Mo looks at the map.",          bg: "park", pics: "cat map dog",    show: "m:map" },
    { t: "The sun is up.",                bg: "park", pics: "sun cat dog",    show: "s:sun",   ask: "a" },
    { t: "They put up a tent.",           bg: "park", pics: "cat tent dog",   show: "t:tent",  ask: "m" },
    { t: "Mo sits in the sun.",           bg: "park", pics: "sun cat tent",   show: "s:sits" },
    { t: "The tent is tall.",             bg: "park", pics: "tent dog",       show: "t:tall" },
    { t: "A pig comes by.",               bg: "pond", pics: "cat pig",        show: "p:pig",   ask: "s" },
    { t: "Mo sees a fish.",               bg: "pond", pics: "cat fish",       show: "f:fish",  ask: "t" },
    { t: "The pig has a pan.",            bg: "pond", pics: "pig pan",        show: "p:pan" },
    { t: "The fish is fat.",              bg: "pond", pics: "cat fish",       show: "f:fat" },
    { t: "The fish is in the pond.",      bg: "pond", pics: "cat fish",       show: "i:in",    ask: "p" },
    { t: "Mo has no net.",                bg: "pond", pics: "cat fish",       show: "n:net",   ask: "f" },
    { t: "The fish is big.",              bg: "pond", pics: "fish cat dog",   show: "i:big" },
    { t: "Mo takes a nap.",               bg: "pond", pics: "cat tent",       show: "n:nap" },
    { t: "Pip hops on a rock.",           bg: "pond", pics: "rock dog fish",  show: "o:on",    ask: "i" },
    { t: "The pan is hot.",               bg: "pond", pics: "pig pan",        show: "o:hot",   ask: "n" },
    { t: "The fish swims away.",          bg: "pond", pics: "cat dog fish",                    ask: "o" },
    { t: "They all have fun. The end.",   bg: "pond", pics: "cat dog pig" }
  ]},
  { id: "s2", skill: "sound", title: "Dot and the red kite", hero: "pig", letters: "dcugbekhr", pages: [
    { t: "Dot sits in the sun.",          bg: "park", pics: "sun pig",        teach: "s:sun" },
    { t: "Dot meets Pip.",                bg: "park", pics: "pig dog",        teach: "m:meets" },
    { t: "Pip has a tent.",               bg: "park", pics: "dog tent",       teach: "t:tent" },
    { t: "Pip is a dog.",                 bg: "park", pics: "dog pig",        show: "d:dog" },
    { t: "Kit is a cat.",                 bg: "park", pics: "cat dog pig",    show: "c:cat" },
    { t: "The dog can dig.",              bg: "park", pics: "dog tree",       show: "d:dig" },
    { t: "The cat has a cup.",            bg: "park", pics: "cat cup",        show: "c:cup" },
    { t: "A kite is up.",                 bg: "park", pics: "kite pig dog",   show: "u:up",    ask: "d" },
    { t: "The kite can go far.",          bg: "park", pics: "kite cat pig",   show: "g:go",    ask: "c" },
    { t: "It goes up and up.",            bg: "park", pics: "kite tree",      show: "u:up" },
    { t: "Dot can not get it.",           bg: "park", pics: "kite pig",       show: "g:get" },
    { t: "A big wind comes.",             bg: "park", pics: "kite tree pig",  show: "b:big",   ask: "u" },
    { t: "The kite gets wet.",            bg: "pond", pics: "kite pig",       show: "e:wet",   ask: "g" },
    { t: "It lands by the ball.",         bg: "pond", pics: "ball dog",       show: "b:ball" },
    { t: "The kite is red.",              bg: "pond", pics: "kite cat",       show: "e:red" },
    { t: "Kit can kick the ball.",        bg: "park", pics: "cat ball",       show: "k:kick",  ask: "b" },
    { t: "Dot has a hat.",                bg: "park", pics: "pig hat",        show: "h:hat",   ask: "e" },
    { t: "Pip gets the kite.",            bg: "park", pics: "dog pig cat",    show: "k:kite" },
    { t: "The sun is hot.",               bg: "park", pics: "sun dog pig",    show: "h:hot" },
    { t: "They rest on a rock.",          bg: "park", pics: "rock dog pig",   show: "r:rock",  ask: "k" },
    { t: "Then they run.",                bg: "park", pics: "dog cat pig",    show: "r:run",   ask: "h" },
    { t: "The kite is up again.",         bg: "park", pics: "kite pig dog",                    ask: "r" },
    { t: "What a fun day. The end.",      bg: "park", pics: "kite pig dog cat" }
  ]},
  { id: "s3", skill: "sound", title: "Kit and the yellow box", hero: "cat", letters: "lwjyxqvz", pages: [
    { t: "Kit is a cat.",                 bg: "beach", pics: "cat",           teach: "a:cat" },
    { t: "Kit has a pan.",                bg: "beach", pics: "cat pan",       teach: "p:pan" },
    { t: "Kit has a nap.",                bg: "beach", pics: "cat sun",       teach: "n:nap" },
    { t: "Kit looks at the sea.",         bg: "beach", pics: "cat",           show: "l:looks" },
    { t: "A wave comes in.",              bg: "beach", pics: "cat wave",      show: "w:wave" },
    { t: "The wave is a lot of fun.",     bg: "beach", pics: "cat wave",      show: "l:lot" },
    { t: "Kit gets wet.",                 bg: "beach", pics: "cat wave",      show: "w:wet" },
    { t: "Kit jumps up.",                 bg: "beach", pics: "cat",           show: "j:jumps", ask: "l" },
    { t: "Kit yells, “Look!”",            bg: "beach", pics: "cat box",       show: "y:yells", ask: "w" },
    { t: "The wave just left a box.",     bg: "beach", pics: "cat box wave",  show: "j:just" },
    { t: "It is a yellow box.",           bg: "beach", pics: "box cat",       show: "y:yellow" },
    { t: "What is in the box?",           bg: "beach", pics: "cat box",       show: "x:box",   ask: "j" },
    { t: "Kit is quick.",                 bg: "beach", pics: "cat box",       show: "q:quick", ask: "y" },
    { t: "Six cups are in the box!",      bg: "beach", pics: "cup box cup",   show: "x:six" },
    { t: "A quiet crab comes.",           bg: "beach", pics: "cat cup crab",  show: "q:quiet" },
    { t: "The crab is very glad.",        bg: "beach", pics: "crab cup cat",  show: "v:very",  ask: "x" },
    { t: "The crab zips to the cups.",    bg: "beach", pics: "cup crab cup",  show: "z:zips",  ask: "q" },
    { t: "Kit gives the crab a cup.",     bg: "beach", pics: "cat cup crab",  show: "v:gives" },
    { t: "They zigzag in the sand.",      bg: "beach", pics: "cat crab",      show: "z:zigzag" },
    { t: "They fill the cups.",           bg: "beach", pics: "cat cup crab",                   ask: "v" },
    { t: "They make a castle.",           bg: "beach", pics: "cat castle crab",                ask: "z" },
    { t: "Kit and the crab play. The end.", bg: "beach", pics: "cat castle crab sun" }
  ]}
];
