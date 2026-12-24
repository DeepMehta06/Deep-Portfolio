import useMediaQuery from "./useMediaQuery.js";
import useReducedMotion from "./useReducedMotion.js";
import { isLite } from "../lib/lite.js";

/*
  Whether a sideways row is driven by vertical scrolling. A mouse cannot swipe,
  so this holds for narrow desktop windows too; touch and low-powered devices
  get a native swipe row instead.
*/
export default function useSidewaysPin() {
  const roomy = useMediaQuery("(min-width: 640px) and (min-height: 600px)");
  const reduced = useReducedMotion();
  return roomy && !reduced && !isLite;
}
