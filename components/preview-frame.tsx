"use client";
import { useState } from "react";
import { PreviewToolbar, DeviceSize, Theme } from "./preview-toolbar";

const DEVICE_WIDTHS: Record<DeviceSize, string> = {
  desktop: "100%",
  tablet: "768px",
  mobile: "390px",
};

const DEVICE_HEIGHTS: Record<DeviceSize, string> = {
  desktop: "100%",
  tablet: "1024px",
  mobile: "844px",
};

interface PreviewFrameProps {
  slugParts: string[];
}

export function PreviewFrame({ slugParts }: PreviewFrameProps) {
  const [device, setDevice] = useState<DeviceSize>("desktop");
  const [theme, setTheme] = useState<Theme>("light");

  const blockPath = slugParts.join("/");
  const iframeSrc = `/preview/${blockPath}?theme=${theme}`;

  const isDesktop = device === "desktop";

  return (
    <div className="flex flex-col h-full overflow-hidden">
      <PreviewToolbar
        device={device}
        theme={theme}
        blockPath={blockPath}
        onDeviceChange={setDevice}
        onThemeChange={setTheme}
      />

      <div
        className="flex-1 flex items-start justify-center overflow-auto p-6"
        style={{ background: "#18181b" }}
      >
        <div
          className="transition-all duration-300 rounded-xl overflow-hidden shadow-2xl"
          style={{
            width: DEVICE_WIDTHS[device],
            maxWidth: "100%",
            height: isDesktop ? "100%" : DEVICE_HEIGHTS[device],
            minHeight: isDesktop ? "100%" : undefined,
            background: theme === "dark" ? "#0d0d0f" : "#ffffff",
            border: "1px solid rgba(255,255,255,0.08)",
          }}
        >
          <iframe
            key={`${blockPath}-${theme}`}
            src={iframeSrc}
            className="w-full h-full border-0"
            title={blockPath}
            style={{ display: "block" }}
          />
        </div>
      </div>
    </div>
  );
}
