import useMediaQuery from "./useMediaQuery.js";
import useReducedMotion from "./useReducedMotion.js";

/*
  Whether a sideways row is driven by vertical scrolling: everywhere there is
  height for it, phones included. Sideways phones, very short windows and
  reduced motion get a native swipe row instead.

  The height floor is well under any upright phone, so the address bar showing
  or hiding never flips the mode in the middle of a scroll.
*/
export default function useSidewaysPin() {
  const roomy = useMediaQuery(
    "(min-width: 640px) and (min-height: 600px), (orientation: portrait) and (min-height: 500px)"
  );
  const reduced = useReducedMotion();
  return roomy && !reduced;
}
