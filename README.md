# ASH & COIL — Smoke Shop 3D Storefront

Interactive React + TypeScript + Three.js storefront featuring real-scale 3D hardware clones for cigarettes, refillable pod systems, sub-ohm box mods, smart disposables, and 60mL e-liquids.

## Highlights

- **Cloned 3D Hardware Models (`src/three/buildModels.ts` & `src/three/textures.ts`)**
  - **84mm King-Size Cigarette & Flip-Top Pack:** Perforated cork filter, ribbed laid rolling paper, glowing Virginia ash/ember cone, hinged foil-lined hard pack with staggered cigarettes.
  - **Refillable Pod System:** CNC-chamfered alloy chassis, stepless airflow slider, pill OLED, detachable clear PCTG pod cartridge with mesh coil chimney, liquid meniscus, and gold pogo contacts.
  - **200W Sub-Ohm Box Mod Kit:** Zinc-alloy C-frame, pebbled saddle-stitched leather grip, 0.96" TFT telemetry display, 510 plate, knurled cyclops airflow tank, bubble Pyrex glass, mesh coil core, and 810 marbled resin drip tip.
  - **Smart Disposable & 60mL E-Liquid Bottle** with exploded-view inspection and real-time vapor/smoke particle simulation.
- **Interactive Explode View & Test Puff:** Separate tanks, pods, and flip-top packs or fire a puff/drag directly on the 3D stage.
- **Retail Storefront UI:** Category & nicotine-strength filtering, live colorway swatch switching (using an offscreen WebGL snapshot renderer), countertop coil/nicotine pairing guide, 21+ age gate, and bag drawer.

## Local Development

```bash
npm install
npm run dev
```

## Production Build & GitHub Pages

```bash
npm run build
```

Pushing to `main` triggers `.github/workflows/deploy.yml` to build and deploy `dist/` to GitHub Pages. Enable **Settings → Pages → Source: GitHub Actions** in the repository settings.
