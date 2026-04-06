import { useMemo, useState } from "react";
import { createGenerationSeed } from "@studioflow/core";
import type { GenerationRequest } from "@studioflow/types";

const defaultRequest: GenerationRequest = {
  prompt: "Generate a premium hero section for an AI consulting company.",
  sectionCategory: "hero",
  targetFramework: "webflow",
  brandTokens: {
    primaryColor: "#111827",
    accentColor: "#6366F1",
    neutralColor: "#F4F4F5",
    borderRadius: "md",
    fontFamily: "Inter"
  }
};

export function PluginApp() {
  const [status, setStatus] = useState("Idle");
  const generationSeed = useMemo(() => createGenerationSeed(defaultRequest), []);

  const postMessage = (type: string) => {
    parent.postMessage({ pluginMessage: { type } }, "*");
    setStatus(`Sent ${type}`);
  };

  return (
    <main className="container">
      <h1>StudioFlow AI</h1>
      <p className="description">Generate polished website sections and sync them with the cloud pipeline.</p>
      <p className="seed">Generation seed: {generationSeed}</p>

      <div className="actions">
        <button onClick={() => postMessage("PING")}>Ping plugin</button>
        <button onClick={() => postMessage("CREATE_FRAME")}>Create frame</button>
      </div>

      <p className="status">Status: {status}</p>
    </main>
  );
}
