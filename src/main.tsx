import { StrictMode } from "react";
/* eslint-disable react/react-in-jsx-scope */

import { createRoot } from "react-dom/client";
import "@trumio/trumio-design-system/dist/styles.css";
import "./index.css";
import App from "./App.tsx";

createRoot(document.getElementById("root")!).render(
  <StrictMode>
    <App />
  </StrictMode>
);
