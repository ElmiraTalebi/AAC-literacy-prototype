# AAC literacy check: prototype

A working prototype of a literacy assessment for students who use augmentative and alternative communication (AAC). This version covers **letter identification and naming** and **letter-sound knowledge**.

It is for design walkthroughs with teachers and clinicians. It is **not validated and not ready for use with students**.

## Run it

Open `index.html` in a browser. There is nothing to install and no build step.

Results are saved in that browser only (local storage). Nothing is sent anywhere.

## How a sitting works

There are **three short stories** (`data/books.js`): *Pip and the birthday party*, *Mo goes to the beach*, *Dot and the queen*. Together they ask about all 26 letters (8 + 9 + 9), so a letter check is spread over several short sittings. Each story is one continuous scene on one screen. It plays by itself, one sentence after another, and **the characters act out each sentence**: the cat walks to the map and taps it, Mo hops on the rock, the bell wiggles. There are no pages to turn.

| Group | Skills | Choices |
|---|---|---|
| Letters and words | Letter names, letter sounds, word reading | Letters (pictures for word reading) |
| Sounds in words (phonological awareness) | Rhyming, first sounds, last sounds, blending sounds | Pictures only, so reading is not needed |

1. The teacher picks a story and ticks the skills to ask about: **one skill, or several mixed**. With several, they take turns from sentence to sentence. The default is letter names and letter sounds going back and forth: each letter is asked one way in its own sentence and the other way two sentences later ("Remember the cat?"). The skills can be changed during the story.
2. **The teacher moves the story on** (teacher-guided, the default): **Ask the question** when the student is ready, **Next** to go on, **Back** for the sentence before (an answer already given is kept and not asked again), **Read again** to repeat a sentence. Nothing moves on by itself. **Automatic** can be chosen instead: the story then plays by itself and a question pops up after each sentence. **Hide** closes the teacher panel (student view): only the story, the question and the choices are left, with two small arrows and a Teacher handle that must be held to open the panel.
2a. The teacher sits next to the student and presses **Start the story**. The story begins without questions: it shows who the hero is, who the friend is, that there is a party, the wagon, and the road, one thing at a time.
3. The picture stays calm: the hero and the wagon, and **one thing ahead on the road**, the thing the sentence is about (a cat, a map, a ball). A question about that same thing pops up under the picture, with three choices. The thing itself comes down from the picture to sit next to the choices (the sun leaves the sky, the cat leaves the road) and goes back after the answer, so there is never a second copy of it. While a question is up, nothing in the picture moves.
4. The first 3 questions are **practice**: a hand shows the answer. The teacher then chooses: start the questions, practise again, or stop for today.
5. Every answer, right or wrong, makes the road roll by: the hero reaches the thing. It goes into the wagon, hops in as a friend, is put on (a hat, a wig), or stays behind (the van zooms away). A "Remember the ...?" answer ties a balloon to the wagon. Then the story goes on by itself. The party appears when the hero arrives.
6. **Pause** holds the story at any moment (the student can still touch the pictures). **Stop** ends for today and keeps every answer.
7. Other teacher controls: **With help**, **Unclear**, **No response** (shows the answer, saved as no response), **Skip**, **Fix** (the first answer is kept).
8. Buttons work with one quick tap. An optional **child lock** (off by default) makes teacher buttons need a half-second hold.

These choices come from the 15 December meeting with Andrea Barton-Hulsey and Slobodan Vucetic. The story, the questions and the wrong-answer choices are first drafts and need review.

## Changes after the advisor's review (21 December)

