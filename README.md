# The Bellfounder’s Debt

[**Play free**](https://nearbycoder.github.io/the-bellfounders-debt/play/) · [Foundry score](https://nearbycoder.github.io/the-bellfounders-debt/) · [48-second trailer](https://nearbycoder.github.io/the-bellfounders-debt/media/trailer-720.mp4) · [English captions](site/media/trailer.vtt)

[![Iona faces a bronze creditor in the Court of Hours](site/media/cover.webp)](https://nearbycoder.github.io/the-bellfounders-debt/play/)

The city borrowed a single shift to build a flood wall. Forty years later the court still collects it every morning.

Take up Iona’s tuning fork. Catch a giant’s hammer, return the blow and cast its rhythm into a bell that fights beside you. Build a four-voice choir, climb to the roof and play the song that calls the general strike.

A single-player rhythm action RPG for the browser. The rules and progression run in **Blood compiled to WebAssembly**. Play with a keyboard, mouse, touch or standard gamepad. No account or install is required.

## Your first duel

1. Start with **Enter the court**. Choose **Hear the charge** first for the voiced prologue.
2. Start on Middle. Watch the two gold points close in on the diamond. Press and hold when they reach the bright strip. Release when they meet again, one beat later.
3. Move to the marked ring for the next hammer. Stepping away dodges a blow. A second mistimed attempt on the same hammer jams the fork.
4. Cast **Anvil** for free after the Usher. Choose a beat and listen to the resulting loop. The bell strikes on its own in your very next fight.

An early challenge is to win three seals from the Usher. Avoid wounds, miss no blows and make at least half your catches perfect. Five perfect catches and four full returns can finish the first duel. Use the 22 metal from that performance to temper Anvil for 14 and try the Fang engraving.

| Action | Keyboard | Mouse or touch | Standard gamepad |
| --- | --- | --- | --- |
| Pick a ring | 1, 2, 3 or arrows / WASD | Inner, Middle, Outer | D-pad, left stick or bumpers |
| Catch and return | Hold Space or J, then release | Hold the fork or fighting floor, then release | Hold A or RT, then release |
| Move through menus | Tab, arrows or WASD | Scroll and select | D-pad, stick or bumpers |
| Select | Enter or Space | Click or tap | A |
| Pause or back | Escape or P | Pause or back button | Menu or B |
| Retry when offered | R | Retry button | X |
| Mute | M | Sound button | View / Select |

Step to the shield for a **sweep**. Tap the first blow of a **pair**, then catch again a beat later. Hold a violet **seal** for two beats. The closing song waits for each note.

Settings include three timing windows, 60–110% speed, audio lead and tap calibration, automatic steps, infinite life, separate volume controls, captions throughout, reduced motion and vibration. On supported devices, count one, two or three pulses for the target ring. Longer pulses indicate a sweep. **Light** mode uses pre-rendered poses and Canvas 2D for machines without WebGL 2.

## A choir you can carry

* Each of the first four creditors holds a different phrase of the workers’ song. The captured blow pays for casting. Place bells on the same beat for chords or stagger them for echoes and guards.
* Perfect catches, full releases and safe sweeps on a bell’s beat earn Unison marks. A full peal deals extra damage and earns metal. The workshop previews the opponent’s opening eight beats. Save three arrangements in the scorebook after casting two bells.
* Temper each bell through five levels. Each level provides two metal per minute. The forge holds up to 48 metal between visits. Level two unlocks a second engraving. Inlay a level-five bell to let it answer its signature move with an extra strike.
* The story ends on the roof. There is also a Double Time encore, a choice of four charters, six remixed Night Court fights and three further fork tunings. Clear all six districts for **The Last Appeal**, a six-fight anniversary run with one life bar, crew votes and an epilogue.

All 18 encounters can be won with free casts alone. The choir can reduce a creditor to one point of armor. You deliver the final blow.

![Gameplay during a sweep](site/media/sweep.webp)

## Run a local copy

The complete static build is checked into [site](site). With a current Node.js installation, run the following from the repository root.

```sh
node scripts/serve.mjs
```

Open [the foundry](http://127.0.0.1:4177/the-bellfounders-debt/) or [the game](http://127.0.0.1:4177/the-bellfounders-debt/play/). Use HTTP so the browser can fetch WebAssembly, textures and audio. Set `PORT` to change the port.

Progress, the live duel and preferences stay in the current origin’s local storage under `the-bellfounders-debt.v1`. A reload offers to resume with a count-in. If you paused during a catch, hold the fork again during that count. Storage can be disabled, in which case progress lasts until you leave the page. The game pauses on blur. If another tab writes a newer save, the older tab stops writing and offers to reload.

## Build and test

Use Node.js 22.12 or newer, npm, Bash and [Blood](https://blood-lang.org/) 0.0.28. Set `BLOOD` to the absolute path of the compiler if it is installed elsewhere. The wrapper checks `~/.blood/toolchains/v0.0.28/blood` and then the executable on PATH. Its database, home, temporary files and compiler cache are local to the checkout.

```sh
npm ci
npm run check
npm run build
npm test
```

The build compiles [court](court) as a release cdylib for `wasm32-unknown-unknown`, generates the host’s state layout from [lib.blood](court/lib.blood), bundles [src/game.js](src/game.js) and [src/score.js](src/score.js), and copies local fonts and notices. The generated files live in [site/play](site/play), [site/fonts](site/fonts) and [site/score.js](site/score.js).

To regenerate the Light renderer’s atlases, the court portraits and the bell renders after changing a model, install the Playwright Chromium browser and run `npm run bake`. The baker uses local WebGL 2 via SwiftShader. The checked-in paintings and recordings need no generation service, API keys or private source files.

```sh
npx playwright install chromium firefox webkit
npm run qa
npm run qa:site
npm run qa:access
npm run qa:campaign
```

See [QA and full playthroughs](docs/qa.md) for the full festival run, controller, touch and alternate browser checks. [Production notes](docs/production.md) describe the scoring clock, rendering, sound and trailer.

## Reuse

[MIT code](LICENSE) · [CC BY 4.0 original media and third-party notices](CREDITS.md) · [Support nearbycoder](https://buymeacoffee.com/nearbycoder)
