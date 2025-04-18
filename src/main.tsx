import { StrictMode } from "react";
/* eslint-disable react/react-in-jsx-scope */

import { createRoot } from "react-dom/client";
import "@trumio/trumio-design-system/dist/styles.css";
import "./index.css";
import App from "./App.tsx";
import { createTheme, ThemeProvider } from "@mui/material";
const theme = createTheme({
  palette: {
    primary: {
      main: "#9A7B35",
    },
  },
});
createRoot(document.getElementById("root")!).render(
  <StrictMode>
    <ThemeProvider theme={theme}>
      <App />
    </ThemeProvider>
  </StrictMode>
);
