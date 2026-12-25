const glyphs: Record<string, string[]> = {
  N: ["10001","11001","11001","10101","10011","10011","10001"],
  A: ["01110","10001","10001","11111","10001","10001","10001"],
  M: ["10001","11011","10101","10101","10001","10001","10001"],
  I: ["11111","00100","00100","00100","00100","00100","11111"],
  "!": ["00100","00100","00100","00100","00100","00000","00100"],
};

export function PixelTitle() {
  return <svg className="pixel-title" viewBox="0 0 174 43" aria-hidden="true" shapeRendering="crispEdges">
    {"NAMI!".split("").flatMap((letter, index) => glyphs[letter].flatMap((row, y) => row.split("").map((bit, x) =>
      bit === "1" ? <rect key={`${index}-${x}-${y}`} x={index * 35 + x * 6} y={y * 6} width="6" height="6" /> : null
    )))}
  </svg>;
}

