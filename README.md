# Letter Isles · Острова букв

[Play in Ekza Space](https://space.ekza.io/space/1#game/letter-isles) · [Browse games](https://space.ekza.io/space/1#games) · [How to publish a game](https://docs.ekza.io/infrastructure/games)

Sail with Orbit Kitten between three islands. Choose **А–Я** for 33 Russian letters or **A–Z** for 26 English letters. Instructions follow Space’s interface language (English, Russian, or Simplified Chinese). The picture words and speaker follow the alphabet. A child can study English with Russian prompts or learn Russian with English prompts.

| Island | How to play |
| --- | --- |
| Alphabet · Учим буквы | Choose a letter or turn the page to see both cases, a picture and an example word. For Ъ, Ы and Ь look inside the word. |
| Match pairs · Найди пару | Find the lowercase partner for a capital letter. |
| Word hunt · Слова | Use a picture, word fragment and optional pronunciation to find the missing letter. |

Choose a letter in the book and tap **Practice**. Each lesson follows that one letter through four tasks. Match cases, find a pictured word containing the letter, fill a gap, then build the word using tiles. Each tile can be used once. Use **Hint** to highlight the next tile, or type the word with a keyboard.

A dot marks a lesson in progress and a star marks a finished one. Looking at the card alone does not complete the lesson. Tap Orbit Kitten’s bubble to continue the next unfinished step. After the last task, **Finish** opens the next card. Replaying a lesson keeps its star.

Tap the speaker to hear a letter name and example when a matching local device voice is available. The light bulb reveals the answer. Practice rounds have five targets, favour unfamiliar letters and allow unlimited retries. There is no timer.

Choose **Map** to return to the islands. Use Space's **⋯** menu to leave the game. With a keyboard, use the arrows in Alphabet, 1–3 to pick an answer and Escape to return.

## Data and access

Play from [Ekza Kids](https://space.ekza.io/space/1#kids/letters) or the Games catalog. The two entrances share the same reviewed game. Guests keep progress on this device. Space can copy guest progress into a signed-in profile after confirmation. A standalone preview has its own local save.

The [SDK](https://github.com/ekza-space/space-game-sdk/tree/v0.3.0) carries a checkpoint and a short summary to Space over the frame's private message channel. The [course declaration](app.json) requests access to this app’s own saves, progress and practice records. Space handles authentication, cloud storage and conflicts between devices. The game has no account token or database credentials. It requests no microphone, chat, tracking or purchases. Art and type are bundled. Speech uses only installed voices reporting local service. A missing voice leaves the visual activities available.

The version 1 snapshot retains both alphabets, their last book pages, sound, card stars and the next unfinished task for each letter. The game accepts earlier card-only saves and version 1.1.1 checkpoints. Mixed practice remembers the next question and choices independently for each mode and alphabet. A new round starts when all five questions are answered.

[Checkpoint logic](src/checkpoint.mjs) counts the 33 Russian and 26 English letters as 59 lessons. Solving all four tasks earns one lesson star. The final correct answer records a practice attempt with a fresh ID. Russian lessons use alphabet positions `ru-01` to `ru-33`, including `ru-07` for Ё. English lessons use `en-a` to `en-z`. Replaying a letter creates another attempt while keeping its single star. Restoring a checkpoint, browsing cards and playing mixed games never add attempts.

## Build and verify

Use Node.js 24 and npm. The SDK and Vite run at build time.

```sh
npm ci
npm test
npm run build
```

Open `build/index.html` in a browser. Try a mistake, a hint and a full round. Switch languages, reopen the game and check both sets of stars.

- [Lesson data and progress](src/lessons.mjs) define the examples, spelling, rounds and save format.
- [Game controller](src/game.mjs) uses the [Space Game SDK](https://github.com/ekza-space/space-game-sdk/tree/v0.3.0) frame entry point.
- [Illustrations](src/pictures.mjs), [islands](src/islands.mjs), [sea](src/sea.mjs) and [Orbit Kitten](src/kitten.mjs) are drawn as SVG.

## Release

Run `npm run pack:game` to produce the immutable frame and its manifest under `published/releases/<releaseId>/`. Commit both with the corresponding source. Submit the pinned manifest and `--app ../letter-isles/app.json` to [space-games](https://github.com/ekza-space/space-games#learning-apps-pilot) on every update. The reviewer must approve the new release and its permissions. Keep earlier releases intact. After catalog approval Space can open the world without a new client build.

## Credits

The game and artwork were created for Ekza. Orbit Kitten is an Ekza character. Third-party notices apply to [Nunito](https://github.com/google/fonts/tree/d50d12f162efc7bde4ce60f64b03949c56c9f317/ofl/nunito) under the [SIL Open Font License](assets/OFL.txt) and the [Game SDK](https://github.com/ekza-space/space-game-sdk/blob/v0.3.0/LICENSE) under MIT. Both notices are included in the HTML.
