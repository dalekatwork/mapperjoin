export const W = 64;
export const H = 48;

/** Random blobby terrain heights 0..1. Not seeded: a new map each load. */
export function randomTerrain(): number[][] {
  let h = Array.from({ length: H }, () => Array.from({ length: W }, () => Math.random()));
  for (let pass = 0; pass < 4; pass++) {
    h = h.map((row, y) =>
      row.map((_, x) => {
        let sum = 0;
        let n = 0;
        for (let dy = -1; dy <= 1; dy++)
          for (let dx = -1; dx <= 1; dx++) {
            const yy = y + dy;
            const xx = x + dx;
            if (yy >= 0 && yy < H && xx >= 0 && xx < W) {
              sum += h[yy][xx];
              n++;
            }
          }
        return sum / n;
      }),
    );
  }
  return h;
}

export function terrainColour(v: number): string {
  if (v < 0.44) return "#1d4ed8"; // water
  if (v < 0.48) return "#d6c38b"; // sand
  if (v < 0.55) return "#4d7c0f"; // grass
  if (v < 0.6) return "#365314"; // forest
  return "#78716c"; // rock
}
