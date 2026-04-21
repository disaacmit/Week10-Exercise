
export const makeHugeArray = () =>
  new Array(500).fill(0).map((_, i) => ({
    id: i,
    text: "Item " + i + " " + new Array(50).fill("x").join(""),
  }));

export function blockCPU(ms = 10) {
  const start = performance.now();
  while (performance.now() - start < ms) {}
}