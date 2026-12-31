import Image from "next/image";
import Link from "next/link";
import { SITE_CONFIG } from "@/lib/site-config";
import { cn } from "@/lib/utils";

interface LogoProps {
  className?: string;
  variant?: "full" | "iconOnly" | "light";
}

export function Logo({ className, variant = "full" }: LogoProps) {
  const isIconOnly = variant === "iconOnly";

  return (
    <Link
      href="/"
      className={cn(
        "inline-flex shrink-0 items-center justify-center",
        className
      )}
      aria-label={`${SITE_CONFIG.foundation.name} home`}
    >
      <Image
        src={isIconOnly ? "/jcdf-logo-mark.png" : "/jcdf-logo-transparent.png"}
        alt={isIconOnly ? "JANGLAN Foundation emblem" : SITE_CONFIG.foundation.name}
        width={isIconOnly ? 512 : 838}
        height={isIconOnly ? 512 : 768}
        preload={isIconOnly}
        className={cn(
          "object-contain",
          isIconOnly ? "h-11 w-11" : "h-auto w-40 sm:w-44"
        )}
      />
    </Link>
  );
}
