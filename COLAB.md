# Google Colab Execution Guide

This project runs fully on Google Colab (free tier). No local GPU needed.

## Prerequisites

- Google account
- Google Drive with ~2GB free space
- GitHub repo cloned (this repo)

## One-Click Colab Notebook

Open this notebook in Colab:
[![Open In Colab](https://colab.research.google.com/assets/colab-badge.svg)](https://colab.research.google.com/github/a75753/vids/blob/main/colab_notebook.ipynb)

Or manually:
1. Go to https://colab.research.google.com
2. File → Upload notebook → Select `colab_notebook.ipynb`
3. Runtime → Run all

## What the Notebook Does

| Step | Description | Time (est.) |
|------|-------------|-------------|
| 1 | Mount Google Drive | 10s |
| 2 | Clone repo from GitHub | 30s |
| 3 | Install system deps (chromium, ffmpeg) | 2min |
| 4 | `npm install` | 3min |
| 5 | Run gates (validation) | 30s |
| 6 | Build Remotion bundle | 1min |
| 7 | Render frames (1080×1920) | 30-90min |
| 8 | Mix audio (voice + 14 SFX) | 10s |
| 9 | Assemble frames + audio → MP4 | 1min |
| 10 | Final check (sync, loudness) | 10s |

**Total: ~45-100 minutes**

## Output

After completion, find in your Google Drive:
```
MyDrive/stratton_output/
├── stratton_final.mp4      # Final 1080×1920 video
└── stratton_master.mp4     # Loudness-normalized (-14 LUFS)
```

## Colab Settings

- **Runtime type**: CPU (default) — WebGL runs via SwiftShader
- **Session timeout**: Keep tab active; Colab free tier disconnects after ~90min idle
- **Memory**: 12.7GB RAM sufficient

## Troubleshooting

| Issue | Fix |
|-------|-----|
| `chromium` not found | Run: `apt-get install -y chromium` |
| `ffmpeg` missing | Run: `apt-get install -y ffmpeg` |
| Out of memory | Reduce `--concurrency=1` (already set) |
| Frame render fails | Delete `out/frames_stratton` and re-run render cell |
| Drive not mounted | Re-run mount cell, allow permissions |

## Manual Commands (if not using notebook)

```bash
# In Colab terminal
git clone https://github.com/a75753/vids.git
cd vids
apt-get update -qq && apt-get install -y -qq chromium chromium-driver fonts-liberation libnss3 libatk1.0-0 libgbm1 libasound2 libx11-xcb1 libxcomposite1 libxdamage1 libxrandr2 libgtk-3-0 ffmpeg
pip -q install numpy pillow imageio-ffmpeg
npm install --no-audit --no-fund --loglevel=error

export VIDEO=stratton_upside_down
npx tsx --tsconfig src/videos/stratton_upside_down/tsconfig.json src/engine/check/gates.ts
npx remotion bundle src/index.ts --out-dir out/bundle_stratton

# Render frames
npx remotion render src/index.ts Video out/frames_stratton \
  --image-format=jpeg --jpeg-quality=94 --concurrency=1 \
  --gl=swangle --browser-executable=/usr/bin/chromium \
  --timeout=600000 --log=error

# Mix audio
npx tsx --tsconfig src/videos/stratton_upside_down/tsconfig.json src/engine/tools/sfx_dump.ts out/stratton_sfx.json
python3 src/engine/tools/mix_sfx.py public/stratton_upside_down/voice.wav out/stratton_sfx.json public/sfx out/stratton_mixed.wav 0.30 61.13

# Assemble MP4
python3 src/engine/tools/assemble.py out/frames_stratton out/stratton_mixed.wav /content/drive/MyDrive/stratton_output/stratton_final.mp4 1849

# Final check
python3 src/engine/tools/final_check.py /content/drive/MyDrive/stratton_output/stratton_final.mp4 public/stratton_upside_down/voice.wav --master /content/drive/MyDrive/stratton_output/stratton_master.mp4
```