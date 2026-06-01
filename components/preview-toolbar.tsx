"use client";
import { Icon } from "@iconify/react";

export type DeviceSize = "desktop" | "tablet" | "mobile";
export type Theme = "light" | "dark";

interface PreviewToolbarProps {
  device: DeviceSize;
  theme: Theme;
  blockPath: string;
  onDeviceChange: (d: DeviceSize) => void;
  onThemeChange: (t: Theme) => void;
}

const DEVICES: { id: DeviceSize; icon: string; label: string }[] = [
  { id: "desktop", icon: "solar:monitor-bold", label: "Desktop" },
  { id: "tablet", icon: "solar:tablet-bold", label: "Tablet" },
  { id: "mobile", icon: "solar:smartphone-bold", label: "Mobile" },
];

function pathToBreadcrumb(path: string) {
  const parts = path.split("/");
  return parts.map((p) =>
    p
      .split("-")
      .map((w) => w.charAt(0).toUpperCase() + w.slice(1))
      .join(" ")
  );
}

export function PreviewToolbar({
  device,
  theme,
  blockPath,
  onDeviceChange,
  onThemeChange,
}: PreviewToolbarProps) {
  const crumbs = pathToBreadcrumb(blockPath);

  return (
    <div className="flex items-center justify-between h-12 px-4 border-b border-zinc-800 bg-zinc-900 shrink-0">
      {/* Breadcrumb */}
      <div className="flex items-center gap-1.5 min-w-0">
        {crumbs.map((crumb, i) => (
          <span key={i} className="flex items-center gap-1.5 min-w-0">
            {i > 0 && (
              <Icon
                icon="solar:alt-arrow-right-linear"
                className="text-zinc-600 shrink-0"
                width={12}
              />
            )}
            <span
              className={`text-xs truncate ${
                i === crumbs.length - 1
                  ? "text-zinc-200 font-medium"
                  : "text-zinc-500"
              }`}
            >
              {crumb}
            </span>
          </span>
        ))}
      </div>

      {/* Controls */}
      <div className="flex items-center gap-2 shrink-0 ml-4">
        {/* Device toggles */}
        <div className="flex items-center bg-zinc-800 rounded-lg p-0.5">
          {DEVICES.map(({ id, icon, label }) => (
            <button
              key={id}
              onClick={() => onDeviceChange(id)}
              title={label}
              className={`flex items-center justify-center w-7 h-7 rounded-md transition-colors ${
                device === id
                  ? "bg-zinc-600 text-white"
                  : "text-zinc-400 hover:text-zinc-200"
              }`}
            >
              <Icon icon={icon} width={15} />
            </button>
          ))}
        </div>

        {/* Divider */}
        <div className="w-px h-5 bg-zinc-700" />

        {/* Theme toggle */}
        <button
          onClick={() => onThemeChange(theme === "light" ? "dark" : "light")}
          title={theme === "light" ? "Switch to dark" : "Switch to light"}
          className="flex items-center justify-center w-7 h-7 rounded-md bg-zinc-800 text-zinc-400 hover:text-zinc-200 transition-colors"
        >
          <Icon
            icon={theme === "light" ? "solar:moon-bold" : "solar:sun-bold"}
            width={15}
          />
        </button>

        {/* Copy path button */}
        <button
          onClick={() => navigator.clipboard?.writeText(blockPath)}
          title="Copy block path"
          className="flex items-center justify-center w-7 h-7 rounded-md bg-zinc-800 text-zinc-400 hover:text-zinc-200 transition-colors"
        >
          <Icon icon="solar:copy-linear" width={15} />
        </button>
      </div>
    </div>
  );
}
