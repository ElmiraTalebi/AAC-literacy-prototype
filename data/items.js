/* ITEM BANK - edit freely.
   Each item:  id, task, target (the correct answer), similar (the look-alike or sound-alike wrong answer),
   order (the three choices, left to right - the printed cards use the same order), extra (4th choice if the teacher adds one).
   The order of items in this list is the order they are given. It follows the UFLI Foundations scope and sequence.
   The look-alike and sound-alike pairs and the unrelated third choice are NOT from a source and need review.
   Regenerate with: python3 tools/make_items.py   (or just edit by hand). */
window.AAC = window.AAC || {};
AAC.WARMUP_ITEMS = [
  {"id": "match-1", "task": "match", "target": "O", "similar": "C", "order": ["X", "O", "C"], "extra": "T"},
  {"id": "match-2", "task": "match", "target": "m", "similar": "n", "order": ["m", "t", "n"], "extra": "s"},
  {"id": "match-3", "task": "match", "target": "S", "similar": "Z", "order": ["Z", "A", "S"], "extra": "P"}
];
/* The teacher-turn and practice items for each task (not scored). */
AAC.EXAMPLES = {
  "nameUpper": {
    "model": {"target": "X", "similar": "K", "order": ["X", "O", "M"], "extra": "S", "say": "ex", "id": "nameUpper-model", "task": "nameUpper"},
    "practice": {"target": "O", "similar": "Q", "order": ["T", "O", "Q"], "extra": "L", "say": "oh", "id": "nameUpper-practice", "task": "nameUpper"}
  },
  "nameLower": {
    "model": {"target": "x", "similar": "k", "order": ["o", "x", "m"], "extra": "s", "say": "ex", "id": "nameLower-model", "task": "nameLower"},
    "practice": {"target": "o", "similar": "a", "order": ["o", "t", "a"], "extra": "l", "say": "oh", "id": "nameLower-practice", "task": "nameLower"}
  },
  "sound": {
    "model": {"target": "z", "similar": "s", "order": ["m", "z", "t"], "extra": "l", "keyword": "zip", "id": "sound-model", "task": "sound"},
    "practice": {"target": "v", "similar": "f", "order": ["v", "o", "s"], "extra": "k", "keyword": "van", "id": "sound-practice", "task": "sound"}
  },
  "digraph": {
    "model": {"target": "sh", "similar": "s", "order": ["m", "sh", "t"], "extra": "p", "keyword": "ship", "id": "digraph-model", "task": "digraph"},
    "practice": {"target": "ch", "similar": "c", "order": ["s", "p", "ch"], "extra": "m", "keyword": "chin", "id": "digraph-practice", "task": "digraph"}
  },
  "firstSound": {
    "model": {"target": "c", "similar": "g", "order": ["c", "m", "t"], "extra": "s", "word": "cup", "pic": "cup", "id": "firstSound-model", "task": "firstSound"},
    "practice": {"target": "a", "similar": "e", "order": ["s", "a", "t"], "extra": "m", "word": "apple", "pic": "apple", "id": "firstSound-practice", "task": "firstSound"}
  },
  "wordPic": {
    "model": {"text": "pig", "target": "pig", "similar": "dog", "order": ["pig", "fish", "sun"], "extra": "hat", "choiceType": "pic", "id": "wordPic-model", "task": "wordPic"},
    "practice": {"text": "sun", "target": "sun", "similar": "hat", "order": ["hat", "sun", "dog"], "extra": "ball", "choiceType": "pic", "id": "wordPic-practice", "task": "wordPic"}
  }
};
AAC.ITEMS = [
  {"id": "nameUpper-L", "task": "nameUpper", "target": "L", "similar": "I", "order": ["L", "I", "U"], "extra": "B", "say": "el"},
  {"id": "nameUpper-F", "task": "nameUpper", "target": "F", "similar": "E", "order": ["E", "F", "O"], "extra": "V", "say": "eff"},
  {"id": "nameUpper-E", "task": "nameUpper", "target": "E", "similar": "F", "order": ["F", "N", "E"], "extra": "U", "say": "ee"},
  {"id": "nameUpper-H", "task": "nameUpper", "target": "H", "similar": "N", "order": ["H", "Q", "N"], "extra": "X", "say": "aitch"},
  {"id": "nameUpper-T", "task": "nameUpper", "target": "T", "similar": "I", "order": ["C", "T", "I"], "extra": "J", "say": "tee"},
  {"id": "nameUpper-I", "task": "nameUpper", "target": "I", "similar": "L", "order": ["R", "L", "I"], "extra": "Y", "say": "eye"},
  {"id": "nameUpper-O", "task": "nameUpper", "target": "O", "similar": "Q", "order": ["O", "Q", "X"], "extra": "E", "say": "oh"},
  {"id": "nameUpper-Q", "task": "nameUpper", "target": "Q", "similar": "O", "order": ["O", "Q", "Z"], "extra": "G", "say": "cue"},
  {"id": "nameUpper-C", "task": "nameUpper", "target": "C", "similar": "G", "order": ["G", "L", "C"], "extra": "S", "say": "see"},
  {"id": "nameUpper-G", "task": "nameUpper", "target": "G", "similar": "C", "order": ["G", "P", "C"], "extra": "W", "say": "jee"},
  {"id": "nameUpper-U", "task": "nameUpper", "target": "U", "similar": "V", "order": ["D", "U", "V"], "extra": "K", "say": "you"},
  {"id": "nameUpper-J", "task": "nameUpper", "target": "J", "similar": "U", "order": ["S", "U", "J"], "extra": "Z", "say": "jay"},
  {"id": "nameUpper-S", "task": "nameUpper", "target": "S", "similar": "Z", "order": ["S", "Z", "B"], "extra": "I", "say": "ess"},
  {"id": "nameUpper-D", "task": "nameUpper", "target": "D", "similar": "O", "order": ["O", "D", "M"], "extra": "T", "say": "dee"},
  {"id": "nameUpper-P", "task": "nameUpper", "target": "P", "similar": "R", "order": ["R", "Y", "P"], "extra": "F", "say": "pee"},
  {"id": "nameUpper-B", "task": "nameUpper", "target": "B", "similar": "D", "order": ["B", "K", "D"], "extra": "R", "say": "bee"},
  {"id": "nameUpper-R", "task": "nameUpper", "target": "R", "similar": "P", "order": ["A", "R", "P"], "extra": "H", "say": "are"},
  {"id": "nameUpper-K", "task": "nameUpper", "target": "K", "similar": "X", "order": ["T", "X", "K"], "extra": "A", "say": "kay"},
  {"id": "nameUpper-M", "task": "nameUpper", "target": "M", "similar": "W", "order": ["M", "W", "V"], "extra": "C", "say": "em"},
  {"id": "nameUpper-N", "task": "nameUpper", "target": "N", "similar": "M", "order": ["M", "N", "W"], "extra": "D", "say": "en"},
  {"id": "nameUpper-V", "task": "nameUpper", "target": "V", "similar": "U", "order": ["U", "E", "V"], "extra": "L", "say": "vee"},
  {"id": "nameUpper-W", "task": "nameUpper", "target": "W", "similar": "M", "order": ["W", "F", "M"], "extra": "N", "say": "double you"},
  {"id": "nameUpper-X", "task": "nameUpper", "target": "X", "similar": "K", "order": ["G", "X", "K"], "extra": "N", "say": "ex"},
  {"id": "nameUpper-Y", "task": "nameUpper", "target": "Y", "similar": "V", "order": ["H", "V", "Y"], "extra": "O", "say": "why"},
  {"id": "nameUpper-Z", "task": "nameUpper", "target": "Z", "similar": "S", "order": ["Z", "S", "I"], "extra": "P", "say": "zee"},
  {"id": "nameUpper-A", "task": "nameUpper", "target": "A", "similar": "V", "order": ["V", "A", "J"], "extra": "Q", "say": "ay"},
  {"id": "nameLower-a", "task": "nameLower", "target": "a", "similar": "o", "order": ["o", "a", "j"], "extra": "q", "say": "ay"},
  {"id": "nameLower-m", "task": "nameLower", "target": "m", "similar": "n", "order": ["n", "v", "m"], "extra": "c", "say": "em"},
  {"id": "nameLower-s", "task": "nameLower", "target": "s", "similar": "z", "order": ["s", "b", "z"], "extra": "i", "say": "ess"},
  {"id": "nameLower-t", "task": "nameLower", "target": "t", "similar": "f", "order": ["c", "t", "f"], "extra": "j", "say": "tee"},
  {"id": "nameLower-p", "task": "nameLower", "target": "p", "similar": "q", "order": ["y", "q", "p"], "extra": "f", "say": "pee"},
  {"id": "nameLower-f", "task": "nameLower", "target": "f", "similar": "t", "order": ["f", "t", "o"], "extra": "v", "say": "eff"},
  {"id": "nameLower-i", "task": "nameLower", "target": "i", "similar": "l", "order": ["l", "i", "r"], "extra": "y", "say": "eye"},
  {"id": "nameLower-n", "task": "nameLower", "target": "n", "similar": "h", "order": ["h", "w", "n"], "extra": "d", "say": "en"},
  {"id": "nameLower-o", "task": "nameLower", "target": "o", "similar": "a", "order": ["o", "x", "a"], "extra": "e", "say": "oh"},
  {"id": "nameLower-d", "task": "nameLower", "target": "d", "similar": "b", "order": ["m", "d", "b"], "extra": "t", "say": "dee"},
  {"id": "nameLower-c", "task": "nameLower", "target": "c", "similar": "e", "order": ["l", "e", "c"], "extra": "s", "say": "see"},
  {"id": "nameLower-u", "task": "nameLower", "target": "u", "similar": "n", "order": ["u", "n", "d"], "extra": "k", "say": "you"},
  {"id": "nameLower-g", "task": "nameLower", "target": "g", "similar": "q", "order": ["q", "g", "p"], "extra": "w", "say": "jee"},
  {"id": "nameLower-b", "task": "nameLower", "target": "b", "similar": "d", "order": ["d", "k", "b"], "extra": "r", "say": "bee"},
  {"id": "nameLower-e", "task": "nameLower", "target": "e", "similar": "c", "order": ["e", "n", "c"], "extra": "u", "say": "ee"},
  {"id": "nameLower-k", "task": "nameLower", "target": "k", "similar": "x", "order": ["t", "k", "x"], "extra": "a", "say": "kay"},
  {"id": "nameLower-h", "task": "nameLower", "target": "h", "similar": "n", "order": ["q", "n", "h"], "extra": "x", "say": "aitch"},
  {"id": "nameLower-r", "task": "nameLower", "target": "r", "similar": "n", "order": ["r", "n", "a"], "extra": "h", "say": "are"},
  {"id": "nameLower-l", "task": "nameLower", "target": "l", "similar": "i", "order": ["i", "l", "u"], "extra": "b", "say": "el"},
  {"id": "nameLower-w", "task": "nameLower", "target": "w", "similar": "v", "order": ["v", "f", "w"], "extra": "m", "say": "double you"},
  {"id": "nameLower-j", "task": "nameLower", "target": "j", "similar": "i", "order": ["j", "s", "i"], "extra": "z", "say": "jay"},
  {"id": "nameLower-y", "task": "nameLower", "target": "y", "similar": "v", "order": ["h", "y", "v"], "extra": "o", "say": "why"},
  {"id": "nameLower-x", "task": "nameLower", "target": "x", "similar": "k", "order": ["g", "k", "x"], "extra": "n", "say": "ex"},
  {"id": "nameLower-q", "task": "nameLower", "target": "q", "similar": "p", "order": ["q", "p", "z"], "extra": "g", "say": "cue"},
  {"id": "nameLower-v", "task": "nameLower", "target": "v", "similar": "w", "order": ["w", "v", "e"], "extra": "l", "say": "vee"},
  {"id": "nameLower-z", "task": "nameLower", "target": "z", "similar": "s", "order": ["s", "i", "z"], "extra": "p", "say": "zee"},
  {"id": "sound-a", "task": "sound", "target": "a", "similar": "e", "order": ["e", "j", "a"], "extra": "r", "keyword": "apple"},
  {"id": "sound-m", "task": "sound", "target": "m", "similar": "n", "order": ["m", "v", "n"], "extra": "c", "keyword": "map"},
  {"id": "sound-s", "task": "sound", "target": "s", "similar": "z", "order": ["b", "s", "z"], "extra": "i", "keyword": "sun"},
  {"id": "sound-t", "task": "sound", "target": "t", "similar": "d", "order": ["c", "d", "t"], "extra": "j", "keyword": "tent"},
  {"id": "sound-p", "task": "sound", "target": "p", "similar": "b", "order": ["p", "b", "y"], "extra": "f", "keyword": "pig"},
  {"id": "sound-f", "task": "sound", "target": "f", "similar": "v", "order": ["v", "f", "o"], "extra": "w", "keyword": "fish"},
  {"id": "sound-i", "task": "sound", "target": "i", "similar": "e", "order": ["e", "r", "i"], "extra": "y", "keyword": "in"},
  {"id": "sound-n", "task": "sound", "target": "n", "similar": "m", "order": ["n", "w", "m"], "extra": "d", "keyword": "net"},
  {"id": "sound-o", "task": "sound", "target": "o", "similar": "u", "order": ["y", "o", "u"], "extra": "f", "keyword": "on"},
  {"id": "sound-d", "task": "sound", "target": "d", "similar": "t", "order": ["m", "t", "d"], "extra": "u", "keyword": "dog"},
  {"id": "sound-c", "task": "sound", "target": "c", "similar": "g", "order": ["c", "g", "l"], "extra": "t", "keyword": "cat"},
  {"id": "sound-u", "task": "sound", "target": "u", "similar": "o", "order": ["o", "u", "d"], "extra": "k", "keyword": "up"},
  {"id": "sound-g", "task": "sound", "target": "g", "similar": "k", "order": ["k", "p", "g"], "extra": "w", "keyword": "goat"},
  {"id": "sound-b", "task": "sound", "target": "b", "similar": "p", "order": ["b", "k", "p"], "extra": "r", "keyword": "ball"},
  {"id": "sound-e", "task": "sound", "target": "e", "similar": "i", "order": ["n", "e", "i"], "extra": "u", "keyword": "egg"},
  {"id": "sound-k", "task": "sound", "target": "k", "similar": "g", "order": ["t", "g", "k"], "extra": "a", "keyword": "kite"},
  {"id": "sound-h", "task": "sound", "target": "h", "similar": "w", "order": ["h", "w", "r"], "extra": "y", "keyword": "hat"},
  {"id": "sound-r", "task": "sound", "target": "r", "similar": "l", "order": ["l", "r", "a"], "extra": "h", "keyword": "rat"},
  {"id": "sound-l", "task": "sound", "target": "l", "similar": "r", "order": ["r", "u", "l"], "extra": "b", "keyword": "leg"},
  {"id": "sound-w", "task": "sound", "target": "w", "similar": "y", "order": ["w", "f", "y"], "extra": "m", "keyword": "web"},
  {"id": "sound-j", "task": "sound", "target": "j", "similar": "z", "order": ["s", "j", "z"], "extra": "a", "keyword": "jam"},
  {"id": "sound-y", "task": "sound", "target": "y", "similar": "w", "order": ["h", "w", "y"], "extra": "o", "keyword": "yes"},
  {"id": "sound-x", "task": "sound", "target": "x", "similar": "s", "order": ["x", "s", "g"], "extra": "n", "keyword": "fox"},
  {"id": "sound-q", "task": "sound", "target": "q", "similar": "k", "order": ["k", "q", "z"], "extra": "g", "keyword": "queen"},
  {"id": "sound-v", "task": "sound", "target": "v", "similar": "f", "order": ["f", "e", "v"], "extra": "l", "keyword": "van"},
  {"id": "sound-z", "task": "sound", "target": "z", "similar": "s", "order": ["z", "i", "s"], "extra": "p", "keyword": "zip"},
  {"id": "digraph-sh", "task": "digraph", "target": "sh", "similar": "ch", "order": ["sh", "ch", "th"], "extra": "wh", "keyword": "ship"},
  {"id": "digraph-th", "task": "digraph", "target": "th", "similar": "sh", "order": ["sh", "th", "ch"], "extra": "wh", "keyword": "thumb"},
  {"id": "digraph-ch", "task": "digraph", "target": "ch", "similar": "sh", "order": ["sh", "th", "ch"], "extra": "wh", "keyword": "chin"},
  {"id": "firstSound-ball", "task": "firstSound", "target": "b", "similar": "p", "order": ["p", "b", "m"], "extra": "s", "word": "ball", "pic": "ball"},
  {"id": "firstSound-sun", "task": "firstSound", "target": "s", "similar": "z", "order": ["z", "t", "s"], "extra": "m", "word": "sun", "pic": "sun"},
  {"id": "firstSound-map", "task": "firstSound", "target": "m", "similar": "n", "order": ["m", "k", "n"], "extra": "b", "word": "map", "pic": "map"},
  {"id": "firstSound-dog", "task": "firstSound", "target": "d", "similar": "t", "order": ["s", "d", "t"], "extra": "f", "word": "dog", "pic": "dog"},
  {"id": "firstSound-fish", "task": "firstSound", "target": "f", "similar": "v", "order": ["l", "v", "f"], "extra": "d", "word": "fish", "pic": "fish"},
  {"id": "firstSound-cat", "task": "firstSound", "target": "c", "similar": "g", "order": ["c", "g", "m"], "extra": "t", "word": "cat", "pic": "cat"},
  {"id": "firstSound-pig", "task": "firstSound", "target": "p", "similar": "b", "order": ["b", "p", "n"], "extra": "s", "word": "pig", "pic": "pig"},
  {"id": "firstSound-tent", "task": "firstSound", "target": "t", "similar": "d", "order": ["d", "m", "t"], "extra": "f", "word": "tent", "pic": "tent"},
  {"id": "firstSound-hat", "task": "firstSound", "target": "h", "similar": "w", "order": ["h", "b", "w"], "extra": "s", "word": "hat", "pic": "hat"},
  {"id": "firstSound-jam", "task": "firstSound", "target": "j", "similar": "z", "order": ["l", "j", "z"], "extra": "p", "word": "jam", "pic": "jam"},
  {"id": "wordPic-cat", "text": "cat", "target": "cat", "similar": "hat", "order": ["hat", "cat", "dog"], "extra": "pig", "task": "wordPic", "choiceType": "pic"},
  {"id": "wordPic-dog-hat", "text": "The dog has a hat.", "target": "dog+hat", "similar": "cat+hat", "order": ["dog+hat", "dog+ball", "cat+hat"], "extra": "pig+hat", "task": "wordPic", "choiceType": "pic"},
  {"id": "wordPic-cat-ball", "text": "The cat has a ball.", "target": "cat+ball", "similar": "dog+ball", "order": ["cat+hat", "dog+ball", "cat+ball"], "extra": "cat+fish", "task": "wordPic", "choiceType": "pic"}
];
