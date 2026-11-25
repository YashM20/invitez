import { createRoot } from "react-dom/client";
import "./styles/shell.css";
import { AppRouter } from "./router";

const rootEl = document.getElementById("root");
if (!rootEl) {
  throw new Error("Root element #root not found");
}

// PORT: no <StrictMode>. The Framer runtime never runs under it, and ported code relies on
// non-strict semantics: SlideShow's measure() captures the first render's childrenRef, but
// StrictMode's dev double render attaches the slide refs to a second instance, so the
// slideshow never measures and stays at opacity 0.001 in dev.
createRoot(rootEl).render(<AppRouter />);
