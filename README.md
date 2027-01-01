# Letter Isles · Острова букв

[Play in Ekza Space](https://space.ekza.io/space/1#game/letter-isles) · [Browse games](https://space.ekza.io/space/1#games) · [How to publish a game](https://docs.ekza.io/infrastructure/games)

Sail with Orbit Kitten between three islands. Choose **RU** for all 33 Russian letters or **EN** for all 26 English letters. The interface follows the chosen alphabet.

| Island | How to play |
| --- | --- |
| Alphabet · Азбука | Choose a letter or turn the page to see both cases, a picture and an example word. For Ъ, Ы and Ь look inside the word. |
| Match pairs · Найди пару | Find the lowercase partner for a capital letter. |
| Word hunt · Слова | Use a picture, word fragment and optional pronunciation to find the missing letter. |

Tap the speaker to hear a letter name and example when a matching local device voice is available. The light bulb reveals the answer. Practice rounds have five targets, favour unfamiliar letters and allow unlimited retries. There is no timer.

Choose **Map** to return to the islands. Use Space's **⋯** menu to leave the game. With a keyboard, use the arrows in Alphabet, 1–3 to pick an answer and Escape to return.

## Data and access

The game uses the regular sandbox and needs no account or special capabilities. It requests no microphone, chat, tracking or purchases. Art and type are bundled. Speech uses only installed voices reporting local service. A missing voice leaves the visual activities available.

The SDK saves a small snapshot after each new card, correct answer and preference change. Each letter earns one star per activity. The game remembers both alphabets, the last book pages, sound and language. An unfinished five-question round starts over on re-entry. Progress belongs to this browser and release. A new release, another device or cleared storage starts fresh. Standalone previews keep a separate local save.

## Build and verify

Use Node.js 24 and npm. The SDK and Vite run at build time.

```sh
npm ci
npm test
npm run build
```

Open `build/index.html` in a browser. Try a mistake, a hint and a full round. Switch languages, reopen the game and check both sets of stars.

- [Lesson data and progress](src/lessons.mjs) define the examples, spelling, rounds and save format.
- [Game controller](src/game.mjs) uses the [Space Game SDK](https://github.com/ekza-space/space-game-sdk/tree/v0.2.0) frame entry point.
- [Illustrations](src/pictures.mjs), [islands](src/islands.mjs), [sea](src/sea.mjs) and [Orbit Kitten](src/kitten.mjs) are drawn as SVG.

## Release

Run `npm run pack:game` to produce the immutable frame and its manifest under `published/releases/<releaseId>/`. Commit both with the corresponding source. Submit the pinned manifest to [space-games](https://github.com/ekza-space/space-games). Keep earlier releases intact. After catalog approval Space can open the world without a new client build.

## Credits

The game and artwork were created for Ekza. Orbit Kitten is an Ekza character. Third-party notices apply to [Nunito](https://github.com/google/fonts/tree/d50d12f162efc7bde4ce60f64b03949c56c9f317/ofl/nunito) under the [SIL Open Font License](assets/OFL.txt) and the [Game SDK](https://github.com/ekza-space/space-game-sdk/blob/v0.2.0/LICENSE) under MIT. Both notices are included in the HTML.
