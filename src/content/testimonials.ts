/**
 * Real client reviews — VERBATIM. Do not edit, reword, fix typos, combine or invent.
 * The first three are excerpts of longer reviews and keep their leading "…".
 * Add a new one by appending an object with the next id.
 */
export type Testimonial = { id: number; quote: string; project: string; rating: 5; highlight?: boolean };

export const testimonials: Testimonial[] = [
  { id: 1, rating: 5, highlight: true, project: "Video Creation Based on Script and Visuals", quote: "…I have worked with many editors and he is definitely one of the top professionals." },
  { id: 2, rating: 5, highlight: true, project: "Facebook Video Ads", quote: "…Was very hands-off on my end, then was able to take every single bit of feedback I gave him and apply it exactly how I wanted it. We did multiple videos, and once I explained how I wanted something done, I never had to explain it again." },
  { id: 3, rating: 5, highlight: true, project: "Corporate Reels", quote: "…His skills in video editing is top-notch and really follow instructions on how I wanted the flow of the video. He communicates well and also submits the final product before the deadline." },
  { id: 4, rating: 5, project: "Video Editor for Meta Ads in Dental Practices", quote: "Great communication, speed and quality!" },
  { id: 5, rating: 5, project: "Clear Aligner Ads", quote: "Job very well done; very responsive. Would definitely use again." },
  { id: 6, rating: 5, project: "Short-Form UGC Video Editor for DTC Performance Agency", quote: "Quick turn around and made revisions quickly" },
  { id: 7, rating: 5, project: "Video Editor", quote: "Very quick turnaround and followed brief exactly" },
  { id: 8, rating: 5, project: "Video Editing Work", quote: "Did a great job with video editing, will hire again in the future" },
  { id: 9, rating: 5, project: "Social Media Video Editor", quote: "He was timely on his work and was easy to communicate with at all times" },
  { id: 10, rating: 5, project: "Food Video Editing", quote: "He is very responsive and prompt and very helpful" },
  { id: 11, rating: 5, project: "Short Form Video", quote: "He was great to work with. He was able to create a short form video for us very quickly." },
  { id: 12, rating: 5, project: "Premiere Pro Multi-Cam Edit", quote: "Awesome job! Thank you! Will work with again if possible!" },
  { id: 13, rating: 5, project: "Video Edit for Local Service Business", quote: "He did a good job on a video project I had." },
];

export const testimonialById = (id: number) => testimonials.find((t) => t.id === id);
