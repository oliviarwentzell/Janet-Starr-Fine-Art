export type Palette = "neutrals" | "vibrant";

export interface WorkPiece {
  slug: string;
  title: string;
  image: string;
  detailImage?: string;
  palette: Palette;
  series: string;
  medium: string;
  substrate: string;
  framed: string;
  size: string;
  price: number | null;
  sold: boolean;
}

export function formatPrice(price: number | null | undefined): string {
  if (price === null || price === undefined) return "Price on request";
  return `$${price.toLocaleString("en-US")}`;
}

export function workAltText(piece: WorkPiece): string {
  const parts = [piece.title];
  if (piece.medium && piece.medium !== "TBD") {
    let mediumPart = piece.medium;
    if (piece.substrate && piece.substrate !== "TBD") {
      mediumPart += ` on ${piece.substrate}`;
    }
    parts.push(mediumPart);
  }
  return parts.join(", ");
}
