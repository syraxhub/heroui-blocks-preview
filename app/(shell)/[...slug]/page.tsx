import { PreviewFrame } from "@/components/preview-frame";

export default async function BlockPreviewPage({
  params,
}: {
  params: Promise<{ slug: string[] }>;
}) {
  const { slug } = await params;
  return <PreviewFrame slugParts={slug} />;
}
