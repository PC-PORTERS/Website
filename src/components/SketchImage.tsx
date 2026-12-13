import Image from "next/image";

type SketchVariant = "auto" | "dark-ink" | "white-ink";

interface SketchImageProps {
  src: string;
  alt: string;
  width: number;
  height: number;
  className?: string;
  priority?: boolean;
  variant?: SketchVariant;
}

const VARIANT_CLASSES: Record<SketchVariant, string> = {
  auto: "sketch-art",
  "dark-ink": "sketch-art-dark",
  "white-ink": "sketch-art-white",
};

/**
 * Renders a monochrome hand-drawn PNG from public/assets/.
 * Supports automatic theme inversion ("auto") or fixed ink contrast for colored buttons.
 */
export function SketchImage({
  src,
  alt,
  width,
  height,
  className = "",
  priority = false,
  variant = "auto",
}: SketchImageProps) {
  return (
    <Image
      src={src}
      alt={alt}
      width={width}
      height={height}
      priority={priority}
      className={`${VARIANT_CLASSES[variant]} ${className}`}
    />
  );
}
