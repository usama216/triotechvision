import { Button } from "@/components/ui/Button";

export default function NotFound() {
  return (
    <section className="relative grid min-h-[80vh] place-items-center overflow-hidden bg-ink pt-24">
      <div aria-hidden="true" className="particles absolute inset-0 opacity-40" />
      <div className="shell relative text-center">
        <p className="meta text-teal-bright">Error 404 · Clip missing</p>
        <h1 className="display mt-8 text-[clamp(3.2rem,9vw,7.5rem)]">
          This frame
          <span className="block text-teal-bright">got cut.</span>
        </h1>
        <p className="mx-auto mt-6 max-w-md text-mute">The page you&rsquo;re looking for doesn&rsquo;t exist or has moved.</p>
        <div className="mt-10 flex justify-center gap-3">
          <Button href="/">Back to home</Button>
          <Button href="/work" variant="ghost">See the work</Button>
        </div>
      </div>
    </section>
  );
}
