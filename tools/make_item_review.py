"""Makes the item review spreadsheet from the question list (data/books.js), one tab per skill.
Run from the project folder:  python3 tools/make_item_review.py out.xlsx   (needs node and openpyxl)"""
import json, subprocess, sys, openpyxl
from openpyxl.styles import Font, Alignment, PatternFill
JS = r'''global.window={AAC:{}};global.AAC=window.AAC;const A=AAC;global.document={};global.localStorage={getItem(){return null},setItem(){},removeItem(){}};
['./data/settings.js','./data/scripts.js','./data/stories.js','./data/words.js','./data/books.js','./js/check.js'].forEach(f=>require(f));try{require('./js/core.js')}catch(e){}
const out=[];A.BOOKS.forEach(b=>A.SKILLS.forEach(t=>b.pages.forEach((pg,n)=>{const it=A.itemFor(t,n,b.id);if(!it)return;const q=(/^"([^"]+)"/.exec(A.fill(A.TASKS[t].script,it))||['',''])[1];
out.push({story:b.title,n:n+1,sentence:pg.t,skill:A.TASKS[t].name,practice:it.teach?'yes':'no',question:q,key:it.key,about:t==='word'?it.text:t==='blend'?it.sounds:(it.tpic||it.key),order:it.order.join(' '),target:it.target})})));
console.log(JSON.stringify(out))'''
items = json.loads(subprocess.run(["node", "-e", JS], capture_output=True, text=True, check=True).stdout)
wb = openpyxl.Workbook(); ws = wb.active; ws.title = "Read me"
notes = ["Item review: every question in the prototype, one tab per skill.",
 "This file is made from the prototype's question list (data/books.js) with tools/make_item_review.py. To change a question, write in the review_note column; the list is changed and this file is made again.",
 "Every row has passed the automatic check: one right answer by sound, and the picture shown is the word that is asked about.",
 "Rhyming, first sounds, last sounds: the question is always about the thing in the story scene (scene_thing). A sentence whose thing has no good partner picture has no question for that skill, so some sentence numbers are missing on those tabs.",
 "Word reading, blending: the word asked about is something met earlier in the same story (usually the scene before), never the thing the scene has just shown. This is on purpose: the scene would give the answer away. So asked_about differs from scene_thing on those tabs.",
 "Practice rows (practice = yes) are optional warm-up questions. They are off unless the teacher turns them on, and never count."]
for k, t in enumerate(notes, 1):
    c = ws.cell(k, 1, t); c.font = Font(name="Arial", size=11, bold=(k == 1)); c.alignment = Alignment(wrap_text=True, vertical="top")
ws.column_dimensions["A"].width = 120
hdr = ["story", "sentence_no", "sentence", "scene_thing", "practice", "question", "question_shown_as", "what_is_shown", "choices_shown_as", "asked_about", "choices_left_to_right", "right_answer", "review_note"]
wid = [26, 12, 30, 12, 9, 52, 22, 48, 26, 16, 22, 13, 30]
for sk in ["Letter names", "Letter sounds", "Word reading", "Rhyming", "First sounds", "Last sounds", "Blending sounds"]:
    ws = wb.create_sheet(sk); ws.append(hdr)
    for c in ws[1]: c.font = Font(name="Arial", bold=True, color="FFFFFF"); c.fill = PatternFill("solid", fgColor="1C2541")
    for it in [x for x in items if x["skill"] == sk]:
        ab = it["about"]
        if sk in ("Letter names", "Letter sounds"): a, b, ch = "Picture", "Picture of %s (no written word)" % it["key"], "Letters"
        elif sk == "Word reading": a, b, ch = "Written word", 'The word "%s" written on a signpost (not said aloud)' % ab, "Pictures"
        elif sk == "Blending sounds": a, b, ch = "Nothing (heard only)", "Sounds said aloud: %s" % ab, "Pictures, each named aloud"
        else: a, b, ch = "Picture", "Picture of %s (word said aloud)" % ab, "Pictures, each named aloud"
        ws.append([it["story"], it["n"], it["sentence"], it["key"], it["practice"], it["question"], a, b, ch, ab, it["order"], it["target"], None])
    for r in ws.iter_rows(min_row=2):
        for c in r: c.font = Font(name="Arial", size=10)
    for k, w in enumerate(wid): ws.column_dimensions[openpyxl.utils.get_column_letter(k + 1)].width = w
    ws.freeze_panes = "A2"
wb.save(sys.argv[1] if len(sys.argv) > 1 else "item-review by skill.xlsx"); print(len(items), "rows")
