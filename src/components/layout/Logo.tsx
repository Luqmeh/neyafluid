import Image from "next/image";
import logo from "../../../assets/branding/neyafluid-logo.png";
import logoOnDark from "../../../assets/branding/neyafluid-logo-on-dark.png";

type LogoProps = {
  alt: string;
  height?: number;
  priority?: boolean;
  className?: string;
  tone?: "light" | "dark";
};

export function Logo({ alt, height = 48, priority = false, className, tone = "light" }: LogoProps) {
  const src = tone === "dark" ? logoOnDark : logo;
  const width = Math.round((src.width / src.height) * height);

  return (
    <Image
      src={src}
      alt={alt}
      width={width}
      height={height}
      priority={priority}
      className={className}
    />
  );
}
