import Image from "next/image";
import { getContactContent } from "@/lib/content";

export const metadata = {
  title: "Contact",
  description: "Get in touch with Janet Starr Fine Art.",
};

export default function ContactPage() {
  const contact = getContactContent();

  return (
    <div className="mx-auto max-w-6xl px-6 py-14 sm:px-8">
      <div className="grid grid-cols-1 items-center gap-10 md:grid-cols-[2fr_3fr] md:gap-16">
        <div>
          <h1 className="text-3xl font-medium text-neutral-900 sm:text-4xl">
            Contact
          </h1>

          <dl className="mt-8 space-y-2 text-neutral-700">
            <div>
              <dt className="sr-only">Email</dt>
              <dd>
                <a
                  href={`mailto:${contact.email}`}
                  className="underline underline-offset-4 hover:text-neutral-900 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-neutral-900"
                >
                  {contact.email}
                </a>
              </dd>
            </div>
            <div>
              <dt className="sr-only">Phone</dt>
              <dd>
                <a
                  href={`tel:${contact.phone.replace(/[^\d+]/g, "")}`}
                  className="hover:text-neutral-900 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-neutral-900"
                >
                  {contact.phone}
                </a>
              </dd>
            </div>
          </dl>

          <p className="mt-6 text-neutral-600">{contact.tourNote}</p>

          <a
            href={contact.instagramUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-8 inline-flex items-center gap-2 text-sm uppercase tracking-widest text-neutral-700 hover:text-neutral-900 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-neutral-900"
          >
            <svg
              viewBox="0 0 24 24"
              fill="none"
              className="h-5 w-5"
              aria-hidden="true"
            >
              <rect
                x="3"
                y="3"
                width="18"
                height="18"
                rx="5"
                stroke="currentColor"
                strokeWidth="1.5"
              />
              <circle cx="12" cy="12" r="4" stroke="currentColor" strokeWidth="1.5" />
              <circle cx="17.5" cy="6.5" r="1" fill="currentColor" />
            </svg>
            {contact.instagramHandle}
          </a>
        </div>

        <div className="relative aspect-[4/3] w-full overflow-hidden bg-neutral-100">
          <Image
            src={contact.image}
            alt="Janet Starr's studio in the Wood River Valley, Idaho"
            fill
            sizes="(min-width: 768px) 50vw, 100vw"
            className="object-cover"
          />
        </div>
      </div>
    </div>
  );
}
