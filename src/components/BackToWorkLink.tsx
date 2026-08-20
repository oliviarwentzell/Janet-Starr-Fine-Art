"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";

export default function BackToWorkLink() {
  const router = useRouter();

  return (
    <Link
      href="/"
      onClick={(e) => {
        if (window.history.length > 1) {
          e.preventDefault();
          router.back();
        }
      }}
      className="mb-8 inline-block text-sm uppercase tracking-widest text-neutral-500 hover:text-neutral-900 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-neutral-900"
    >
      ← Back to Work
    </Link>
  );
}
