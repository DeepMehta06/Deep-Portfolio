import { createContext, useCallback, useContext, useEffect, useMemo, useRef, useState } from "react";
import { createAmbientScore } from "./AmbientScore.js";
import { useWorld } from "../world/WorldProvider.jsx";

const SoundContext = createContext(null);

export function useSound() {
  const ctx = useContext(SoundContext);
  if (!ctx) throw new Error("useSound must be used inside <AudioProvider>");
  return ctx;
}

export default function AudioProvider({ children }) {
  const { progressRef } = useWorld();
  const score = useRef(null);
  if (!score.current) score.current = createAmbientScore();
  const [on, setOn] = useState(false);

  const enable = useCallback(() => {
    const ok = score.current.enable();
    setOn(ok);
    return ok;
  }, []);

  const disable = useCallback(() => {
    score.current.disable();
    setOn(false);
  }, []);

  const toggle = useCallback(() => (on ? disable() : enable()), [on, enable, disable]);

  useEffect(() => {
    const s = score.current;
    const id = setInterval(() => s.setDay(progressRef.current), 1000);
    const onVis = () => (document.hidden ? s.hold() : s.release());
    document.addEventListener("visibilitychange", onVis);
    return () => {
      clearInterval(id);
      document.removeEventListener("visibilitychange", onVis);
      s.disable();
    };
  }, [progressRef]);

  const value = useMemo(() => ({ on, enable, disable, toggle }), [on, enable, disable, toggle]);

  return <SoundContext.Provider value={value}>{children}</SoundContext.Provider>;
}
