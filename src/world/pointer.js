import gsap from "gsap";

/*
  One eased pointer for the whole page, from -1 to 1 on each axis. Scenes read
  it on the shared ticker, so depth parallax costs one listener however many
  layers there are. Touch and reduced motion leave it resting at the centre.
*/
export const pointer = { x: 0, y: 0 };
const target = { x: 0, y: 0 };
let users = 0;

const onMove = (e) => {
  if (e.pointerType === "touch") return;
  target.x = (e.clientX / window.innerWidth) * 2 - 1;
  target.y = (e.clientY / window.innerHeight) * 2 - 1;
};
const onLeave = () => {
  target.x = 0;
  target.y = 0;
};
const ease = (_, dt) => {
  const k = 1 - Math.exp(-dt / 260);
  pointer.x += (target.x - pointer.x) * k;
  pointer.y += (target.y - pointer.y) * k;
};

export function subscribePointer() {
  users += 1;
  if (users === 1) {
    window.addEventListener("pointermove", onMove, { passive: true });
    document.documentElement.addEventListener("pointerleave", onLeave);
    gsap.ticker.add(ease);
  }
  return () => {
    users -= 1;
    if (users === 0) {
      window.removeEventListener("pointermove", onMove);
      document.documentElement.removeEventListener("pointerleave", onLeave);
      gsap.ticker.remove(ease);
    }
  };
}
