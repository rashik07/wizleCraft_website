import { PixelW } from "@/components/brand";
import { Button } from "@/components/ui";

export default function NotFound() {
  return (
    <section className="relative overflow-hidden bg-night">
      <PixelW className="pointer-events-none absolute -right-[20%] top-1/2 w-[80%] -translate-y-1/2 opacity-30" />
      <div className="wrap relative py-28 md:py-40">
        <p className="pixel lowercase text-mint">&gt; error 404 // page not found_</p>
        <h1 className="statement h1-scale mt-6 text-white">This key does nothing.</h1>
        <p className="mt-6 max-w-md text-[18px] text-lavender">The page you wanted is not here. The good ones are.</p>
        <div className="mt-10">
          <Button href="/" variant="glow">
            Back to home
          </Button>
        </div>
      </div>
    </section>
  );
}
