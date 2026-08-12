# React Three Fiber Playground

## Overview

This is a personal practice project for experimenting with [React Three Fiber](https://r3f.docs.pmnd.rs/), [Three.js](https://threejs.org/) and [Drei](https://drei.docs.pmnd.rs/). It exists to document what I practiced while learning to put 3D content on a page with React — not to be a finished product.

The app renders a single row of three independent canvases, each showing one thing I was practicing.

## What I Practiced

Concepts that are actually exercised by the code in `src/`:

- **Creating R3F canvases and scenes** — wrapping Three.js in a `<Canvas>` and setting the camera with `camera={{ position: [0, 0, 4] }}`
- **Three.js geometries** — `boxGeometry`, `sphereGeometry`, `torusKnotGeometry`, and passing constructor arguments through the `args` prop
- **Materials** — `meshStandardMaterial` (including `wireframe`) and Drei's `MeshWobbleMaterial`
- **Frame-based animation with `useFrame`** — rotating a mesh via a ref, using `delta` so the speed does not depend on framerate
- **Pointer interactions and hover state** — `onPointerEnter` / `onPointerLeave` driving React state to change a material colour, plus `stopPropagation` so the event does not carry through to objects behind
- **Lighting** — a `directionalLight` positioned to give the meshes shape
- **Orbit controls** — Drei's `OrbitControls` with damping enabled
- **Loading and rendering a GLTF model** — `useGLTF` plus `<primitive object={scene} />`
- **Organizing reusable 3D components** — a shared scene wrapper that owns the camera, light and controls, so each 3D object only describes itself

## Current Experiments

**Displayed on the page (left to right):**

1. **Interactive wireframe sphere** — an orange wireframe sphere that spins on its Y axis and turns light blue while the pointer is over it.
2. **GLTF space-car model** — the `space_car.glb` model loaded from `public/` and rendered as-is.
3. **Wobbling torus knot** — a torus knot whose surface continuously distorts via `MeshWobbleMaterial`. The wobble comes entirely from the material, so this component has no `useFrame` of its own.

**Preserved practice component, not currently rendered:**

- **Rotating wireframe cube** (`src/components/three/Cube.jsx`) — the first component I built here. It still works and is kept for reference, but `App.jsx` does not render it. To see it, drop a `<Cube />` inside a `<Scene>`.

**Shared:**

- **Reusable scene wrapper** (`src/components/three/Scene.jsx`) — each of the three examples is mounted inside its own `<Scene>`, which supplies the canvas, camera, directional light and orbit controls. Because every example gets its own canvas, each one is orbited independently.

## Tech Stack

- React 19
- React Three Fiber (`@react-three/fiber`)
- Drei (`@react-three/drei`)
- Three.js
- Tailwind CSS 4 (via `@tailwindcss/vite`)
- Vite 7
- ESLint 9

## Getting Started

Requires Node.js with npm.

```bash
# install dependencies
npm install

# start the dev server (Vite prints the local URL)
npm run dev

# lint
npm run lint

# production build
npm run build

# preview the production build locally
npm run preview
```

## Project Structure

```
├── index.html                        # Vite entry HTML
├── public/
│   └── space_car.glb                 # GLTF model loaded by CarModel
└── src/
    ├── main.jsx                      # React root, mounts <App />
    ├── App.jsx                       # composes the page: heading + three <Scene>s
    ├── App.css                       # Tailwind import and the black background
    └── components/three/
        ├── Scene.jsx                 # canvas wrapper: camera, light, OrbitControls
        ├── Sphere.jsx                # spinning wireframe sphere with hover state
        ├── TorusKnot.jsx             # torus knot with MeshWobbleMaterial
        ├── CarModel.jsx              # loads and renders space_car.glb
        └── Cube.jsx                  # spinning wireframe cube (not rendered)
```

- `App.jsx` only lays out the page and passes props such as positions, sizes and colours — it contains no 3D object definitions.
- `Scene.jsx` is the only place the camera, lighting and controls are configured, so all three examples share identical setup.
- Each file under `components/three/` describes one object and nothing else.

## Controls

Each canvas has its own `OrbitControls`, so interactions apply only to the canvas the pointer is over.

- **Left-click and drag** — orbit the camera around the object
- **Scroll wheel** — zoom in and out
- **Right-click and drag** — pan
- **Touch** — one finger orbits, two fingers zoom and pan
- **Hover the sphere** — its wireframe changes from orange to light blue; moving the pointer off restores orange

Damping is enabled, so the camera glides to a stop after a drag instead of halting instantly.

## Learning Notes

This is intentionally a focused practice playground rather than a production application. The three canvases sit side by side purely so several experiments are visible at once; there is no routing, state management, error handling, responsive design or performance work, and none of that is the point here. The `Cube` component is deliberately kept even though nothing renders it, because the repository is meant to record what I practiced.

One deliberately unpolished detail: the page heading mentions Leva, but Leva is not installed or used anywhere in the code yet — it is a leftover from what I originally planned to try next.

## Asset Attribution

`public/space_car.glb` carries the following attribution in its own glTF `asset.extras` metadata:

- **Title:** Space Car
- **Author:** charliecatling — https://sketchfab.com/charliecatling
- **Source:** https://sketchfab.com/3d-models/space-car-47d2b2ba6f614056a9a890da19e98539
- **License:** Sketchfab Standard License — https://sketchfab.com/licenses

This information comes from the model file itself and was not supplied separately when the file was added to this repository. The Sketchfab Standard License terms should be reviewed before this model is redistributed or used beyond local practice.
