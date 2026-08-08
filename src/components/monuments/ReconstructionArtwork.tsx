import { KonarkReconstructionArt } from "./KonarkReconstructionArt";
import { NalandaReconstructionArt } from "./NalandaReconstructionArt";

export type ArtworkId = "konark-reconstruction" | "nalanda-reconstruction";

/**
 * Renders the AI-assisted reconstruction artwork for any monument that ships
 * an SVG reconstruction, driven by the detail's `reconstructionImage` id.
 */
export function ReconstructionArtwork({
  id = "konark-reconstruction",
  className,
  label = true,
}: {
  id?: ArtworkId | string;
  className?: string;
  label?: boolean;
}) {
  const clean = id.replace(/^artwork:/, "") as ArtworkId;
  if (clean === "nalanda-reconstruction") {
    return <NalandaReconstructionArt className={className} label={label} />;
  }
  return <KonarkReconstructionArt className={className} label={label} />;
}
