# Animated Shorts — Stratton Upside Down

Remotion + Three.js animated short video: George Stratton's upside-down world experiment (1896).

## Project Structure

```
cave-short/
├── src/
│   ├── index.ts                 # Entry point
│   ├── Root.tsx                 # Composition registry
│   ├── engine/                  # Core engine (camera, chars, look, check, tools)
│   │   ├── audio/               # SFX system
│   │   ├── camera/              # Framing solver + takes
│   │   ├── chars/               # Character rig (cut-out 2D in 3D)
│   │   ├── check/               # Hard gates (logic, framing, stability, AV)
│   │   ├── core/                # Clock, staging
│   │   ├── kits/                # Sets (grocery, downtown)
│   │   ├── look/                # Lighting, materials, post-processing
│   │   ├── render/              # Video composition
│   │   └── tools/               # Python tools (render, mix, check)
│   └── videos/
│       ├── stratton_upside_down/   # Main story (George Stratton)
│       ├── siffre_cave/            # Michel Siffre cave experiment
│       ├── 01_example/             # Template/example
│       └── _template/              # Blank template
├── public/
│   ├── stratton_upside_down/voice.wav   # Narration (GuyNeural, 61.13s)
│   ├── siffre_cave/voice.wav            # Narration (ChristopherNeural, 61.63s)
│   └── sfx/                             # SFX library (23 WAV files)
├── package.json
├── remotion.config.ts
├── tsconfig.json
└── .gitignore
```

## Quick Start (Local)

```bash
# 1. Install dependencies
npm install

# 2. Run gates (validation)
export VIDEO=stratton_upside_down
npx tsx --tsconfig src/videos/stratton_upside_down/tsconfig.json src/engine/check/gates.ts

# 3. Bundle
npx remotion bundle src/index.ts --out-dir out/bundle_stratton

# 4. Render frames (1080x1920 @ 30fps)
npx remotion render src/index.ts Video out/frames_stratton \
  --image-format=jpeg --jpeg-quality=94 --concurrency=1 \
  --gl=swangle --browser-executable="C:\Program Files\Google\Chrome\Application\chrome.exe"

# 5. Mix audio + Assemble MP4
# See COLAB.md for full pipeline
```

## Stories

| Story | Duration | Voice | Status |
|-------|----------|-------|--------|
| `stratton_upside_down` | 61.13s | GuyNeural | Gates PASS |
| `siffre_cave` | 61.63s | ChristopherNeural | Gates PASS |

## Google Colab

See `COLAB.md` for one-click Colab execution.

## Tech Stack

- **Remotion 4.x** — Video rendering framework
- **Three.js + React Three Fiber** — 3D scene
- **Postprocessing** — Bloom, DOF, Grade, Ink outlines
- **TypeScript** — Type safety
- **Python tools** — Audio mixing, frame assembly, final checks

## License

MIT