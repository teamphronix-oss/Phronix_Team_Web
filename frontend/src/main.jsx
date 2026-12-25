import "./index.css";
import "./styles/navbar.css";
import "./styles/layout.css";
import "./styles/splash.css";
import React from "react";
import ReactDOM from "react-dom/client";
import { BrowserRouter } from "react-router-dom";
import App from "./App.jsx";

// After a new version goes live, pages still open in a browser ask for files
// that no longer exist. Reload once to pick up the new version.
window.addEventListener("vite:preloadError", (event) => {
  const lastReload = Number(sessionStorage.getItem("reloadedAt") || 0);
  if (Date.now() - lastReload < 10000) return;
  sessionStorage.setItem("reloadedAt", String(Date.now()));
  event.preventDefault();
  window.location.reload();
});

ReactDOM.createRoot(document.getElementById("root")).render(
  <React.StrictMode>
    <BrowserRouter basename={import.meta.env.BASE_URL.replace(/\/$/, "")}>
      <App />
    </BrowserRouter>
  </React.StrictMode>
);
