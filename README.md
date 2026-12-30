# Daybook

Something new every day: a story from history and culture, fun facts, and what happened on this day in past years.

No server, no build step: GitHub Pages serves the files as they are.

- `index.html`: the daily page (live from Wikipedia, CC BY-SA 4.0) and guitar practice.
- `thai/sentences.js`: the Thai sentence of the day, 100 sentences from 26 December 2026, easiest first, then again from the start. Add one at the end of `LINES`.
- `thai.html`, `thai/topics.js`: Thai for daily life, 26 topics with words and sentences, and a daily practice that repeats cards after 1, 3, 7, 16, 35 and 80 days. Progress stays on the device. Add a card with one line in `topics.js`.
- `thai.html#words`: basic vocabulary in groups (small words, everyday things such as house, kitchen and car, verbs) and a search over every word, with a verbs filter. Words are in `BASICS` in `topics.js`.
- `thai.html#a1`, `thai/a1.js`: the A1 tab, 16 “I can” goals with words and phrases, and `#check`, 30 questions over all of them (24 is a pass, best score kept on the device). Same line format as `topics.js`, which builds it.
- Practice shows the English and asks for the Thai in Latin letters, typed or built from word blocks. `compare` in `topics.js` decides what is right: it ignores tones and accepts common other spellings.
- `thai.html#exercise-<section>`: a mixed Thai and English exercise, open once every word of that section or topic has been practised. Answers are said or typed; `check` in `topics.js` decides what is right.
- `thai/synonyms.js`: the synonyms under each vocabulary word, with when to use them; the search finds them too. One line per word.
- `thai.html#letters`, `thai/letters.js`: learn to read. 19 lessons with four or five letters each, asked at least five times in a lesson (sound, pick, listen, write), then again after 1, 2, 4, 7, 14, 30 and 60 days; words made only of letters taught so far, drills for weak letters and look-alikes, and the tone rules. `#letters-build` puts a syllable together from start, vowel, end and mark (`VOW` holds the spelling patterns), with an exercise. Add a letter or word with one line in `LESSONS`.
- `thai/words.js`: the word by word under each Thai sentence; tapping a word lists the other sentences that use it, found automatically.
- `globe.html`, `globe/`: Time Machine and Live Earth (`globe.html#live`). Add a history event with one line in `globe/data.js`. Data sources and licences are in `globe/README.md`.
- `guess.html`, `guess/`: Where & when, the daily puzzle. 24 scenes in `guess/scenes.js`, shown in the order of `ORDER`, then again from the start. Add a scene there and its id to the end of `ORDER`.
- `guitar.html`, `guitar/`: the Guitar simulator. `ear.js` finds notes and chords in the sound, `sim.js` draws the guitar and answers.
- `riff/riff.js`: the Riff stage tab in guitar practice, with the amp simulator.
- `worlds.html`, `worlds/`: 3D worlds, behind a password. `worlds.html` is the door and the list; `worlds/washroom/` holds the Moonlit Washroom, `worlds/tide/` the Long Tide, `worlds/meadow/` the Quiet Green, `worlds/soi/` Soi Buakhao (each one script, no downloads). To add a world, add a card in `worlds.html`.
- `lib/fresh.js`: reloads a page once when a newer version is online, so phones do not keep showing an old copy.
- `lib/three.min.js`: three.js r188 (MIT), with the sky and effects add-ons.
