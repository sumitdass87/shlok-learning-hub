# Changelog

## 2026-12-09 — Natural Hindi voice
- Every Hindi word on Numbers (0 to 20) and Things at home (20 objects) now plays a saved, natural-sounding clip (41 MP3s in assets/audio, about 480 KB), made with Microsoft's "Swara" neural Hindi voice via the free edge-tts tool. The site itself contacts no voice service; it only plays these files.
- Order when a word is spoken: saved clip, then a grown-up's own recording, then the tablet's voice.
- Odia: no natural Odia voice was available, so Odia words still use your Grown-ups recordings, or the tablet voice if none.
- To remake clips after changing a spelling: `python tools/make_audio.py --force` (see tools/make_audio.py). Note: edge-tts is an unofficial tool; fine for family use.

## 2026-12-09 — Things at home
- New "Things at home" page in the same format as Numbers: 20 everyday objects (cup, spoon, plate, chair, table, bed, door, window, book, shoe, hat, bag, ball, clock, key, bottle, toothbrush, umbrella, pencil, lamp), each with an original drawing, the English word, five language buttons, "All 5", and stars.
- Spanish and German words include "the" (el/la, der/die/das), since the gender belongs to the word.
- Grown-ups page: choose Numbers or Things at home when recording; "start stars again" now clears both pages. Hold-to-open made more reliable on touch screens.
- Behind the scenes: Numbers and Things at home share one page script (assets/js/word-page.js), so new sections are quicker to add.

## 2026-12-09 — Name and greeting
- Site is now called "Shlok's Learning Hub". Home page has a "Hello Shlok!" button that says the greeting aloud.

## 2026-12-09 — Numbers 0 to 20
- Home page with a big "Numbers" card and a small "For grown-ups" link.
- Numbers page: grid of 0 to 20, plus "One at a time" mode with Back and Next.
- Each number shows a big digit, the English word, and counting pictures (apples, balloons, fish, stars, flowers, balls) in rows of five.
- Tap a picture to count it aloud. Buttons for English, ଓଡ଼ିଆ, हिंदी, Español and Deutsch say the number; "All 5" says it in every language.
- A star for each number heard (kept in this browser only); a gentle celebration when all 21 are heard.
- For grown-ups page (press and hold to open): checks which voices the tablet has, lets a parent record their own voice for any number and language, and resets stars.
- Odia words to confirm with a native speaker: 0 ଶୂନ, 16 ଷୋହଳ, 19 ଉଣେଇଶି, 20 କୋଡ଼ିଏ.
