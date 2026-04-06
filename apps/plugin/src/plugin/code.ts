figma.showUI(__html__, { width: 360, height: 520, themeColors: true });

figma.ui.onmessage = async (message: { type: string; payload?: unknown }) => {
  if (message.type === "PING") {
    figma.ui.postMessage({
      type: "PONG",
      payload: { connected: true, timestamp: new Date().toISOString() }
    });
  }

  if (message.type === "CREATE_FRAME") {
    const frame = figma.createFrame();
    frame.name = "StudioFlow Section";
    frame.resize(1440, 900);
    frame.fills = [{ type: "SOLID", color: { r: 0.98, g: 0.98, b: 0.99 } }];
    figma.currentPage.appendChild(frame);
    figma.viewport.scrollAndZoomIntoView([frame]);

    figma.ui.postMessage({ type: "FRAME_CREATED", payload: { nodeId: frame.id } });
  }
};
