import { Component } from "react";

/*
  Without this, any render error unmounts the whole tree and leaves a blank
  page with nothing to diagnose. This keeps the failure visible and gives the
  reader a way out. The message is shown on purpose: it is the one thing that
  turns "it's blank" into something fixable.
*/
export default class ErrorBoundary extends Component {
  state = { error: null };

  static getDerivedStateFromError(error) {
    return { error };
  }

  componentDidCatch(error, info) {
    console.error("Render failed:", error, info?.componentStack);
  }

  render() {
    const { error } = this.state;
    if (!error) return this.props.children;

    return (
      <div
        role="alert"
        style={{
          minHeight: "100vh",
          display: "grid",
          placeItems: "center",
          padding: "2rem",
          background: "#fbf3e4",
          color: "#4a3f35",
          fontFamily: "Karla, system-ui, sans-serif",
        }}
      >
        <div style={{ maxWidth: "34rem" }}>
          <h1 style={{ fontFamily: "Fraunces, Georgia, serif", fontSize: "1.9rem", fontWeight: 500 }}>
            Something broke while drawing this page.
          </h1>
          <p style={{ marginTop: "0.8rem", lineHeight: 1.6 }}>
            Reloading usually fixes it. If it doesn't, the message below is what to send along.
          </p>
          <pre
            style={{
              marginTop: "1rem",
              padding: "0.9rem 1rem",
              background: "#f4e8d3",
              borderRadius: "6px",
              fontSize: "0.82rem",
              whiteSpace: "pre-wrap",
              wordBreak: "break-word",
            }}
          >
            {String(error?.message || error)}
          </pre>
          <button
            type="button"
            onClick={() => window.location.reload()}
            style={{
              marginTop: "1.2rem",
              padding: "0.8rem 1.4rem",
              borderRadius: "999px",
              background: "#a93c1b",
              color: "#fff7ec",
              fontWeight: 600,
            }}
          >
            Reload the page
          </button>
        </div>
      </div>
    );
  }
}
