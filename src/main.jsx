import React from "react";
import { createRoot, hydrateRoot } from "react-dom/client";
import App from "./App";
import "./index.css";

const root = document.getElementById("root");
const app = (
  <React.StrictMode>
    <App />
  </React.StrictMode>
);
// The build puts the rendered page in #root; "npm run dev" leaves it empty.
if (root.hasChildNodes()) hydrateRoot(root, app);
else createRoot(root).render(app);
