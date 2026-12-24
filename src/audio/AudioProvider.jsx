/*
  The soundtrack: one looping track, played by the browser's own media player,
  which costs a phone next to nothing. Nothing is downloaded until the reader
  switches the sound on. iOS ignores volume, so there the fades are plain cuts.

  "Soft Piano" by NastelBom, from Pixabay (Pixabay Content License).
*/
import { createContext, useCallback, useContext, useEffect, useMemo, useRef, useState } from "react";

const SRC = "/audio/soft-piano.mp3";
const LEVEL = 0.6;

const SoundContext = createContext(null);

export function useSound() {
  const ctx = useContext(SoundContext);
  if (!ctx) throw new Error("useSound must be used inside <AudioProvider>");
  return ctx;
}

export default function AudioProvider({ children }) {
  const audio = useRef(null);
  const fade = useRef(0);
  const [on, setOn] = useState(false);

  const fadeTo = useCallback((level, ms, done) => {
    const el = audio.current;
    const from = el.volume;
    const start = performance.now();
    clearInterval(fade.current);
    fade.current = setInterval(() => {
      const k = Math.min(1, (performance.now() - start) / ms);
      el.volume = from + (level - from) * k;
      if (k < 1) return;
      clearInterval(fade.current);
      done?.();
    }, 40);
  }, []);

  const toggle = useCallback(() => {
    if (on) {
      setOn(false);
      fadeTo(0, 500, () => audio.current.pause());
      return;
    }
    if (!audio.current) {
      audio.current = new Audio(SRC);
      audio.current.loop = true;
      audio.current.volume = 0;
    }
    setOn(true);
    audio.current
      .play()
      .then(() => fadeTo(LEVEL, 1500))
      .catch(() => setOn(false));
  }, [on, fadeTo]);

  useEffect(() => {
    if (!on) return undefined;
    const onVisibility = () => {
      if (document.hidden) audio.current.pause();
      else audio.current.play().catch(() => setOn(false));
    };
    document.addEventListener("visibilitychange", onVisibility);
    return () => document.removeEventListener("visibilitychange", onVisibility);
  }, [on]);

  useEffect(
    () => () => {
      clearInterval(fade.current);
      audio.current?.pause();
    },
    []
  );

  const value = useMemo(() => ({ on, toggle }), [on, toggle]);

  return <SoundContext.Provider value={value}>{children}</SoundContext.Provider>;
}
