/*
  Sideways swipes on a row that vertical scrolling already drives. Returns touch
  handlers that call onStep with 1 (swiped left, go on) or -1 (go back).
*/
export default function swipeHandlers(onStep) {
  let start = null;
  return {
    onTouchStart: (event) => {
      const touch = event.touches[0];
      start = event.touches.length === 1 ? { x: touch.clientX, y: touch.clientY } : null;
    },
    onTouchEnd: (event) => {
      if (!start) return;
      const touch = event.changedTouches[0];
      const dx = touch.clientX - start.x;
      const dy = touch.clientY - start.y;
      start = null;
      if (Math.abs(dx) > 40 && Math.abs(dx) > Math.abs(dy) * 1.5) onStep(dx < 0 ? 1 : -1);
    },
  };
}
