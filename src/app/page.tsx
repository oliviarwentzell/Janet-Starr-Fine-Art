import { Suspense } from "react";
import { getAllWork } from "@/lib/content";
import WorkGrid from "@/components/WorkGrid";

export default function WorkPage() {
  const pieces = getAllWork();

  return (
    <div className="mx-auto max-w-6xl px-6 py-14 sm:px-8">
      <header className="mb-10 max-w-3xl">
        <h1 className="text-4xl font-medium text-neutral-900 sm:text-5xl">
          Work
        </h1>
        <blockquote className="mt-6 border-l border-neutral-300 pl-4 text-lg italic text-neutral-600">
          &ldquo;Every child is an artist. The problem is how to remain an
          artist once we grow up.&rdquo;
          <footer className="mt-1 text-sm not-italic text-neutral-600">
            — Pablo Picasso
          </footer>
        </blockquote>
        <p className="mt-6 text-neutral-600">
          The variety you see here — from <strong>Neutral</strong> to{" "}
          <strong>Vibrant</strong> — is born from my desire to explore and
          remain curious.
        </p>
      </header>

      <Suspense fallback={null}>
        <WorkGrid pieces={pieces} />
      </Suspense>
    </div>
  );
}
