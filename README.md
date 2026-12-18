# AAC literacy check: prototype

A working prototype of a literacy assessment for students who use augmentative and alternative communication (AAC). This version covers **letter identification and naming** and **letter-sound knowledge**.

It is for design walkthroughs with teachers and clinicians. It is **not validated and not ready for use with students**.

## Run it

Open `index.html` in a browser. There is nothing to install and no build step.

Results are saved in that browser only (local storage). Nothing is sent anywhere.

## How a sitting works

Each skill has its own short story books (`data/books.js`). One book checks about 9 letters.

1. The teacher sits next to the student, holds the tablet and turns the pages. The student only touches the answer tiles.
2. The first 3 pages are **teaching pages**: the question pops up and a hand shows the answer. The teacher then chooses: start the questions, teach again, or stop for today.
3. On each story page the teacher reads the sentence. If a letter is marked, the teacher points to it and names it (or says its sound). Every letter is shown on two pages before it is asked.
4. **Ask** makes three letter tiles pop up on the story page, over the sentence, so the answer cannot be copied from the text.
5. Every answer gets a sticker and "Great try!", right or wrong. Then the story goes on.
6. **No response** shows the answer and moves on (saved as no response). **Fix** puts right a tile touched by accident; the first answer is kept.
7. With the **child lock** on, teacher buttons must be held for half a second.

These choices come from the 15 December meeting with Andrea Barton-Hulsey and Slobodan Vucetic. The stories are first drafts.

## Where to change things

| To change | Edit |
|---|---|
| The story books: sentences, pictures, which letter is shown or asked on each page | `data/books.js` (then run `node tools/check_books.js`) |
| Answer choices and look-alike or sound-alike foils for each letter | `data/items.js` (or the tables in `tools/make_items.py`, then run it) |
| What the teacher is told to say, help text | `data/scripts.js` |
| Backgrounds and pictures | `data/stories.js` |
| Number of choices, praise words, stickers, hold time, dwell and scan times | `data/settings.js` |
| Colours, sizes, high-contrast theme, print layout | `css/styles.css` |
| How a sitting is built and how answers are saved | `js/session.js` |
| The book screen and teacher controls | `js/ui-session.js` |
| Students, profile, books list, results, printed book, help | `js/ui-pages.js` |
| Saving, sound, the sample student, CSV export | `js/core.js` |

### How scoring works

- **Correct response**: the student chose the right tile.
- **Wrong response**: the student chose a wrong tile.
- **No clear response**: the teacher pressed Unclear or No response. Never counted as wrong.

Teaching pages are never scored.

## What is real and what is a stand-in

| Feature | State |
|---|---|
| Touch, switch scanning (Space or Enter as the switch), dwell selection with a pointer | Working |
| Teacher-recorded answers, unclear, no response, notes, fixing an answer | Working |
| Six story books; questions pop up on the story page | Working. Stories are first drafts |
| Three teaching pages (answer shown), then a teacher check, then scored questions | Working |
| Stickers and neutral praise for every answer; pictures that move when touched | Working |
| Child lock (hold to press teacher buttons) | Working. It does not stop the student leaving the browser; use Guided Access on an iPad for that |
| Story off, plain display, high contrast, text size | Working |
| Save, pause, resume, "not a good time" | Working, on one device |
| Results by letter, error patterns, flags, CSV | Working |
| Printed book: pages, teacher script with record form, answer strips | Working (use the browser's Print) |
| Letter names and words read aloud | Browser's built-in voice |
| Letter sounds | Said by the teacher from the script. Recorded audio is not included yet |
| Progress across assessments | Real for new students; invented for the sample student "Elmira" |
| Eye-gaze hardware | Not integrated. A gaze device that moves the pointer works with dwell |
| Head tracking, camera gesture recognition, device lock-down | Not included |
| Digraphs and first sounds | Items are still in `data/items.js`, but no book asks them yet |
| Phonological awareness, word decoding, other skill areas | Not built |

## Where each choice comes from

- **Letter order**: the UFLI Foundations scope and sequence (lowercase and sounds, Lessons 1-34; uppercase, Getting Ready Lessons C-J).
- **Three choices**: Andrea, 7 December meeting.
- **Story books, about 10 letters each, teaching pages, each letter shown twice before it is asked, choices popping up on the page, no answer copied from the text, show the answer after no response, child lock, teacher override**: 15 December meeting.
- **Sticker for every answer, hand that shows how, never showing right or wrong**: Slobodan's prototype.
- **Not from any source, kept because the tool cannot run without a value**: which letter is each target's look-alike or sound-alike, the rule for the unrelated third tile, the position of the correct tile, the teaching letters, the story texts, the praise words, the hold time, and the default scan speed. All need review.

## Moving to a real backend later

All saving goes through `A.store.load()` and `A.store.save()` in `js/core.js`. Replace those two functions to send data to a database. Do this only with ethics approval and a host approved for student data.

## Credits

Fonts: Andika (letters), Fredoka (headings) and Atkinson Hyperlegible (text), all under the SIL Open Font License (see the licence files in `fonts/`). Pictures and story text are original to this project.
