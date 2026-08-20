import Image from "next/image";
import { notFound } from "next/navigation";
import { getAllWork, getWorkBySlug, formatPrice } from "@/lib/content";
import { workAltText } from "@/lib/types";
import BackToWorkLink from "@/components/BackToWorkLink";

export function generateStaticParams() {
  return getAllWork().map((piece) => ({ slug: piece.slug }));
}

export async function generateMetadata(props: PageProps<"/work/[slug]">) {
  const { slug } = await props.params;
  const piece = getWorkBySlug(slug);
  if (!piece) return {};
  return {
    title: piece.title,
    description: `${piece.title} — ${piece.medium}, ${piece.size}.`,
  };
}

function DetailRow({ label, value }: { label: string; value: string }) {
  if (!value || value === "TBD") return null;
  return (
    <div className="flex justify-between border-b border-neutral-200 py-3 text-sm">
      <dt className="text-neutral-500">{label}</dt>
      <dd className="text-neutral-900">{value}</dd>
    </div>
  );
}

export default async function WorkDetailPage(props: PageProps<"/work/[slug]">) {
  const { slug } = await props.params;
  const piece = getWorkBySlug(slug);

  if (!piece) notFound();

  const inquirySubject = encodeURIComponent(piece.title);
  const inquiryBody = encodeURIComponent(
    `Hi Janet,\n\nI'm interested in "${piece.title}" (${piece.size}). Could you share more details?\n\nThanks!`
  );
  const mailto = `mailto:art@janetstarr.com?subject=${inquirySubject}&body=${inquiryBody}`;

  return (
    <div className="mx-auto max-w-6xl px-6 py-14 sm:px-8">
      <BackToWorkLink />

      <div className="grid grid-cols-1 gap-10 md:grid-cols-2 md:gap-16">
        <div className="relative aspect-square w-full overflow-hidden bg-neutral-100">
          <Image
            src={piece.detailImage || piece.image}
            alt={workAltText(piece)}
            fill
            sizes="(min-width: 768px) 50vw, 100vw"
            className="object-cover"
            priority
          />
        </div>

        <div>
          <h1 className="text-3xl font-medium text-neutral-900 sm:text-4xl">
            {piece.title}
          </h1>

          <dl className="mt-8">
            <DetailRow label="Medium" value={piece.medium} />
            <DetailRow label="Substrate" value={piece.substrate} />
            <DetailRow label="Framed / Unframed" value={piece.framed} />
            <DetailRow label="Size" value={piece.size} />
            <DetailRow
              label="Price"
              value={piece.sold ? "Sold" : formatPrice(piece.price)}
            />
          </dl>

          {piece.sold ? (
            <p className="mt-8 text-sm uppercase tracking-widest text-neutral-500">
              This piece has sold
            </p>
          ) : (
            <a
              href={mailto}
              className="mt-8 inline-block bg-neutral-900 px-8 py-3 text-sm uppercase tracking-widest text-white transition-colors hover:bg-neutral-700 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-neutral-900"
            >
              Inquire
            </a>
          )}
        </div>
      </div>
    </div>
  );
}
