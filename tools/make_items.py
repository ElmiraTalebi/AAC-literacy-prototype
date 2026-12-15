"""Regenerates data/items.js. Edit the tables below, then run:  python3 tools/make_items.py
You can also edit data/items.js by hand; this script is only a convenience."""
import json, os
# Order of letters: the UFLI Foundations scope and sequence (the curriculum Andrea named on 7 Dec).
# Lowercase letters and letter sounds follow Lessons 1-34; uppercase names follow Getting Ready Lessons C-J, then A.
ORDER = list("amstpfinodcugbekhrlwjyxqvz")
UPPER_ORDER = list("LFEHTIOQCGUJSDPBRKMNVWXYZA")
UP_SIM = dict(A="V",B="D",C="G",D="O",E="F",F="E",G="C",H="N",I="L",J="U",K="X",L="I",M="W",N="M",O="Q",P="R",Q="O",R="P",S="Z",T="I",U="V",V="U",W="M",X="K",Y="V",Z="S")
LO_SIM = dict(a="o",b="d",c="e",d="b",e="c",f="t",g="q",h="n",i="l",j="i",k="x",l="i",m="n",n="h",o="a",p="q",q="p",r="n",s="z",t="f",u="n",v="w",w="v",x="k",y="v",z="s")
# sound-alike foil for each letter sound. NOT FROM A SOURCE: these pairs are first guesses and need review.
# q is taught as /kw/ and x as /ks/ (UFLI Lessons 31-32).
SND_SIM = dict(a="e",b="p",c="g",d="t",e="i",f="v",g="k",h="w",i="e",j="z",k="g",l="r",m="n",n="m",o="u",p="b",q="k",r="l",s="z",t="d",u="o",v="f",w="y",x="s",y="w",z="s")
KEYWORD = dict(a="apple",b="ball",c="cat",d="dog",e="egg",f="fish",g="goat",h="hat",i="in",j="jam",k="kite",l="leg",m="map",n="net",o="on",p="pig",q="queen",r="rat",s="sun",t="tent",u="up",v="van",w="web",x="fox",y="yes",z="zip")
SAME_SOUND = [set("ck"), set("cs"), set("gj")]   # never use one as a foil for the other
NAME = dict(a="ay",b="bee",c="see",d="dee",e="ee",f="eff",g="jee",h="aitch",i="eye",j="jay",k="kay",l="el",m="em",n="en",o="oh",p="pee",q="cue",r="are",s="ess",t="tee",u="you",v="vee",w="double you",x="ex",y="why",z="zee")
ALPHA = "abcdefghijklmnopqrstuvwxyz"

def clash(a, b):
    return any(a in s and b in s for s in SAME_SOUND)

def distant(target, sim, pool, n=2, sound=False):
    out, i = [], ALPHA.index(target.lower())
    step = 9
    while len(out) < n:
        i = (i + step) % 26
        c = ALPHA[i]
        if c in (target.lower(), sim.lower()) or c not in pool or c in out: step = 1; continue
        if sound and (clash(c, target.lower()) or c in "qx"): step = 1; continue
        out.append(c); step = 7
    return out

