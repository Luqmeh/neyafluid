import Image from "next/image";

const LOGO_RATIO = 3840 / 1057;
const LOGO_SRC = "/images/branding/neyafluid-logo-4k.png";
const LOGO_ON_DARK_SRC = "/images/branding/neyafluid-logo-4k-on-dark.png";

type LogoProps = {
  alt: string;
  height?: number;
  priority?: boolean;
  className?: string;
  tone?: "light" | "dark";
};

export function Logo({ alt, height = 48, priority = false, className, tone = "light" }: LogoProps) {
  const width = Math.round(LOGO_RATIO * height);

  return (
    <Image
      src={tone === "dark" ? LOGO_ON_DARK_SRC : LOGO_SRC}
      alt={alt}
      width={width}
      height={height}
      priority={priority}
      unoptimized
      className={className}
    />
  );
}
