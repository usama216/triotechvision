import { getService, services } from "@/content/services";
import { ogSize, renderOg } from "@/lib/og";

export const alt = "TrioTech Vision video editing service";
export const size = ogSize;
export const contentType = "image/png";

export function generateStaticParams() {
  return services.map((s) => ({ service: s.slug }));
}

export default async function Image({ params }: { params: Promise<{ service: string }> }) {
  const { service: slug } = await params;
  const s = getService(slug);
  return renderOg({
    kicker: s ? `Service ${s.index}` : "Services",
    line1: s?.headline ?? "Video editing services",
    line2: s?.accent ?? "built for the feed.",
  });
}