def make(task, target, sim, d1, extra, n, **kw):
    order = [None, None, None]
    pos = n % 3                       # rotate where the correct answer sits
    order[pos] = target
    rest = [sim, d1] if (n // 3) % 2 == 0 else [d1, sim]
    for k in range(3):
        if order[k] is None: order[k] = rest.pop(0)
    return dict(id=f"{task}-{target}", task=task, target=target, similar=sim, order=order, extra=extra, **kw)

items = []
for n, U in enumerate(UPPER_ORDER):
    l = U.lower(); d = distant(l, UP_SIM[U], ALPHA)
    items.append(make("nameUpper", U, UP_SIM[U], d[0].upper(), d[1].upper(), n, say=NAME[l]))
for n, l in enumerate(ORDER):
    d = distant(l, LO_SIM[l], ALPHA)
    items.append(make("nameLower", l, LO_SIM[l], d[0], d[1], n + 1, say=NAME[l]))
n = 0
for l in ORDER:
    if l not in SND_SIM: continue
    d = distant(l, SND_SIM[l], ALPHA, sound=True)
    items.append(make("sound", l, SND_SIM[l], d[0], d[1], n + 2, keyword=KEYWORD[l])); n += 1
for n, (t, s, d, kw) in enumerate([("sh","ch","th","ship"),("th","sh","ch","thumb"),("ch","sh","th","chin")]):
    items.append(make("digraph", t, s, d, "wh", n, keyword=kw))
FIRST = [("ball","b","p","m","s"),("sun","s","z","t","m"),("map","m","n","k","b"),("dog","d","t","s","f"),("fish","f","v","l","d"),
         ("cat","c","g","m","t"),("pig","p","b","n","s"),("tent","t","d","m","f"),("hat","h","w","b","s"),("jam","j","z","l","p")]
for n, (w, t, s, d, e) in enumerate(FIRST):
    it = make("firstSound", t, s, d, e, n + 1, word=w, pic=w); it["id"] = f"firstSound-{w}"; items.append(it)
WP = [dict(id="wordPic-cat", text="cat", target="cat", similar="hat", order=["hat","cat","dog"], extra="pig"),
      dict(id="wordPic-dog-hat", text="The dog has a hat.", target="dog+hat", similar="cat+hat", order=["dog+hat","dog+ball","cat+hat"], extra="pig+hat"),
      dict(id="wordPic-cat-ball", text="The cat has a ball.", target="cat+ball", similar="dog+ball", order=["cat+hat","dog+ball","cat+ball"], extra="cat+fish")]
for it in WP: it.update(task="wordPic", choiceType="pic"); items.append(it)
WARM = [dict(id="match-1", task="match", target="O", similar="C", order=["X","O","C"], extra="T"),
        dict(id="match-2", task="match", target="m", similar="n", order=["m","t","n"], extra="s"),
        dict(id="match-3", task="match", target="S", similar="Z", order=["Z","A","S"], extra="P")]
head = """/* ITEM BANK - edit freely.
   Each item:  id, task, target (the correct answer), similar (the look-alike or sound-alike wrong answer),
   order (the three choices, left to right - the printed cards use the same order), extra (4th choice if the teacher adds one).
   The order of items in this list is the order they are given. It follows the UFLI Foundations scope and sequence.
   The look-alike and sound-alike pairs and the unrelated third choice are NOT from a source and need review.
   Regenerate with: python3 tools/make_items.py   (or just edit by hand). */
window.AAC = window.AAC || {};
"""
def dump(name, arr):
    return f"AAC.{name} = [\n" + ",\n".join("  " + json.dumps(x) for x in arr) + "\n];\n"
EX = {
 "nameUpper": dict(model=dict(target="X", similar="K", order=["X","O","M"], extra="S", say="ex"), practice=dict(target="O", similar="Q", order=["T","O","Q"], extra="L", say="oh")),
 "nameLower": dict(model=dict(target="x", similar="k", order=["o","x","m"], extra="s", say="ex"), practice=dict(target="o", similar="a", order=["o","t","a"], extra="l", say="oh")),
 "sound":     dict(model=dict(target="z", similar="s", order=["m","z","t"], extra="l", keyword="zip"), practice=dict(target="v", similar="f", order=["v","o","s"], extra="k", keyword="van")),
 "digraph":   dict(model=dict(target="sh", similar="s", order=["m","sh","t"], extra="p", keyword="ship"), practice=dict(target="ch", similar="c", order=["s","p","ch"], extra="m", keyword="chin")),
 "firstSound":dict(model=dict(target="c", similar="g", order=["c","m","t"], extra="s", word="cup", pic="cup"), practice=dict(target="a", similar="e", order=["s","a","t"], extra="m", word="apple", pic="apple")),
 "wordPic":   dict(model=dict(text="pig", target="pig", similar="dog", order=["pig","fish","sun"], extra="hat", choiceType="pic"), practice=dict(text="sun", target="sun", similar="hat", order=["hat","sun","dog"], extra="ball", choiceType="pic")),
}
for t, d in EX.items():
    for ph, it in d.items(): it.update(id=f"{t}-{ph}", task=t)
ex = "/* The teacher-turn and practice items for each task (not scored). */\nAAC.EXAMPLES = {\n" + ",\n".join(f'  "{t}": {{\n    "model": {json.dumps(d["model"])},\n    "practice": {json.dumps(d["practice"])}\n  }}' for t, d in EX.items()) + "\n};\n"
out = head + dump("WARMUP_ITEMS", WARM) + ex + dump("ITEMS", items)
p = os.path.join(os.path.dirname(__file__), "..", "data", "items.js")
open(p, "w").write(out); print(len(items), "items")
