import { BeforeAfter } from "@/components/home/BeforeAfter";
import { Bento } from "@/components/home/Bento";
import { ContentsIndex } from "@/components/home/ContentsIndex";
import { Faq } from "@/components/home/Faq";
import { FeaturedWork } from "@/components/home/FeaturedWork";
import { FinalCta } from "@/components/home/FinalCta";
import { Hero } from "@/components/home/Hero";
import { Marquee } from "@/components/home/Marquee";
import { Process } from "@/components/home/Process";
import { Retention } from "@/components/home/Retention";
import { SelectedWork } from "@/components/home/SelectedWork";
import { ServiceMenu } from "@/components/home/ServiceMenu";
import { Showreel } from "@/components/home/Showreel";
import { Testimonials } from "@/components/home/Testimonials";
import { TimelineShowcase } from "@/components/home/TimelineShowcase";
import { Tools } from "@/components/home/Tools";
import { TrustStats } from "@/components/home/TrustStats";
import { VideoWall } from "@/components/home/VideoWall";
import { JsonLd } from "@/components/seo/JsonLd";
import { faqs } from "@/content/faq";
import { videos } from "@/content/portfolio";
import { videoSchemas } from "@/lib/seo";

export default function HomePage() {
  const schemas = videoSchemas(videos);
  return (
    <>
      {schemas.length > 0 && <JsonLd data={schemas} />}
      <Hero />
      <Showreel />
      <TrustStats />
      <ServiceMenu />
      <ContentsIndex />
      <FeaturedWork />
      <VideoWall />
      <BeforeAfter index="02" />
      <TimelineShowcase />
      <Retention />
      <SelectedWork index="05" />
      <Process index="06" />
      <Testimonials index="07" />
      <Tools index="08" />
      <Bento />
      <Marquee
        words={["Ecommerce ads", "UGC", "Short-form", "Podcasts", "YouTube", "AI video", "Motion graphics"]}
        className="border-y border-white/[0.06] bg-ink"
      />
      <Faq items={faqs} index="10" />
      <FinalCta />
    </>
  );
}
