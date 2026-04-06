import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import { PluginApp } from "./plugin-app";
import "./styles.css";

createRoot(document.getElementById("root") as HTMLElement).render(
  <StrictMode>
    <PluginApp />
  </StrictMode>
);
