import { useRef } from "react";
import { Navigate, Route, Routes, useLocation } from "react-router-dom";
import SmoothScroll from "./lib/SmoothScroll.jsx";
import WorldProvider from "./world/WorldProvider.jsx";
import AudioProvider from "./audio/AudioProvider.jsx";
import Journey from "./pages/Journey.jsx";

/*
  The old site had five routes. They are kept as permanent redirects into
  the matching place in the single journey, so every link that was ever
  shared still lands somewhere sensible.
*/
const LEGACY = {
  "/research": "/#experience",
  "/projects": "/#projects",
  "/about": "/#about",
  "/contact": "/#contact",
  "/skills": "/#skills",
  "/writing": "/#writing",
};

function LegacyRedirect() {
  const { pathname } = useLocation();
  const to = LEGACY[pathname.replace(/\/+$/, "") || "/"] ?? "/";
  return <Navigate to={to} replace />;
}

export default function App() {
  const lenisRef = useRef(null);

  return (
    <SmoothScroll lenisRef={lenisRef}>
      <WorldProvider lenisRef={lenisRef}>
        <AudioProvider>
          <Routes>
            <Route path="/" element={<Journey />} />
            {Object.keys(LEGACY).map((path) => (
              <Route key={path} path={path} element={<LegacyRedirect />} />
            ))}
            <Route path="*" element={<Navigate to="/" replace />} />
          </Routes>
        </AudioProvider>
      </WorldProvider>
    </SmoothScroll>
  );
}
