# Reference code — a working mini studio (Three.js + @react-three/fiber + Remotion, TypeScript)
Tested: installs, type-checks, passes the checkers and renders the example video.

## Run it
1. Install Node.js (LTS) from nodejs.org.
2. Mac: double-click `render.command` (installs once, runs the checks, asks LIGHT: Lite / Full / Both, renders to `out/`).
   Any OS: `npm install` → `npm run gates` → `npm run still` (one frame, Lite) / `npm run still:full` → `npm run preview` / `npm run preview:full`.
   Windows: set the light with `set REMOTION_LOOK=full` before the npx command.
3. Edit live: `npm run studio`.
Rendering happens on your own computer (fast). Don't render on a cloud machine.

## Make your own video
Copy `src/videos/01_example` to `src/videos/02_my_story`, then edit:
timeline.ts (words + shots; generated from your voice with `src/engine/tools/timeline.py`), stage.ts (who stands where),
takes.ts (camera), set.tsx (which sets/props), look.ts (story mood). Then run render.command and pick it.

| path | what |
|---|---|
| src/engine/chars/charparts.ts | 20 characters (LOOKS, SHAPES), body parts, faces, 16 expressions |
| src/engine/chars/rig.tsx | character rig: poses, walk, grips (cart handle), carrying, gaze, mouth |
| src/engine/kits/grocery/store.tsx | grocery interior + shop front + shopping cart + extras |
| src/engine/kits/downtown/* | 1930s street block (28 shops), cars, parking meters, street clock |
| src/engine/look/draw.ts | procedural textures (brick, tiles, wallpaper, signs, labels, coins, clock…) |
| src/engine/look/look.ts, premium.ts, ink.ts | Premium light + colour (Lite): sun shadows over the whole frame, grade, sunsets, AO (off on faces), outlines |
| src/engine/chars_full/* | Full light: sun-following ball face shading, brush line weight, wedge brows, black glasses (swapped in when REMOTION_LOOK=full) |
| src/engine/render/Video.tsx | Render: lights, post chain (AO > bloom > ink > lens > tone > colour > grade > grain), captions |
| src/engine/core/* | clock (shots/words → frames), staging (paths, cars, seats, auto-gaze) |
| src/engine/camera/* | framing solver + continuous camera "takes" |
| src/engine/check/* | logic checker, framing checker, hard gates |
| src/engine/tools/* | timeline.py (voice words → timeline), sheet.py (contact sheets), align.py, sbs.py |

Light tiers: see `../references/08_PREMIUM_LIGHT.md`.

## Rail kit (v3)
- Demo: `VIDEO=02_rail_demo npx tsx --tsconfig src/videos/02_rail_demo/tsconfig.json src/engine/check/gates.ts`, lalu `VIDEO=02_rail_demo npx remotion still src/index.ts Preview out/still.png --frame=150` (Windows: set VIDEO dulu).
- Cahaya baru: `canyon`, `dusk` (di `engine/look/look.ts`). Karakter baru dan aksi: lihat `library/characters/CHARACTERS.md`.
- Opsi story di `look.ts`: `LAMPS`, `SHAFTS`, `STORE_LIGHT` (matikan lampu toko untuk set luar ruangan).
- Catatan: `tsc` menampilkan banyak error `JSX.IntrinsicElements` dan `process`; itu bawaan kit asli dan tidak menghentikan render.

## Tools v3
- `python3 src/engine/tools/analyze_video.py <video.mp4> <outdir> [--qa]`: ukur cut, kamera, warna, ketajaman, caption, suara; `--qa` = LULUS/GAGAL (1080x1920, 9:16, 30 fps, 45-65 s, area lembut <= 10%, LUFS -16..-12, true peak <= -1 dB, caption y 66-74%, kamera bergerak >= 70%). Butuh ffmpeg, python3, opencv-python, numpy, scipy, pillow, pytesseract (+ program tesseract).
- Mode SHARP bawaan: DOF mati, blur whip <= 2 px. Kembali ke lembut: `--props='{"exp":"soft"}'`.
- Tekstur kanvas 2x (`look/quality.ts`); draf cepat: `--props='{"exp":"lowtex"}'`.

## Video 03 (stasiun) dan kit v3.1
- Video contoh lengkap: `src/videos/03_stasiun` (BRIEF.md, SCRIPT.md, previs/). Gates: `VIDEO=03_stasiun npx tsx --tsconfig src/videos/03_stasiun/tsconfig.json src/engine/check/gates.ts`.
- Baru: `kits/rail/depot.tsx` (gurun datar, depot, sumur, ember, kartu kertas-biru), topi `pith`/`stetson`/`bandana`, fitur `beard`, `PersonP.noHat`, look `flat`/`amber`, aksen warna kata kunci caption (`ACCENT_WORDS`/`ACCENT_COLOR` di timeline.ts).