- **Assess page in working order:** 1. choose a skill, 2. choose a story, 3. start. One skill per assessment is the default. Practice questions, automatic play, mixing skills and paper-based recording are under **Options**.
- **Practice is off by default.** The teacher can turn on 1 to 3 warm-up questions. They look like real questions, do not count, show no pointing hand, and can be skipped with **Skip practice**.
- **Pick, then give.** A touch only picks a choice. It counts when the child gives it to the hero (second tap on the hero's box, or drag). Set `confirm: false` in a profile for one-touch answers. Switch scanning, dwell and teacher-recorded answers are unchanged.
- **Questions belong to the scene.** Rhyming, first-sound and last-sound questions are always about the thing in the scene; where that thing has no good partner picture there is no question for that skill. Word-reading and blending questions ask about something met earlier in the same story, never the thing just shown.
- **Narration:** the question, a pause, then each choice with a pause. Saying it again repeats all of it.
- **Shorter beginning** (3 sentences), sounds when a thing joins the wagon, a jump sound, and "Ouch! It is hot!" at the pot.
- **Names:** the tab is **Print materials**; answering on paper is **record a paper-based assessment** (under Options).
- `tools/` note: the item review spreadsheet is made from `data/books.js`, which stays the single source of the questions.

## How the questions are kept valid

- **Every question is checked by sound, not by spelling.** `data/words.js` lists how each picture word is said. `js/check.js` checks every question against it: exactly one right answer, no wrong choice that is also right, the picture shown is the word that is asked about, no practice answer asked again as a scored question in the same story, and no answer right twice in one story and skill. Run `node tools/check_books.js` after every change. The app runs the same check and **does not let a story with problems be started**.
- **Item review page** (Help, "Open item review"): every question of every story with its pictures, sounds, right answer and check result, on screen and as a CSV. A reviewer marks each one approved, needs revision or rejected. The screen, the printed book and this page all read the same question definitions.
- **No written clue on scored letter questions.** In practice the picture and its written word are shown ("cat"). In scored letter-name and letter-sound questions only the picture is shown, so the first letter cannot be matched by eye. The word is still said aloud.
- **The place of the right answer has no pattern.** Left, middle and right come up about equally often per story and skill, never three times running, and a question always looks the same on screen and on paper. The order shown is saved with each answer, and the Results page warns when most answers were in one place.
- **With switch scanning, Space and Enter only pick the lit choice.** They never press a teacher button, also with the child lock on.

These rules catch errors of form. Whether a word, picture or wrong choice is right for a child still needs the literacy team.

## Where to change things

| To change | Edit |
|---|---|
| The stories, how the characters act out each sentence (`act`), and the question for each skill | `data/books.js` (then run `node tools/check_books.js`). To add a story, copy one and change it |
| How each picture word is said (used by the content check) | `data/words.js` |
| The rules of the content check | `js/check.js` |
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
| Three stories (8, 9 and 9 scored sentences, 3 practice questions each), seven skills, all 26 letters | Working. Content is a first draft |
| Characters act out each sentence (walk to a thing, tap it, hop, spin), and each thing comes into the picture its own way (walks, rolls, drops in) | Working. Off when Animations is off |
| Teacher-guided mode (Ask the question, Next, Back, Read again) and Automatic mode | Working. Teacher-guided is the default |
| Student view: teacher panel hidden behind a hold-to-open handle | Working |
| Engagement: characters that move all the time, a move and a sound for each picture when touched, words that light up as the sentence comes | Working |
| The reward is the story moving on: the hero is on the way to a friend's party. Every answer (right or wrong) sends the hero a star and the road rolls on to the next thing, picking up friends and presents on the way. The party is the ending | Working. "Calm" on the Profile page, or Animations and Selection sound off, tones it down |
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

## How each question is asked, and which existing tools it follows

| Skill | How it is asked here | Follows |
|---|---|---|
| Letter names | The name is said; choose 1 of 3 letters | Andrea (7 and 15 Dec) |
| Letter sounds | The sound is said; choose 1 of 3 letters | Light and McNaughton's letter-sound task (theirs has 4 choices) |
| Rhyming | "Which one rhymes with cat?" The cat is shown; 3 pictures, each named aloud | PALS-K, ATLAS-PA |
| First sounds | "Which one starts with the same sound as cat?" The cat is shown; 3 pictures, each named | CTOPP-2 Sound Matching, PALS-K, ROAR |
| Last sounds | "Which one ends with the same sound as cat?" Same layout | CTOPP-2 Sound Matching, ROAR |
| Blending | The sounds are said one by one; choose the picture | CTOPP-2 Blending Words (spoken answer there), Light and McNaughton (picture answer) |
| Word reading | A written word on a signpost; choose its picture, not named aloud. Wrong answers share a sound with it | Light and McNaughton's single-word decoding task |

**The right answer is never the thing the story has just shown.** For rhyming, first and last sounds, blending and word reading, the answer is a different thing, so a child cannot answer by picking what the sentence was about.

From ATLAS-PA: the choices are named one at a time while each lights up, nothing else moves while a question is up, practice comes with corrective feedback, and no speech is needed.

## Moving to a real backend later

All saving goes through `A.store.load()` and `A.store.save()` in `js/core.js`. Replace those two functions to send data to a database. Do this only with ethics approval and a host approved for student data.

## Credits

Fonts: Andika (letters), Fredoka (headings) and Atkinson Hyperlegible (text), all under the SIL Open Font License (see the licence files in `fonts/`). Pictures and story text are original to this project.
