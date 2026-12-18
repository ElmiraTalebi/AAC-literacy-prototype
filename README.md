# AAC literacy check: prototype

A working prototype of a literacy assessment for students who use augmentative and alternative communication (AAC). This version covers **letter identification and naming** and **letter-sound knowledge**.

It is for design walkthroughs with teachers and clinicians. It is **not validated and not ready for use with students**.

## Run it

Open `index.html` in a browser. There is nothing to install and no build step.

Results are saved in that browser only (local storage). Nothing is sent anywhere.

## How a sitting works

There is **one story book** (`data/books.js`). Every story page can ask a question for each of seven skills, and the teacher picks the skill.

| Group | Skills | Choices |
|---|---|---|
| Letters and words | Letter names, letter sounds, word reading | Letters (pictures for word reading) |
| Sounds in words (phonological awareness) | Rhyming, first sounds, last sounds, blending sounds | Pictures only, so reading is not needed |

1. The teacher sits next to the student, holds the tablet and turns the pages. The student only touches the answer tiles.
2. The teacher starts one skill. The first 3 pages are **practice pages**: the question pops up and a hand shows the answer. They can be repeated. The teacher then chooses: start the questions, practise again, or stop for today.
3. On each story page the teacher reads the sentence, and the student can touch the pictures to make them move.
4. **Ask** makes three choices pop up on the story page. The picture stays; the sentence is covered.
5. Every answer gets a sticker and "Great try!", right or wrong. Then the story goes on.
6. Teacher controls: **With help**, **Unclear**, **No response** (shows the answer, saved as no response), **Skip**, **Fix** (the first answer is kept), **Pause**.
7. One skill per sitting is the default. **Flexible mode** (under More) lets the teacher ask about several skills on the same page.
8. With the **child lock** on, teacher buttons must be held for half a second.

These choices come from the 15 December meeting with Andrea Barton-Hulsey and Slobodan Vucetic. The story, the questions and the wrong-answer choices are first drafts and need review.

## Where to change things

| To change | Edit |
|---|---|
| The story, and the question for each skill on each page | `data/books.js` (then run `node tools/check_books.js`) |
| What the teacher is told to say, skill names, help text | `data/scripts.js` |
| Backgrounds and pictures | `data/stories.js` |
| Number of choices, praise words, stickers, hold time, dwell and scan times | `data/settings.js` |
| Colours, sizes, high-contrast theme, print layout | `css/styles.css` |
| How a sitting is built and how answers are saved | `js/session.js` |
| The book screen and teacher controls | `js/ui-session.js` |
| Students, profile, skills list, results, printed book, help | `js/ui-pages.js` |
| Saving, sound, the sample student, CSV export | `js/core.js` |

### How scoring works

- **Correct response**: the student chose the right tile. If the teacher pressed With help first, it is marked "with help".
- **Wrong response**: the student chose a wrong tile.
- **No clear response**: the teacher pressed Unclear or No response. Never counted as wrong.

Practice pages are never scored. Results are descriptive counts, not validated scores.

## What is real and what is a stand-in

| Feature | State |
|---|---|
| One story book with 8 question pages and 3 practice pages, seven skills | Working. Content is a first draft |
| Questions popping up on the story page; pictures that move when touched; stickers | Working |
| Touch, switch scanning (Space or Enter), dwell, teacher-recorded answers | Working |
| With help, unclear, no response, skip, fix, notes, pause with a reason | Working |
| Flexible mode (several skills on one page) | Working |
| Child lock | Working. It does not stop the student leaving the browser; use Guided Access on an iPad for that |
| Results by skill, progress over time, CSV | Working, on one device |
| Printed book: teacher script with record form, answer strips, pages | Working (use the browser's Print) |
| Letter names, rhyme and word-reading questions read aloud | Browser's built-in voice |
| Single sounds (letter sounds, first and last sounds, blending) | Said by the teacher from the script. Recorded audio is not included |
| Segmenting sounds, moving on to harder skills automatically | Not built |
| Eye-gaze hardware | Not integrated. A gaze device that moves the pointer works with dwell |

## Moving to a real backend later

All saving goes through `A.store.load()` and `A.store.save()` in `js/core.js`. Replace those two functions to send data to a database. Do this only with ethics approval and a host approved for student data.

## Credits

Fonts: Andika (letters), Fredoka (headings) and Atkinson Hyperlegible (text), all under the SIL Open Font License (see the licence files in `fonts/`). Pictures and story text are original to this project.
