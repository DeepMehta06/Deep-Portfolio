import { ARM_POSES, BLINK, BODY, PALETTE, SIZE } from "./sprite.js";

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

/* The five arm poses side by side, so one slide swaps them in a single step. */
const ARM_STRIP = ARM_POSES[0].map((_, y) => ARM_POSES.map((pose) => pose[y]).join(""));

const LAYERS = [
  ["body", BODY, 1],
  ["arm", ARM_STRIP, ARM_POSES.length],
  ["blink", BLINK, 1],
].map(([name, rows, frames]) => [name, toPaths(rows), frames]);

/*
  The waving portrait. Its size comes from --px (one art pixel) and
  --rows-shown (how far down to draw) on an ancestor. The wave only slides the
  arm strip along, so there is always exactly one hand on screen and nothing
  to repaint.
*/
export default function PixelDeep() {
  return (
    <div className="pixel" style={{ "--cols": SIZE.width, "--rows": SIZE.height }} aria-hidden="true">
      {LAYERS.map(([name, paths, frames]) => (
        <svg
          key={name}
          className={`pixel__frame pixel__frame--${name}`}
          viewBox={`0 0 ${SIZE.width * frames} ${SIZE.height}`}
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
