import Image from "next/image";
import type { ImageAsset } from "@/content/assets";

export function Portrait({ name, src, alt }: ImageAsset) {
  if (!src) {
    return (
      <div className="asset-missing-portrait" role="img" aria-label={`MISSING: ${name}`}>
        MISSING: {name}
      </div>
    );
  }

  return (
    <div className="portrait">
      <Image src={src} alt={alt} fill sizes="280px" priority />
    </div>
  );
}
