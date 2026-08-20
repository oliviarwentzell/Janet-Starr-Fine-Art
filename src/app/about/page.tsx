import Image from "next/image";
import { getAboutContent } from "@/lib/content";

export const metadata = {
  title: "About",
  description:
    "About Janet Starr — artist bio, artist's statement, and CV.",
};

export default function AboutPage() {
  const about = getAboutContent();
  const bioParagraphs = about.bio.trim().split(/\n\s*\n/);
  const statementParagraphs = about.statement.trim().split(/\n\s*\n/);

  return (
    <div className="mx-auto max-w-6xl px-6 py-14 sm:px-8">
      <h1 className="sr-only">About Janet Starr</h1>

      <section
        aria-labelledby="bio-heading"
        className="grid grid-cols-1 gap-10 md:grid-cols-2 md:gap-16"
      >
        <div>
          <h2
            id="bio-heading"
            className="text-3xl font-medium text-neutral-900 sm:text-4xl"
          >
            {about.bioHeading}
          </h2>
          <div className="mt-6 space-y-4 text-neutral-700">
            {bioParagraphs.map((p, i) => (
              <p key={i}>{p}</p>
            ))}
          </div>

          <a
            href={about.cvFile}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-6 inline-block text-sm uppercase tracking-widest text-neutral-600 underline underline-offset-4 hover:text-neutral-900 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-neutral-900"
          >
            View CV (PDF)
          </a>
          <a
            href={about.cvFile}
            download
            className="mt-6 ml-6 inline-block text-sm uppercase tracking-widest text-neutral-600 underline underline-offset-4 hover:text-neutral-900 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-neutral-900"
          >
            Download CV
          </a>
        </div>

        <div className="relative aspect-[4/5] w-full overflow-hidden bg-neutral-100 md:aspect-auto">
          <Image
            src={about.bioImage}
            alt="Detail of a mixed media painting by Janet Starr"
            fill
            sizes="(min-width: 768px) 50vw, 100vw"
            className="object-cover"
          />
        </div>
      </section>

      <section
        aria-labelledby="statement-heading"
        className="mt-20 grid grid-cols-1 gap-10 md:grid-cols-2 md:gap-16"
      >
        <div className="relative aspect-[4/5] w-full overflow-hidden bg-neutral-100 md:order-1 md:aspect-auto">
          <Image
            src={about.portraitImage}
            alt="Janet Starr in her studio in Indian Creek, Idaho"
            fill
            sizes="(min-width: 768px) 50vw, 100vw"
            className="object-cover"
          />
        </div>

        <div className="md:order-2">
          <h2
            id="statement-heading"
            className="text-3xl font-medium text-neutral-900 sm:text-4xl"
          >
            {about.statementHeading}
          </h2>
          <div className="mt-6 space-y-4 text-neutral-700">
            {statementParagraphs.map((p, i) => (
              <p key={i}>{p}</p>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
