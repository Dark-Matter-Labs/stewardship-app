import Image from "next/image";
import { PLACEHOLDER_IMAGE } from "@/lib/images";

/** A square picture that falls back to a placeholder when none is set. */
export default function Avatar({
  src,
  alt,
  size,
  className,
}: {
  src: string | null | undefined;
  alt: string;
  size: number;
  className?: string;
}) {
  return (
    <Image
      src={src || PLACEHOLDER_IMAGE}
      alt={alt}
      width={size}
      height={size}
      className={className}
    />
  );
}
