import { Button, Container } from "@/components/ui";

export default function NotFound() {
  return (
    <section className="bg-graph flex min-h-[80dvh] items-center pt-32 pb-20">
      <Container className="text-center">
        <div className="bg-caution mx-auto h-4 w-64 -rotate-3 rounded-sm" aria-hidden />
        <p className="text-hivis-500 mt-10 font-mono text-sm font-bold tracking-[0.3em] uppercase">Error 404 · Site closed</p>
        <h1 className="font-display mt-4 text-6xl font-extrabold tracking-tight sm:text-8xl">Nothing built here… yet.</h1>
        <p className="text-navy-900/60 mx-auto mt-6 max-w-md text-lg">
          The page you’re looking for doesn’t exist or has moved. Let’s get you back on solid ground.
        </p>
        <div className="mt-10 flex justify-center gap-3">
          <Button href="/">Back to home</Button>
          <Button href="/projects" variant="outline">
            See projects
          </Button>
        </div>
      </Container>
    </section>
  );
}
