import fs from "fs";
import path from "path";
import matter from "gray-matter";
import type { WorkPiece } from "@/lib/types";

const CONTENT_DIR = path.join(process.cwd(), "content");

export function getAllWork(): WorkPiece[] {
  const dir = path.join(CONTENT_DIR, "work");
  const files = fs.readdirSync(dir).filter((f) => f.endsWith(".md"));

  const pieces = files.map((file) => {
    const raw = fs.readFileSync(path.join(dir, file), "utf8");
    const { data } = matter(raw);
    return { ...data, slug: file.replace(/\.md$/, "") } as WorkPiece;
  });

  return pieces.sort((a, b) => {
    const aSold = !!a.sold;
    const bSold = !!b.sold;
    if (aSold !== bSold) return aSold ? 1 : -1;
    const seriesCompare = (a.series || "").trim().localeCompare((b.series || "").trim());
    if (seriesCompare !== 0) return seriesCompare;
    return a.title.localeCompare(b.title);
  });
}

export function getWorkBySlug(slug: string): WorkPiece | undefined {
  return getAllWork().find((p) => p.slug === slug);
}

export interface AboutContent {
  bioHeading: string;
  bioImage: string;
  bio: string;
  cvFile: string;
  statementHeading: string;
  statementImage: string;
  statement: string;
  portraitImage: string;
}

export function getAboutContent(): AboutContent {
  const raw = fs.readFileSync(
    path.join(CONTENT_DIR, "pages", "about.md"),
    "utf8"
  );
  const { data } = matter(raw);
  return data as AboutContent;
}

export interface ContactContent {
  email: string;
  phone: string;
  tourNote: string;
  instagramHandle: string;
  instagramUrl: string;
  image: string;
}

export function getContactContent(): ContactContent {
  const raw = fs.readFileSync(
    path.join(CONTENT_DIR, "pages", "contact.md"),
    "utf8"
  );
  const { data } = matter(raw);
  return data as ContactContent;
}

export { formatPrice } from "@/lib/types";
