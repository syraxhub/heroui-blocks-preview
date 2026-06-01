import { BlockRenderer } from "@/components/block-renderer";

export default async function PreviewPage({
  params,
  searchParams,
}: {
  params: Promise<{ slug: string[] }>;
  searchParams: Promise<{ theme?: string }>;
}) {
  const { slug } = await params;
  const { theme: themeParam } = await searchParams;
  const blockPath = slug.join("/");
  const theme = themeParam === "dark" ? "dark" : "light";
  const bgColor = theme === "dark" ? "#0d0d0f" : "#ffffff";

  return (
    <html className={theme} lang="en" style={{ background: bgColor }}>
      <head>
        <meta charSet="utf-8" />
        <meta name="viewport" content="width=device-width, initial-scale=1" />
        <link rel="stylesheet" href="/preview-styles.css" />
      </head>
      <body style={{ margin: 0, padding: 0, background: bgColor, minHeight: "100vh" }}>
        <BlockRenderer blockPath={blockPath} theme={theme} />
      </body>
    </html>
  );
}
