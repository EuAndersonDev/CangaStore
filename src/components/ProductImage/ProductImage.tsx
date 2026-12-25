import { useState, type CSSProperties } from "react";
import { Medallion } from "@/components/Medallion/MedallionArt";
import "./ProductImage.css";

interface ProductImageProps {
  src?: string;
  alt: string;
  className?: string;
  eager?: boolean;
  style?: CSSProperties;
}

/** Foto da peça; se ela falhar, mostra a medalha da marca no lugar. */
export function ProductImage({
  src,
  alt,
  className = "",
  eager = false,
  style,
}: ProductImageProps) {
  const [failedSrc, setFailedSrc] = useState<string>();

  if (!src || failedSrc === src) {
    return (
      <div
        className={`product-image product-image--empty ${className}`}
        style={style}
        role={alt ? "img" : undefined}
        aria-label={alt ? `${alt} (foto indisponível)` : undefined}
      >
        <Medallion />
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      className={`product-image ${className}`}
      style={style}
      loading={eager ? "eager" : "lazy"}
      decoding="async"
      onError={() => setFailedSrc(src)}
    />
  );
}
