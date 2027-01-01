import { createRoot } from "react-dom/client";
import App from "./App";
import "./index.css";

import { installLocalGameTransport } from "./lib/gameTransport";
import { createLocalApi } from "./lib/localApi";
import { localDefaults } from "./lib/localDefaults";

if (import.meta.env.VITE_STATIC_GAME === "true") {
  installLocalGameTransport(createLocalApi(window.localStorage, localDefaults));
}

createRoot(document.getElementById("root")!).render(<App />);
