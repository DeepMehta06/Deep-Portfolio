import { FRAMES, PALETTE, SIZE } from "./sprite.js";

/* One path per colour, with each horizontal run of pixels merged. */
const toPaths = (rows) => {
  const paths = {};
  rows.forEach((row, y) => {
    for (let x = 0, run = 1; x < row.length; x += run) {
      const key = row[x];
      for (run = 1; row[x + run] === key; run += 1);
      if (key !== ".") paths[key] = `${paths[key] ?? ""}M${x} ${y}h${run}v1h-${run}z`;
    }
  });
  return Object.entries(paths);
};

const LAYERS = Object.entries(FRAMES).map(([name, rows]) => [name, toPaths(rows)]);

/*
  The waving portrait. Its size comes from --px (one art pixel) and
  --rows-shown (how far down to draw) on an ancestor. Each frame is its own
  layer and only its opacity changes, so the wave costs nothing to repaint.
*/
export default function PixelDeep() {
  return (
    <div className="pixel" style={{ "--cols": SIZE.width, "--rows": SIZE.height }} aria-hidden="true">
      {LAYERS.map(([name, paths]) => (
        <svg
          key={name}
          className={`pixel__frame pixel__frame--${name}`}
          viewBox={`0 0 ${SIZE.width} ${SIZE.height}`}
          shapeRendering="crispEdges"
          focusable="false"
        >
          {paths.map(([key, d]) => (
            <path key={key} d={d} fill={PALETTE[key]} />
          ))}
        </svg>
      ))}
    </div>
  );
}
