# AAC literacy check: prototype

A working prototype of a literacy assessment for students who use augmentative and alternative communication (AAC). This version covers **letter identification and naming** and **letter-sound knowledge**.

It is for design walkthroughs with teachers and clinicians. It is **not validated and not ready for use with students**.

## Run it

Open `index.html` in a browser. There is nothing to install and no build step.

Results are saved in that browser only (local storage). Nothing is sent anywhere.

## Where to change things

| To change | Edit |
|---|---|
| Letters, answer choices, look-alike and sound-alike foils, item order | `data/items.js` (or the tables in `tools/make_items.py`, then run it) |
| What the teacher is told to say, task names, the nine skill areas, help text | `data/scripts.js` |
| Stories (7 pages each), backgrounds, pictures | `data/stories.js` |
| Number of choices, items per sitting, support and stop rules, dwell and scan times | `data/settings.js` |
| Colours, sizes, high-contrast theme, print layout | `css/styles.css` |
| Scoring and sequencing rules | `js/session.js` |
| The assessment screen and teacher controls | `js/ui-session.js` |
| Students, profile, skill areas, results, printable cards, help | `js/ui-pages.js` |
| Saving, sound, the sample student, CSV export | `js/core.js` |

### Add or change an item

Each item in `data/items.js` is one line:

```js
{"id": "nameUpper-B", "task": "nameUpper", "target": "B", "similar": "D", "order": ["B", "D", "K"], "extra": "R", "say": "bee"}
```

- `target` is the correct answer.
- `similar` is the look-alike (or sound-alike) wrong answer. Results report when a student chose it.
- `order` is the three choices from left to right. The printed strips use the same order.
- `extra` is the fourth choice if the teacher adds one.
- Items are given in the order they appear in the file.

### How scoring works

- **Independent**: correct on the first try.
- **With support**: after `supportAfterMisses` wrong answers in a row, the missed item is shown again with two choices after the teacher models. Correct then counts as "with support".
- **Not yet**: not correct.
- **Unclear / No response**: recorded by the teacher, never counted as wrong.
- A task stops for the day after `stopTaskAfterNotYet` "not yet" results in a row.

All of these numbers are in `data/settings.js`.

## What is real and what is a stand-in

| Feature | State |
|---|---|
| Touch, switch scanning (Space or Enter as the switch), dwell selection with a pointer | Working |
| Teacher-recorded answers, unclear, no response, notes, fixing an answer | Working |
| Model, practice, then scored items; support step; stop rule | Working |
| Story shell, plain display, high contrast, text size | Working |
| Save, pause, resume, "not a good time" | Working, on one device |
| Results by letter, error patterns, flags, CSV | Working |
| Printable strips and record sheet | Working (use the browser's Print) |
| Letter names and words read aloud | Browser's built-in voice |
| Letter sounds | Said by the teacher from the script. Recorded audio is not included yet |
| Progress across assessments | Real for new students; invented for the sample student "Sam" |
| Eye-gaze hardware | Not integrated. A gaze device that moves the pointer works with dwell |
| Head tracking, camera gesture recognition, device lock-down | Not included |
| The other skill areas | Not built. Three word-to-picture items are parked in `data/items.js` but not shown |

## Open questions for the literacy team

1. **Item order** is a placeholder (`s a t p i n ...`). It should follow the agreed scope and sequence.
2. **Sound-alike foils** in `tools/make_items.py` are first guesses and need review.
3. **Teacher-turn and practice items** use letters that are also tested later.
4. **Story shell and comparability**: items always appear on a clean card, but the story is still a change from a standard administration.
5. **Letter shapes**: choices use Andika, which has a single-storey a and g. Confirm this is the form wanted.

## Moving to a real backend later

All saving goes through `A.store.load()` and `A.store.save()` in `js/core.js`. Replace those two functions to send data to a database. Do this only with ethics approval and a host approved for student data.

## Credits

Fonts: Andika (letters), Fredoka (headings) and Atkinson Hyperlegible (text), all under the SIL Open Font License (see the licence files in `fonts/`). Pictures and story text are original to this project.
