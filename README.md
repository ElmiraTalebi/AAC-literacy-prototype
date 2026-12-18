# AAC literacy check: prototype

A working prototype of a literacy assessment for students who use augmentative and alternative communication (AAC). This version covers **letter identification and naming** and **letter-sound knowledge**.

It is for design walkthroughs with teachers and clinicians. It is **not validated and not ready for use with students**.

## Run it

Open `index.html` in a browser. There is nothing to install and no build step.

Results are saved in that browser only (local storage). Nothing is sent anywhere.

## How a sitting works

There is **one story on one screen** (`data/books.js`). It plays by itself, one sentence after another, and the picture changes as it goes. There are no pages to turn.

| Group | Skills | Choices |
|---|---|---|
| Letters and words | Letter names, letter sounds, word reading | Letters (pictures for word reading) |
| Sounds in words (phonological awareness) | Rhyming, first sounds, last sounds, blending sounds | Pictures only, so reading is not needed |

1. The teacher ticks the skills to ask about: **one skill, or several mixed**. With several, they take turns from sentence to sentence. The default is letter names and letter sounds going back and forth: each letter is asked one way in its own sentence and the other way two sentences later ("Remember the cat?"). The skills can be changed during the story.
2. The teacher sits next to the student and presses **Start the story**. The story begins without questions: it shows who Pip is, that it is Pig's birthday, the wagon, and the path with the presents, one thing at a time.
3. Every sentence is about one thing Pip meets on the path (a cat, a map, a ball). That word is marked in the sentence and the thing lights up. Then a question about that same word pops up under the picture, with three choices; for letter questions the word and its picture are shown next to them. The story waits for the answer.
4. The first 3 questions are **practice**: a hand shows the answer. The teacher then chooses: start the questions, practise again, or stop for today.
5. Every answer, right or wrong, takes Pip one stone closer to the party, and he picks up the very thing the question was about. A "Remember the ...?" answer adds a balloon to the party. Then the story goes on by itself.
6. **Pause** holds the story at any moment (the student can still touch the pictures). **Stop** ends for today and keeps every answer.
7. Other teacher controls: **With help**, **Unclear**, **No response** (shows the answer, saved as no response), **Skip**, **Fix** (the first answer is kept).
8. Buttons work with one quick tap. An optional **child lock** (off by default) makes teacher buttons need a half-second hold.

These choices come from the 15 December meeting with Andrea Barton-Hulsey and Slobodan Vucetic. The story, the questions and the wrong-answer choices are first drafts and need review.

## Where to change things

| To change | Edit |
|---|---|
| The story, and the question for each skill on each page | `data/books.js` (then run `node tools/check_books.js`) |
| What the teacher is told to say, skill names, help text | `data/scripts.js` |
| Backgrounds and pictures | `data/stories.js` |
| Number of choices, how long a sentence stays up, praise words, stickers, hold time, dwell and scan times | `data/settings.js` |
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
| One continuous story with 8 scored questions and 3 practice questions, seven skills | Working. Content is a first draft |
| The story plays by itself; questions pop up under the picture | Working |
| Engagement: characters that move all the time, a move and a sound for each picture when touched, words that light up as the sentence comes | Working |
| The reward is the story moving on: Pip is walking to Pig's birthday party along a path of stones. Every answer (right or wrong) sends him a star and he walks one stone closer, picking up a friend and presents on the way. The party is the ending | Working. "Calm" on the Profile page, or Animations and Selection sound off, tones it down |
| Touch, switch scanning (Space or Enter), dwell, teacher-recorded answers | Working |
| With help, unclear, no response, skip, fix, notes, pause with a reason | Working |
| One skill or several mixed, changeable during the story; pause and stop at any moment | Working |
| Child lock (optional, off by default) | Working. It does not stop the student leaving the browser; use Guided Access on an iPad for that |
| Results by skill, progress over time, CSV | Working, on one device |
| Printed book: teacher script with record form, answer strips, pages | Working (use the browser's Print) |
| Letter names, rhyme and word-reading questions read aloud | Browser's built-in voice |
| Single sounds (letter sounds, first and last sounds, blending) | Asked by the computer voice with stand-in spellings ("buh", "sss"), or said by the teacher from the script. Recorded audio is not included |
| Segmenting sounds, moving on to harder skills automatically | Not built |
| Eye-gaze hardware | Not integrated. A gaze device that moves the pointer works with dwell |

## Moving to a real backend later

All saving goes through `A.store.load()` and `A.store.save()` in `js/core.js`. Replace those two functions to send data to a database. Do this only with ethics approval and a host approved for student data.

## Credits

Fonts: Andika (letters), Fredoka (headings) and Atkinson Hyperlegible (text), all under the SIL Open Font License (see the licence files in `fonts/`). Pictures and story text are original to this project.
