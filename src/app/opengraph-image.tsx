import { ogSize, renderOg } from "@/lib/og";

export const alt = "TrioTech Vision — video editing agency for ecommerce ads, UGC and short-form";
export const size = ogSize;
export const contentType = "image/png";

export default function Image() {
  return renderOg({ kicker: "Video editing agency", line1: "Your content isn't the problem.", line2: "Your edit is." });
}
