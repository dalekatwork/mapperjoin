import { useEffect, useRef, useState } from "react";
import { H, W, randomTerrain, terrainColour } from "./terrain";

const CELL = 10;
const FOOTPRINT = 6; // a photo covers 6x6 cells
const START_BATTERY = 300;

type Photo = { x: number; y: number };

export default function App() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [terrain, setTerrain] = useState(randomTerrain);
  const [drone, setDrone] = useState({ x: 4, y: 4 });
  const [photos, setPhotos] = useState<Photo[]>([]);
  const [battery, setBattery] = useState(START_BATTERY);

  const covered = (() => {
    const seen = new Set<number>();
    for (const p of photos)
      for (let y = p.y; y < p.y + FOOTPRINT; y++)
        for (let x = p.x; x < p.x + FOOTPRINT; x++)
          if (x >= 0 && y >= 0 && x < W && y < H) seen.add(y * W + x);
    return Math.round((seen.size / (W * H)) * 100);
  })();

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      const moves: Record<string, [number, number]> = {
        ArrowUp: [0, -1],
        ArrowDown: [0, 1],
        ArrowLeft: [-1, 0],
        ArrowRight: [1, 0],
      };
      if (e.key === " ") {
        e.preventDefault();
        if (battery <= 0) return;
        const half = Math.floor(FOOTPRINT / 2);
        setPhotos((ps) => [...ps, { x: drone.x - half, y: drone.y - half }]);
        setBattery((b) => Math.max(0, b - 2));
        return;
      }
      const m = moves[e.key];
      if (!m || battery <= 0) return;
      e.preventDefault();
      setDrone((d) => ({
        x: Math.min(W - 1, Math.max(0, d.x + m[0])),
        y: Math.min(H - 1, Math.max(0, d.y + m[1])),
      }));
      setBattery((b) => Math.max(0, b - 1));
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [drone, battery]);

  useEffect(() => {
    const ctx = canvasRef.current?.getContext("2d");
    if (!ctx) return;
    for (let y = 0; y < H; y++)
      for (let x = 0; x < W; x++) {
        ctx.fillStyle = terrainColour(terrain[y][x]);
        ctx.fillRect(x * CELL, y * CELL, CELL, CELL);
      }
    ctx.strokeStyle = "rgba(250, 204, 21, 0.8)";
    ctx.lineWidth = 1;
    for (const p of photos) ctx.strokeRect(p.x * CELL + 0.5, p.y * CELL + 0.5, FOOTPRINT * CELL, FOOTPRINT * CELL);
    ctx.fillStyle = "#f8fafc";
    ctx.beginPath();
    ctx.arc(drone.x * CELL + CELL / 2, drone.y * CELL + CELL / 2, CELL / 2, 0, Math.PI * 2);
    ctx.fill();
  }, [terrain, photos, drone]);

  const reset = () => {
    setTerrain(randomTerrain());
    setDrone({ x: 4, y: 4 });
    setPhotos([]);
    setBattery(START_BATTERY);
  };

  return (
    <main className="flex min-h-screen flex-col items-center gap-4 p-6">
      <h1 className="text-3xl font-semibold tracking-tight">Waypoint</h1>
      <div className="flex flex-wrap items-center gap-5 text-sm text-stone-300">
        <span>Battery: {battery}</span>
        <span>Photos: {photos.length}</span>
        <span>Area covered: {covered}%</span>
        <button onClick={reset} className="rounded-md border border-stone-600 px-3 py-1.5 hover:bg-stone-800">
          New area
        </button>
      </div>
      <canvas
        ref={canvasRef}
        width={W * CELL}
        height={H * CELL}
        className="w-full max-w-[640px] rounded-md border border-stone-700 [image-rendering:pixelated]"
      />
      <p className="max-w-md text-center text-xs text-stone-500">
        Arrow keys fly the drone, Space takes a photo (yellow outline). Each move costs 1 battery, each photo 2. No wind,
        altitude, flight planning, image stitching or map scoring yet.
      </p>
    </main>
  );
}
