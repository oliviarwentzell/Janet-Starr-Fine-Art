"use client";

import Image from "next/image";
import Link from "next/link";
import { useMemo } from "react";
import { usePathname, useRouter, useSearchParams } from "next/navigation";
import type { Palette, WorkPiece } from "@/lib/types";
import { formatPrice, workAltText } from "@/lib/types";

const filters: { label: string; value: Palette | "all" }[] = [
  { label: "All", value: "all" },
  { label: "Neutrals", value: "neutrals" },
  { label: "Vibrant", value: "vibrant" },
];

export default function WorkGrid({ pieces }: { pieces: WorkPiece[] }) {
  const router = useRouter();
  const pathname = usePathname();
  const searchParams = useSearchParams();

  const rawFilter = searchParams.get("filter");
  const filter: Palette | "all" =
    rawFilter === "neutrals" || rawFilter === "vibrant" ? rawFilter : "all";

  const visible = useMemo(
    () => (filter === "all" ? pieces : pieces.filter((p) => p.palette === filter)),
    [pieces, filter]
  );

  function handleFilterChange(value: Palette | "all") {
    const params = new URLSearchParams(searchParams.toString());
    if (value === "all") {
      params.delete("filter");
    } else {
      params.set("filter", value);
    }
    const query = params.toString();
    router.replace(query ? `${pathname}?${query}` : pathname, { scroll: false });
  }

  return (
    <div>
      <div
        role="group"
        aria-label="Filter work by palette"
        className="mb-10 flex items-center gap-6 border-t border-neutral-200 pt-6 text-sm uppercase tracking-widest text-neutral-500"
      >
        {filters.map((f) => (
          <button
            key={f.value}
            type="button"
            onClick={() => handleFilterChange(f.value)}
            aria-pressed={filter === f.value}
            className={`pb-1 transition-colors hover:text-neutral-900 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-neutral-900 ${
              filter === f.value
                ? "border-b border-neutral-900 text-neutral-900"
                : ""
            }`}
          >
            {f.label}
          </button>
        ))}
      </div>

      <ul className="grid grid-cols-1 gap-x-6 gap-y-12 sm:grid-cols-2 lg:grid-cols-3">
        {visible.map((piece) => (
          <li key={piece.slug} className="group">
            <div className="relative aspect-[4/5] overflow-hidden bg-neutral-100">
              <Image
                src={piece.image}
                alt={workAltText(piece)}
                fill
                sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"
                className="object-cover transition duration-300 group-hover:brightness-50 group-focus-within:brightness-50"
              />
              <div className="pointer-events-none absolute inset-0 flex items-center justify-center opacity-0 transition-opacity duration-300 group-hover:opacity-100 group-focus-within:opacity-100">
                <Link
                  href={`/work/${piece.slug}`}
                  className="pointer-events-auto rounded-sm bg-white px-6 py-2 text-sm uppercase tracking-widest text-neutral-900 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white"
                >
                  {piece.sold ? "View Details" : "Details"}
                </Link>
              </div>
              {piece.sold && (
                <span className="absolute left-3 top-3 bg-white/90 px-2 py-1 text-xs uppercase tracking-widest text-neutral-700">
                  Sold
                </span>
              )}
            </div>
            <h2 className="mt-4 text-base text-neutral-900">{piece.title}</h2>
            <p className="text-sm text-neutral-500">
              {piece.size}
              {piece.size !== "TBD" ? " | " : ""}
              {piece.sold ? "Sold" : formatPrice(piece.price)}
            </p>
          </li>
        ))}
      </ul>

      {visible.length === 0 && (
        <p className="py-16 text-center text-neutral-500">
          No pieces in this category yet.
        </p>
      )}
    </div>
  );
}
