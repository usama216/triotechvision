/**
 * Tool tiles. Rendered as brand-coloured monogram tiles (nominative use).
 * To use the official icons, drop SVGs in /public/brand/tools/<id>.svg and set `logo`.
 */
export type Tool = { id: string; name: string; mono: string; bg: string; fg: string; logo?: string };

export const toolGroups: { title: string; tools: Tool[] }[] = [
  {
    title: "Editing",
    tools: [
      { id: "premiere", name: "Adobe Premiere Pro", mono: "Pr", bg: "#00005b", fg: "#9999ff" },
      { id: "finalcut", name: "Final Cut Pro", mono: "FC", bg: "#1b1b1f", fg: "#e9e9ef" },
      { id: "resolve", name: "DaVinci Resolve", mono: "Dv", bg: "#1e2a36", fg: "#ff9f43" },
      { id: "capcut", name: "CapCut", mono: "Cc", bg: "#111111", fg: "#ffffff" },
    ],
  },
  {
    title: "Motion & VFX",
    tools: [{ id: "aftereffects", name: "Adobe After Effects", mono: "Ae", bg: "#00005b", fg: "#d291ff" }],
  },
  {
    title: "Design",
    tools: [
      { id: "photoshop", name: "Adobe Photoshop", mono: "Ps", bg: "#001e36", fg: "#31a8ff" },
      { id: "illustrator", name: "Adobe Illustrator", mono: "Ai", bg: "#330000", fg: "#ff9a00" },
      { id: "figma", name: "Figma", mono: "Fg", bg: "#1e1e1e", fg: "#a259ff" },
    ],
  },
  {
    title: "AI",
    tools: [
      { id: "heygen", name: "HeyGen", mono: "Hg", bg: "#14112b", fg: "#7c6cff" },
      { id: "aigen", name: "AI video generation tools", mono: "AI", bg: "#0e2c2a", fg: "#52d8ca" },
    ],
  },
];

export const skills = [
  "Video Editing",
  "Post-Production",
  "Color Grading",
  "Sound Design",
  "Motion Graphics",
  "Animated Captions",
  "Video Ads",
  "Short-Form",
  "YouTube",
  "Podcast Editing",
  "Storytelling",
  "Intro & Outro",
  "Video Animation",
  "Social Media Content",
];
