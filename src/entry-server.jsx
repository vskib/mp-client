import React from "react";
import { renderToString } from "react-dom/server";
import App from "./App";

// Used only by scripts/prerender.mjs. Keep this tree the same as in main.jsx.
export const render = () =>
  renderToString(
    <React.StrictMode>
      <App />
    </React.StrictMode>,
  );
