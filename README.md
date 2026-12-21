# G1576: Coral Gyroscope — Expanded VS Code Project
A modular HTML5 Canvas 2D simulation with two stages, reef visuals, gyroscope ring controls, platform tilt/stability simulation, external jolts, stage-2 calcifying tide barriers, node rail conflict feedback, timer, win/lose screens and restart.

## Run
1. Extract the ZIP.
2. Open this folder in VS Code.
3. Install the **Live Server** extension.
4. Right-click `index.html` → **Open with Live Server**.
5. Click **Start Stage 1**.

Use a local server because the project uses JavaScript ES modules.

## Controls
Arrow Left / Arrow Right: rotate rings; W / S: precess; R: restart; Enter: start. Use the on-screen controls too.

## Folder map
- `index.html`: app shell, overlays, HUD and canvas
- `css/`: responsive reef-themed UI styling
- `js/main.js`: game boot and animation loop
- `js/config.js`: stage settings and balance values
- `js/systems/`: game logic, physics, renderer, UI, keyboard/mouse input, audio, save, collision helpers
- `js/entities/`: node, platform and tide barrier entity classes
- `js/utils/`: math, particles, storage and formatting helpers
- `data/`: level and gameplay JSON data
- `assets/`: future sprites/audio/background asset folders
- `docs/`: game design and controls documentation

This is a ready-to-run prototype. Some entity/helper modules are separated for future expansion and are not all wired into the current gameplay loop.
