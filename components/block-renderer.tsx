"use client";
import { HeroUIProvider } from "@heroui/react";
import { useEffect, useState } from "react";
import { blockImports } from "@/lib/blocks-manifest";

interface BlockRendererProps {
  blockPath: string;
  theme?: "light" | "dark";
}

export function BlockRenderer({ blockPath, theme = "light" }: BlockRendererProps) {
  const [Component, setComponent] = useState<React.ComponentType | null>(null);
  const [error, setError] = useState(false);

  useEffect(() => {
    setComponent(null);
    setError(false);

    const loader = blockImports[blockPath];
    if (!loader) {
      setError(true);
      return;
    }
    loader()
      .then((mod) => setComponent(() => mod.default))
      .catch(() => setError(true));
  }, [blockPath]);

  if (error) {
    return (
      <div
        style={{
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          minHeight: "100vh",
          padding: "2rem",
          fontFamily: "Inter, sans-serif",
        }}
      >
        <div
          style={{
            textAlign: "center",
            color: theme === "dark" ? "#f87171" : "#dc2626",
          }}
        >
          <p style={{ fontSize: "1.125rem", fontWeight: 600, marginBottom: "0.5rem" }}>
            Block not found
          </p>
          <code
            style={{
              fontSize: "0.875rem",
              padding: "0.25rem 0.5rem",
              borderRadius: "0.25rem",
              background: theme === "dark" ? "#1a1a1a" : "#f4f4f5",
              color: theme === "dark" ? "#a1a1aa" : "#52525b",
            }}
          >
            {blockPath}
          </code>
        </div>
      </div>
    );
  }

  if (!Component) {
    return (
      <div
        style={{
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          minHeight: "100vh",
          fontFamily: "Inter, sans-serif",
        }}
      >
        <div
          style={{
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            gap: "0.75rem",
            color: theme === "dark" ? "#71717a" : "#a1a1aa",
          }}
        >
          <div
            style={{
              width: "1.5rem",
              height: "1.5rem",
              borderRadius: "50%",
              border: `2px solid ${theme === "dark" ? "#3f3f46" : "#e4e4e7"}`,
              borderTopColor: theme === "dark" ? "#a1a1aa" : "#71717a",
              animation: "spin 0.8s linear infinite",
            }}
          />
          <span style={{ fontSize: "0.875rem" }}>Loading...</span>
        </div>
        <style>{`@keyframes spin { to { transform: rotate(360deg); } }`}</style>
      </div>
    );
  }

  return (
    <HeroUIProvider>
      <div className={`w-full min-h-screen ${theme}`}>
        <Component />
      </div>
    </HeroUIProvider>
  );
}
