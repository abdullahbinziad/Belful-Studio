import Image from "next/image";
import { site } from "@/content/site";
import lightLogo from "../../public/brand/renoun-horizontal-light.webp";
import darkLogo from "../../public/brand/renoun-horizontal-dark.webp";

/** Original artwork, with transparent light and reversed dark lockups. */
export function Logo({ className = "", variant = "dark" }: { className?: string; variant?: "light" | "dark" }) {
  return (
    <Image
      src={variant === "light" ? lightLogo : darkLogo}
      alt={site.name}
      className={`h-10 w-auto shrink-0 object-contain md:h-12 ${className}`}
      sizes="180px"
    />
  );
}
