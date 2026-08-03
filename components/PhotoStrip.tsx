import Image from "next/image";
import type { ImageAsset } from "@/content/assets";

type PhotoStripProps = {
  ariaLabel: string;
  images: readonly ImageAsset[];
};

export function PhotoStrip({ ariaLabel, images }: PhotoStripProps) {
  return (
    <ul className="photo-strip" aria-label={ariaLabel}>
      {images.map((image) => (
        <li key={image.name} className="photo-strip-item">
          {image.src ? (
            <div className="photo-strip-frame">
              <Image src={image.src} alt={image.alt} fill sizes="180px" />
            </div>
          ) : (
            <div
              className="asset-missing-photo"
              role="img"
              aria-label={`MISSING: ${image.name}`}
            >
              MISSING: {image.name}
            </div>
          )}
        </li>
      ))}
    </ul>
  );
}
