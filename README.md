# Mapper Join

A starter for a drone survey game that runs in the browser: plan and fly mapping missions, then turn the photos into a map that is scored against ground truth. Built with React, TypeScript, Tailwind CSS and Vite.

## Current state

- A 64×48 top-down terrain (water, sand, grass, forest, rock) drawn on a canvas, random on every load.
- Arrow keys fly the drone one cell at a time; Space takes a photo, shown as a yellow footprint.
- A battery that drains with each move and photo, a photo count and an "area covered" percentage.
- "New area" makes a new random map.
- Uses Math.random, so maps are not repeatable.
- No altitude, camera model, wind, flight planning, image rendering, stitching or accuracy scoring yet.

## Planned

- Seeded, deterministic terrain generation with heights, textures and ground control points
- A 3D renderer that produces the drone camera's actual image for each photo
- Flight physics: altitude, speed, wind gusts, battery model and no-fly zones
- A mission planner: draw an area, choose overlap and altitude, generate a lawnmower or custom path
- Image stitching in the browser: feature detection, matching, RANSAC homography and blending
- Map accuracy scoring against ground truth and ground control points (error in metres)
- Campaign levels with harder terrain, weather and constraints
- Replays and leaderboards based on seed plus recorded flight

## Getting started

```bash
npm install
npm run dev
```

Other scripts: `npm run build`, `npm run preview`, `npm run typecheck`.

## License

MIT, see [LICENSE](./LICENSE).
