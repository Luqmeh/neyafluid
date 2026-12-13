import Image from "next/image";
import logo from "../../../assets/branding/neyafluid-logo-on-dark.png";

type LogoProps = {
  alt: string;
  height?: number;
  priority?: boolean;
  className?: string;
};

export function Logo({ alt, height = 48, priority = false, className }: LogoProps) {
  const width = Math.round((logo.width / logo.height) * height);

  return (
    <Image
      src={logo}
      alt={alt}
      width={width}
      height={height}
      priority={priority}
      className={className}
    />
  );
}
