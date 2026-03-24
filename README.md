# Web-Based Sandbox Toolkit for Marine AR Modules

This is a small browser-based prototype for the GSoC entry task. It demonstrates a simple dashboard, a scene builder canvas, marine asset placement, and JSON export/import for scene data.

## What it does

- Lets the user add marine assets such as Fish, Coral, Rock, Turtle, Jellyfish, Seaweed, Starfish, and Shell
- Keeps all placements in centralized application state
- Allows dragging objects inside a bounded canvas
- Supports simple behavior templates like `swim`, `rotate`, and `float`
- Exports the current scene as JSON
- Imports JSON back into the editor

## Project Structure

```text
src/
  components/
  models/
  state/
  utils/
```

## Run locally

```bash
npm install
npm run dev
```

Then open:

```text
http://127.0.0.1:5173
```

For a direct demo view with sample assets already loaded:

```text
http://127.0.0.1:5173/?view=builder&demo=1
```

## How to use

1. Open the dashboard.
2. Click `Create New Module` or `Open Scene Builder`.
3. In the left panel, click an asset to place it on the canvas.
4. Drag objects to move them.
5. Select an object to edit position, rotation, scale, or behavior.
6. Click `Export JSON` to copy the scene data.
7. Click `Import JSON` to paste scene data and rebuild the scene.

## Screenshot

Screenshot file:

```text
docs/screenshot-builder.png
```

## Build check

```bash
npm run build
```
