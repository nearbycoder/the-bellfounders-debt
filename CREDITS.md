# Credits and reuse

**The Bellfounder’s Debt** is an original game by [nearbycoder](https://github.com/nearbycoder). It was developed with OpenAI Codex, ImageGen and Sound. Iona, Bram, Kit and the Collector are fictional. All voices are synthetic performances.

## Licenses

* The original code, including the Blood package, shaders, rig definitions, browser host, tests, tooling and documentation, is available under the [MIT License](LICENSE).
* The original art, icon, music, sound design, performances, renders, screenshots, trailer and captions in this release are offered under [Creative Commons Attribution 4.0 International](https://creativecommons.org/licenses/by/4.0/) to the extent rights apply. This grant covers the project’s own media only. Credit the project, link to the license and indicate any changes.
* Third-party software and fonts retain their own licenses, listed below.

Suggested media credit

> The Bellfounder’s Debt by nearbycoder · [source](https://github.com/nearbycoder/the-bellfounders-debt) · [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/)

## Making the court

The code in [src/stage](src/stage) builds the player, creditors, weapons, costume details, bells and arena from geometry. It animates joints and cloth, lights the metal and renders the poses used by Light mode. The paintings behind those models, the key art, the dialogue scenes and the portrait sheet were made with OpenAI ImageGen. See [the visual prompts](docs/prompts.md).

The recordings were made with OpenAI Sound. The cast and trailer narrator use Voicecaster presets. The original score, percussion and voices were edited into the local samples and trailer. [Audio directions](docs/audio-prompts.json) describe the selected recordings. [Production notes](docs/production.md) cover the recording, timing, mixing, camera and edit.

## Third-party components

| Component | Contribution | License |
| --- | --- | --- |
| [Blood 0.0.28](https://blood-lang.org/) | Compiler and runtime support for the WebAssembly build | [MIT, Anomaly](site/blood-LICENSE.txt) |
| [Three.js](https://threejs.org/) | Geometry, WebGL renderer, camera and RoundedBoxGeometry | [MIT, three.js authors](site/three-LICENSE.txt) |
| [Cinzel](https://github.com/NDISCOVER/Cinzel) | Titles, weights 600 and 800 | [SIL OFL 1.1, Cinzel Project Authors](site/fonts/cinzel-OFL.txt) |
| [Alegreya](https://github.com/huertatipografica/Alegreya) | Dialogue, weight 500 | [SIL OFL 1.1, Alegreya Project Authors](site/fonts/alegreya-OFL.txt) |
| [Barlow and Barlow Condensed](https://github.com/jpt/barlow) | Text and instrument labels | [Barlow OFL](site/fonts/barlow-OFL.txt) and [Barlow Condensed OFL](site/fonts/barlow-condensed-OFL.txt) |

The Latin WOFF2 files are served locally from [Fontsource](https://fontsource.org/). Development tools include esbuild, Playwright, axe-core, Sharp, ImageMagick, FFmpeg, NumPy, SciPy and SoundFile. The build and QA dependencies are pinned in [package-lock.json](package-lock.json). The browser loads only static local files.
