# Rolling Blackout

A short comic point-and-click adventure in the spirit of Monkey Island, Broken Sword and Leisure Suit Larry. You wake up with a hangover and want one joint, and you own absolutely none of it. Six chapters and twenty rooms later, you are robbing a police station for two aliens.

In English, Spanish, French, Brazilian Portuguese and German.

Humour for adults: drugs, a condom and a closed door. Nothing explicit.

![The main menu](docs/screenshots/menu.png)

## The chapters

| | |
| --- | --- |
| **1. Smoking Big Doinks.** Weed, papers, a filter and fire. You have none of them.<br>![Chapter 1](docs/screenshots/chapter-1.png) | **2. Slimy, Yet Satisfying.** You need a kebab. You have a lentil and a karaoke token.<br>![Chapter 2](docs/screenshots/chapter-2.png) |
| **3. Reliving the Past.** Walk the dog, find a mint, and ring the right buzzer.<br>![Chapter 3](docs/screenshots/chapter-3.png) | **4. Get a Life.** You are late, and you have no idea where you work.<br>![Chapter 4](docs/screenshots/chapter-4.png) |
| **5. Lights Out.** The whole city is dark, and everyone you like is stuck somewhere in it.<br>![Chapter 5](docs/screenshots/chapter-5.png) | **6. Take Me to Your Dealer.** Two aliens want the strongest weed on Earth, and you know a guy.<br>![Chapter 6](docs/screenshots/chapter-6.png) |

## Play

The game is plain HTML, CSS and JavaScript, with nothing to install or build. Browsers only load JavaScript modules from a web server, so double-clicking `index.html` won't work. With Python 3:

```bash
npm start
```

Then open <http://localhost:8437>. Ctrl+C stops the server, and so does `npm stop` from another terminal.

If you would rather not install Node or Python, [Docker](https://docs.docker.com/get-started/get-docker/) is enough. From the root of the repository, build the game once and run it:

```bash
docker build -t rolling-blackout .
docker run --rm -p 8437:80 rolling-blackout
```

It opens at the same address, and Ctrl+C stops it. After updating the code, build it again.

To put it online, any static host works, including GitHub Pages served from the root of the repository.

| To | Do this |
| --- | --- |
| Use something | Click it |
| Look at something | Right-click it, or press **Look** and click it |
| Use an item | Click it in your pockets, then click what to use it on |
| Hurry | Click a door twice |
| Skip a line | Click, or press Enter, Space or Escape |
| Get a hint | Press **Think** |
| Annoy everyone | Press **Sing** or **Smoke** |
| Read the controls, pause, mute the sound, or go to the main menu | Open the menu in the top right corner |

### On a phone

The game also runs in a phone's browser, with nothing to install. Held upright, the phone shows part of the room: swipe sideways to see the rest. Turned on its side, it shows the whole room. Tap something to use it, or press **Look** and then tap it to examine it.

To play on your phone while the game runs on your computer, connect both to the same Wi-Fi and open `http://<your computer's IP address>:8437` on the phone. Progress stays on each device.

<img src="docs/screenshots/phone.png" alt="The kebab shop on a phone held upright" height="480">

### Saves and debug mode

Progress is saved in the browser. A chapter can be picked in the menu once you have reached it: the first click shows it, the second one starts it. If that would lose your progress, the button asks first. The game starts in the browser's language, and the menu has the others.

To open every chapter at once, run `npm run debug` instead and go to <http://localhost:8437/?debug>. `?debug` works on any copy of the game, and the saved game is the same one.

## How the code is organised

```
index.html          the page
css/style.css       layout, and the animations of the characters
css/fonts/          the three fonts, and their licence
js/main.js          starts the game and connects the mouse, keyboard and buttons
js/menu.js          the main menu, and how each chapter opens
js/engine/          saved game, speech, walking, pockets, sound, drawing the screen
js/art/             the cast, the animals, the items and the shapes they are drawn with
js/rooms/           one file per room: its drawing, and everything you can click in it
js/story/           one file per chapter: its conversations and scenes
js/languages/       one file per translation
tests/              see below
```

Three things to know before changing something:

- **The story is a set of flags.** `S.f` in `js/engine/state.js` records everything that has happened, such as `S.f.tie`. Drawings, lines and puzzles all read it, so setting a flag and calling `draw()` updates the screen. Call `stand()` too if the player looks different.
- **There are no image or sound files.** Drawings are SVG written with five short helpers (`R`, `P`, `L`, `E`, `T`, in `js/art/shapes.js`), `js/engine/pixels.js` gives the rooms their old-school pixels (the letters on signs stay smooth), and sound is synthesised in `js/engine/audio.js`.
- **Chapters 4, 5 and 6 change old things.** `things4`, `things5` and `things6`, in those chapters' files, replace what a thing from `js/rooms/` says or does.

A thing in a room looks like this:

```js
plant: {
  n: 'a dead plant',                          // its name
  x: 240,                                     // where the player stands to use it
  look: 'It was basil. Honestly.',            // a line, or a function
  use: () => me('Too late.'),                 // a click
  on: { water: () => me('Far too late.') },   // using an item on it
},
```

To appear, it also needs a `hotspot('plant', ...)` in the room's drawing.

## Languages

The code is written in English. Each file in `js/languages/` is a list of `'English text': 'translation'`, with the English exactly as it stands in the code.

- **New or changed text:** write it in English where it belongs, then add or update it in every language file. `npm test` names most of the texts you forgot. A forgotten text shows in English.
- **Text with a changing part:** pass a list, `me(['I still need {0}.', what])`. The translation keeps the `{0}`.
- **New language:** copy a file in `js/languages/`, translate it, and add the language to `LANGUAGES` in `js/engine/language.js`.

## Tests

```bash
npm test
```

This needs Node 22.15 or later and takes about 20 seconds. It checks five things:

- `tests/dead-ends.js` visits every situation a player can reach and fails if any of them can't reach the end of the chapter. Run it after changing a puzzle.
- `tests/walk.js` fails if the player's feet slide while walking.
- `tests/saves.js` fails if a save with an unknown room or item blocks the game, or if a slow language file replaces the one picked last.
- `tests/pause.js` fails if a pause doesn't hold the timers, or if they start over after it.
- `tests/music.js` fails if a room has no song, a part is incomplete, or a solo clashes with its chord.
- `tests/languages.js` compares the translations with the texts in the code.

`tests/playthrough.js` plays the whole game through real clicks, in the language chosen in the menu. It runs in the browser console on the game's page, and replaces your saved game:

```js
(await import('/tests/playthrough.js')).default()
```

## License

The game is under the [MIT License](LICENSE). The fonts in `css/fonts/` are by other people and keep their own licence, the [SIL Open Font License](css/fonts/OFL.txt).
