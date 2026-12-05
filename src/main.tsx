import { createRoot } from "react-dom/client";
import App from "./App.tsx";
import { initAnalytics } from "./lib/analytics";
import "./index.css";

initAnalytics();
// font trial: ?fonts=b previews Fraunces + Geist (remove once a font is chosen)
if (new URLSearchParams(window.location.search).get("fonts") === "b") document.documentElement.classList.add("fonts-b");
createRoot(document.getElementById("root")!).render(<App />);
