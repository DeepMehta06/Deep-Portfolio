import React from "react";
import ReactDOM from "react-dom/client";
import { BrowserRouter } from "react-router-dom";
import "./lib/lite.js";
import App from "./App.jsx";
import ErrorBoundary from "./components/shared/ErrorBoundary.jsx";
import "./styles/tokens.css";
import "./index.css";
import "./styles/scenes.css";
import "./styles/ui.css";
import "./styles/sections.css";
import "./styles/greeter.css";
import "./styles/loader.css";

ReactDOM.createRoot(document.getElementById("root")).render(
  <React.StrictMode>
    <ErrorBoundary>
      <BrowserRouter>
        <App />
      </BrowserRouter>
    </ErrorBoundary>
  </React.StrictMode>
);
