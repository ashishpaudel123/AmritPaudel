import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import "./index.css";
import App from "./App.tsx";
import AOS from "aos";
import "aos/dist/aos.css";

const prefersReducedMotion = window.matchMedia(
  "(prefers-reduced-motion: reduce)"
).matches;

AOS.init({
  duration: prefersReducedMotion ? 0 : 600,
  easing: "ease-out-cubic",
  once: true,
  offset: 40,
  delay: 0,
  disable: prefersReducedMotion,
});

createRoot(document.getElementById("root")!).render(
  <StrictMode>
    <App />
  </StrictMode>
);
