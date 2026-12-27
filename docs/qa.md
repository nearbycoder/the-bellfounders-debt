# Release checks

## Replaying the tests

Start from the repository root. The [build instructions](../README.md#build-and-test) cover Node, Blood and the three Playwright engines. On Linux, the browsers need their native libraries. For WPE WebKit this includes GStreamer's audio sink, MP4 demuxer and H.264/AAC decoders. Set `WEBKIT_PATH` only if using a custom Playwright WebKit executable.

```sh
npm ci
npm run check
npm run build
npm test
npm run qa
npm run qa:access
npm run qa:site
BROWSER=firefox npm run qa:site
BROWSER=webkit npm run qa:site
```

* `npm test` runs 25 Blood tests and 15 Node tests. The Node tests load the same WebAssembly that ships in the game. They cover the campaign, a no-tempering route through all 18 fights, three rooftop performances, five crew votes, defeat, retry, corrupt and superseded saves, offline yield, media, captions and the 754 packed stage and character frames. Holding the right lane and pressing the fork every 80 ms jams it against all six day opponents.
* `npm run qa` exercises keyboard, mouse, touch and standard gamepad controls, including menus. It also covers blocked storage, two-tab conflicts, vibration requests, disconnection, focus loss, calibration and layout. The Chromium graphics test explicitly opts into SwiftShader, loses the WebGL context, resumes in Light mode and wins the fight. The Firefox test disables WebGL. The WebKit test uses mobile touch input.
* `npm run qa:access` runs axe-core on the site, title, guide, settings, windup, held parry, pause, report, dialogue, casting, choir and court. It repeats the sequence with touch at 390 × 844 and keyboard at 1280 × 720.
* `npm run qa:site` checks 17 sizes from 320 × 568 to 2560 × 1080. At desktop, phone portrait and phone landscape it plays the score, reveals the hidden chime, opens the gallery, switches voices and control guides, tests mute and follows Play. When H.264/AAC is available, it also plays and seeks the film, checks the caption track and verifies that a viewer can turn captions off and have that choice survive reopening.

Use `SHOTS=.cache/screens` to save browser captures in the tests that support them. Set `GAME_BASE` to an absolute site root ending in a slash to run browser checks against a deployment. The local server also mounts the game under the repository name to catch broken relative URLs.

## From a blank save to breakfast

[The browser player](../tests/player.mjs) watches the same ring marker, timing strip and control states as the player. It drives real-time browser input and waits through the game's transitions. [The campaign](../tests/campaign.mjs) starts with an empty browser profile. It cannot change Blood state, unlock content or move the clock. Its saved checkpoints come from normal browser storage.

```sh
PACED=1 FESTIVAL=1 PANELS=1 CHECKPOINTS=.cache/test-saves npm run qa:campaign
npm run qa:late
CONTROL=touch FESTIVAL=1 PANELS=1 npm run qa:campaign
CONTROL=pad BOOK=1 npm run qa:campaign
BROWSER=firefox CONTROL=mouse PACED=1 PRACTICE=1 PANELS=1 npm run qa:campaign
```

The default route goes through Double Time. `NIGHT=1` continues through six rematches. `FESTIVAL=1` includes those rematches, a level-five inlay and the anniversary run. `BOOK=1` adds a save, edit, cancel and recall in the scorebook. `PACED=1` gives the prologue and testimony time to play and listens to each arrangement. `PRACTICE=1` deliberately varies reaction delays and often makes short returns. This route can lose, especially in the encore. Timing, browser load and optional screenshots can affect results.

The later layout test reopens the checkpoints from the first command. It covers 16 screens at seven sizes, with 32 additional axe scans. The checkpoints are never distributed with the game.

## Recorded runs

Times below are elapsed times from a ready title screen in individual automated runs on Linux. They include menus, two real reloads for the full run, and any retries. They are examples of different routes, not estimates of a typical human completion time.

| Input and route | Story ending | Encore cleared | Night Court cleared | Festival epilogue |
| --- | ---: | ---: | ---: | ---: |
| Chromium keyboard, full dialogue and choir previews | 5m 12s | 5m 53s | 8m 44s | 11m 43s |
| Firefox mouse, WebGL off, uneven responses and retries | 7m 48s | 9m 29s | — | — |
| Chromium portrait touch, quick menus | 2m 36s | 3m 08s | 5m 48s | 7m 55s |
| Chromium standard pad simulation, quick menus and scorebook | 2m 50s | 3m 21s | — | — |

* The paced keyboard route beat the Usher in 12.6 seconds of active play. Five perfect catches, four full returns, no damage and no misses earned three seals, 4,649 points and 22 metal. Anvil was cast and tempered immediately. The anniversary ended on 141,103 points, 20 peals and six life remaining.
* The mouse route read the guide, jammed the fork, missed a hammer, paused and restarted. It lost twice to the Assayer and twice to Double Time before winning both with Standard timing. A separate check of the Assayer from an earned checkpoint used the same extra delays with Relaxed timing and won on the first try.
* The touch route used Chrome DevTools Protocol touch starts and ends for held parries with a 390 × 844 mobile viewport. It reached the anniversary breakfast with 131,777 points, 16 peals and six life left. It reopened the save after casting the second bell and after the third anniversary round.
* The pad route supplied the browser's standard button and axis interface and used button input through the song, ending and encore. Separate tests checked the dual-rumble requests and disconnection pause.
* A separate keyboard test reloaded during a held catch, re-gripped the fork in the count-in and released a riposte. It also checked that the fork jam highlights the dangerous lane and clears after the blow.

## Visual and audio review

Game layout checks include 15 viewports in portrait, landscape, tablet and desktop sizes. Additional captures cover the final song, ending, scorebook, inlay, night and anniversary screens. Axe reported zero violations in the 24 opening and 32 later scans. Automated checks cover a subset of accessibility issues.

The 48-second MP4 was decoded and reviewed with the narration, effects and music. It has 1,440 video frames and 18 ordered English caption cues. The release mix measured about −15.9 LUFS integrated with a −1.9 dB true peak. Browser audio captures included the opening dialogue, the first hammer and a dense anniversary fight with a lead bell. The latter peaked at about −1.8 dBFS after limiting. The standalone Iona clip is byte-identical to her first in-game line.

These checks used emulated touch, a simulated controller, software WebGL 2 and Canvas 2D. Physical handsets, physical haptics, hardware GPU variations, screen-reader operation, Bluetooth latency and human difficulty studies remain outside this test set. WPE WebKit exercises a different environment from iOS Safari.
