import { cn } from "@/lib/utils";
import Image, { StaticImageData } from "next/image";

type CustomImageProps = {
  src: StaticImageData;
  alt: string;
  ratio: string;
  preload?: boolean;
  sizes?: string;
  loading?: "eager" | "lazy";
  contrast?: string;
  hue?: string;
  width?: string;
};

export function CustomImage({
  src,
  alt,
  ratio,
  loading,
  preload,
  sizes,
  contrast,
  hue,
  width,
}: CustomImageProps) {
  return (
    <div
      className={cn(
        "border-border shadow-accent/10 relative aspect-3/2 overflow-hidden rounded-4xl border shadow-lg",
        ratio,
        width,
      )}
    >
      <Image
        src={src}
        alt={alt}
        fill
        loading={loading}
        preload={preload}
        sizes={sizes}
        className={cn("object-cover", contrast, hue)}
      />
    </div>
  );
}
