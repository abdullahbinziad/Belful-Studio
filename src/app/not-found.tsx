import { Container, ButtonLink } from "@/components/ui";

export default function NotFound() {
  return (
    <section className="flex min-h-[80svh] items-center pt-24">
      <Container>
        <p className="font-mono text-sm text-coral">404 · Scene missing</p>
        <h1 className="mt-6 text-6xl font-medium tracking-tight md:text-8xl">
          This shot didn&apos;t <span className="font-serif italic text-coral">make the cut.</span>
        </h1>
        <div className="mt-10"><ButtonLink href="/">Back to home</ButtonLink></div>
      </Container>
    </section>
  );
}
